'use strict';

const { createHash, createHmac, randomInt, randomUUID, timingSafeEqual } = require('node:crypto');
const { readFileSync } = require('node:fs');
const { setTimeout: delay } = require('node:timers/promises');
const { runInNewContext } = require('node:vm');
const path = require('node:path');
const { get, put, BlobPreconditionFailedError } = require('@vercel/blob');
const { categories, makeRoundDeck, validRotation, roundDeckAt, rankedScores } = require('../quiz.js');

const catalogSource = ['questions.js', 'media-catalog.js', 'email-catalog.js']
  .map(file => readFileSync(path.join(__dirname, '..', file), 'utf8')).join('\n');
const songSource = readFileSync(path.join(__dirname, '..', 'song-catalog.js'), 'utf8');
const dailySource = ['daily-catalog.js', 'daily.js']
  .map(file => readFileSync(path.join(__dirname, '..', file), 'utf8')).join('\n');
const { regularItems, releasedCount } = runInNewContext(`${catalogSource}\n${songSource}\n${dailySource}\n({ regularItems, releasedCount });`);
const catalogVersion = createHash('sha256').update(catalogSource + dailySource).digest('hex').slice(0, 16);
const songVersion = createHash('sha256').update(songSource + dailySource).digest('hex').slice(0, 16);
const roundLifetime = 24 * 60 * 60 * 1000;
const boardFile = process.env.VERCEL_ENV === 'preview' ? 'preview/leaderboards.json' : 'leaderboards.json';

class RequestError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function sign(payload, secret) {
  return createHmac('sha256', secret).update(payload).digest();
}

function issueRound(category, secret, rotation) {
  const { seed, position } = validRotation(rotation)
    ? rotation : { seed: randomInt(0x100000000), position: 0 };
  const claims = { released: releasedCount(), category, seed, position, id: randomUUID(), expires: Date.now() + roundLifetime, version: category === 'songs' ? songVersion : catalogVersion };
  const payload = Buffer.from(JSON.stringify(claims)).toString('base64url');
  return { seed, position, released: claims.released, token: `${payload}.${sign(payload, secret).toString('base64url')}` };
}

function readRound(token, secret) {
  if (typeof token !== 'string' || !/^[\w-]{1,400}\.[\w-]{43}$/.test(token)) {
    throw new RequestError(400, 'Start a new round to save a shared score.');
  }
  const [payload, signature] = token.split('.');
  if (!timingSafeEqual(sign(payload, secret), Buffer.from(signature, 'base64url'))) {
    throw new RequestError(400, 'Start a new round to save a shared score.');
  }
  const claims = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
  if (claims.version !== (claims.category === 'songs' ? songVersion : catalogVersion) || claims.expires <= Date.now()) {
    throw new RequestError(409, 'This round expired. Start a new round to save a shared score.');
  }
  return claims;
}

function scoreRound({ category, seed, position = 0, released }, answers) {
  if (typeof answers !== 'string' || !/^[01-]{3,32000}$/.test(answers)) {
    throw new RequestError(400, 'A completed round is required to save a shared score.');
  }
  const items = regularItems(category, released);
  let { pass, index, deck } = roundDeckAt(items, seed, position);
  let lives = 3;
  let score = 0;
  for (let turn = 0; turn < answers.length && lives > 0; turn += 1) {
    if (index === deck.length) {
      deck = makeRoundDeck(items, seed, ++pass, deck.at(-1));
      index = 0;
    }
    const question = deck[index++];
    const answer = answers[turn];
    if (answer === '-') continue;
    if (question.ai === (answer === '1')) score += 1;
    else lives -= 1;
    if (lives === 0 && turn === answers.length - 1) return score;
  }
  throw new RequestError(400, 'A completed round is required to save a shared score.');
}

function scoreName(value) {
  const name = typeof value === 'string' ? value.trim().normalize('NFC') : '';
  if (!name || name.length > 20 || /[\x00-\x1f\x7f]/.test(name)) {
    throw new RequestError(400, 'Enter a username of 1 to 20 characters.');
  }
  return name;
}

const blobStore = {
  async read() {
    const blob = await get(boardFile, { access: 'private', useCache: false });
    if (!blob) return { data: { revision: 0, scores: {} }, etag: undefined };
    return { data: await new Response(blob.stream).json(), etag: blob.blob.etag };
  },
  async write(data, etag) {
    try {
      await put(boardFile, JSON.stringify(data), {
        access: 'private', contentType: 'application/json', cacheControlMaxAge: 60,
        allowOverwrite: Boolean(etag), ifMatch: etag,
      });
      return true;
    } catch (error) {
      if (error instanceof BlobPreconditionFailedError) return false;
      if (!etag && (await this.read()).etag) return false;
      throw error;
    }
  },
};

function publicBoard({ revision, scores }) {
  return {
    revision,
    scores: Object.fromEntries(Object.entries(scores).map(([category, entries]) => [
      category, entries.map(({ name, score }) => ({ name, score })),
    ])),
  };
}

function sharedPlace(category, scores, name) {
  return rankedScores(category, scores).findIndex(entry => entry.player && entry.name === name) + 1;
}

async function publishScore(store, category, runId, name, score) {
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const { data, etag } = await store.read();
    const entries = data.scores[category.id] ?? [];
    const replay = entries.find(entry => entry.runId === runId);
    if (replay && (replay.name !== name || replay.score !== score)) {
      throw new RequestError(409, 'This round already has a shared score.');
    }
    if (replay) return { ...publicBoard(data), place: sharedPlace(category, data.scores, name) };

    const best = entries.find(entry => entry.name.toLowerCase() === name.toLowerCase());
    if (best && best.score >= score) {
      return { ...publicBoard(data), place: sharedPlace(category, data.scores, best.name), best: best.score };
    }

    const updated = { ...data.scores, [category.id]: [...entries.filter(entry => entry !== best), { name, score, runId }] };
    const leaders = rankedScores(category, updated);
    const place = leaders.findIndex(entry => entry.runId === runId) + 1;
    if (!place) return { ...publicBoard(data), place: 0 };

    const leadingRuns = new Set(leaders.filter(entry => entry.player).map(entry => entry.runId));
    updated[category.id] = updated[category.id].filter(entry => leadingRuns.has(entry.runId));
    const next = { revision: data.revision + 1, scores: updated };
    if (await store.write(next, etag)) return { ...publicBoard(next), place };
    await delay(25 * (attempt + 1));
  }
  throw new RequestError(503, 'The shared leaderboard is busy. Try saving again.');
}

async function requestBody(request) {
  if (request.headers['content-type']?.split(';')[0] !== 'application/json') {
    throw new RequestError(415, 'Expected a JSON request.');
  }
  if (request.body && typeof request.body === 'object') return request.body;
  let body = typeof request.body === 'string' ? request.body : '';
  if (!body) {
    for await (const chunk of request) {
      body += chunk;
      if (body.length > 35000) throw new RequestError(413, 'This round is too long to submit.');
    }
  }
  try {
    return JSON.parse(body);
  } catch {
    throw new RequestError(400, 'Couldn’t read that score request.');
  }
}

function createHandler(store, secret) {
  return async (request, response) => {
    function send(status, value) {
      response.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      response.end(JSON.stringify(value));
    }
    try {
      if (request.method === 'GET') {
        send(200, publicBoard((await store.read()).data));
        return;
      }
      if (request.method !== 'POST') {
        response.setHeader('Allow', 'GET, POST');
        throw new RequestError(405, 'Use GET or POST.');
      }
      if (!secret) throw new RequestError(503, 'Shared scores are temporarily unavailable.');

      const body = await requestBody(request);
      if (body?.action === 'start' && categories.some(category => category.id === body.category)) {
        send(200, issueRound(body.category, secret, body.rotation));
        return;
      }
      if (body?.action !== 'save') throw new RequestError(400, 'Choose a category or submit a completed round.');

      const run = readRound(body.token, secret);
      const score = scoreRound(run, body.answers);
      const category = categories.find(item => item.id === run.category);
      send(200, await publishScore(store, category, run.id, scoreName(body.name), score));
    } catch (error) {
      if (error instanceof RequestError) send(error.status, { error: error.message });
      else {
        console.error('Shared leaderboard storage failed', error.name, error.message);
        send(503, { error: 'Shared scores are temporarily unavailable. Try again.' });
      }
    }
  };
}

module.exports = createHandler(blobStore, process.env.SPOT_BOT_SCORE_SECRET);
module.exports.createHandler = createHandler;
