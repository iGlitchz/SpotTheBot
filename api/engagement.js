'use strict';

const { createHash, timingSafeEqual } = require('node:crypto');
const { setTimeout: delay } = require('node:timers/promises');
const { get, put, BlobPreconditionFailedError } = require('@vercel/blob');
const { categories } = require('../quiz.js');

const reportLimit = 900;
const dayMilliseconds = 24 * 60 * 60 * 1000;
const prefix = process.env.VERCEL_ENV === 'preview' ? 'preview/engagement' : 'engagement';
const categoryIds = categories.map(({ id }) => id);
const emptyCategory = { seconds: 0, started: 0, completed: 0 };

class InputError extends Error {
  constructor(status) {
    super('Invalid engagement request');
    this.status = status;
  }
}

function isoDay(timestamp) {
  return new Date(timestamp).toISOString().slice(0, 10);
}

function wholeNumber(value, maximum) {
  return Number.isSafeInteger(value) && value >= 0 && value <= maximum;
}

function readSnapshot(body, now) {
  if (!body || typeof body !== 'object'
    || typeof body.id !== 'string' || !/^[a-f\d]{8}-[a-f\d]{4}-4[a-f\d]{3}-[89ab][a-f\d]{3}-[a-f\d]{12}$/i.test(body.id)
    || !Number.isSafeInteger(body.startedAt) || body.startedAt < now - dayMilliseconds || body.startedAt > now + 300000
    || !wholeNumber(body.seconds, 86400)) {
    throw new InputError(400);
  }

  const stats = {};
  for (const { id, beta } of categories) {
    const item = body.categories?.[id] ?? (beta ? emptyCategory : undefined);
    if (!item || !wholeNumber(item.seconds, body.seconds) || !wholeNumber(item.started, 10000)
      || !wholeNumber(item.completed, item.started) || (!item.started && item.seconds)) {
      throw new InputError(400);
    }
    stats[id] = { seconds: item.seconds, started: item.started, completed: item.completed };
  }
  if (Object.values(stats).reduce((total, item) => total + item.seconds, 0) > body.seconds) throw new InputError(400);

  return { id: body.id.toLowerCase(), day: isoDay(body.startedAt), seconds: body.seconds, categories: stats };
}

const blobStore = {
  async read(month) {
    const blob = await get(`${prefix}/${month}.json`, { access: 'private', useCache: false });
    return blob ? { data: await new Response(blob.stream).json(), etag: blob.blob.etag }
      : { data: { reports: 0, sessions: {} }, etag: undefined };
  },
  async write(month, data, etag) {
    try {
      await put(`${prefix}/${month}.json`, JSON.stringify(data), {
        access: 'private', contentType: 'application/json', cacheControlMaxAge: 60,
        allowOverwrite: Boolean(etag), ifMatch: etag,
      });
      return true;
    } catch (error) {
      if (error instanceof BlobPreconditionFailedError) return false;
      if (!etag && (await this.read(month)).etag) return false;
      throw error;
    }
  },
};

function counters(entry) {
  return [entry.seconds, ...categoryIds.flatMap(id => {
    const { seconds, started, completed } = entry.categories[id] ?? emptyCategory;
    return [seconds, started, completed];
  })];
}

async function saveSnapshot(store, { id, ...snapshot }) {
  const month = snapshot.day.slice(0, 7);
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const { data, etag } = await store.read(month);
    const previous = data.sessions[id];
    if (previous) {
      const before = counters(previous);
      const after = counters(snapshot);
      if (previous.day !== snapshot.day) throw new InputError(400);
      if (after.every((value, index) => value <= before[index])) return false;
      if (after.some((value, index) => value < before[index])) throw new InputError(400);
    }
    if (data.reports >= reportLimit) return true;
    const updated = { reports: data.reports + 1, sessions: { ...data.sessions, [id]: snapshot } };
    if (await store.write(month, updated, etag)) return false;
    await delay(25 * (attempt + 1));
  }
  throw new InputError(503);
}

function newStats() {
  return { visits: 0, seconds: 0, playingVisits: 0, playSeconds: 0, started: 0, completed: 0 };
}

function summarize(months, dates) {
  const daily = Object.fromEntries(dates.map(day => [day, newStats()]));
  const total = newStats();
  const byCategory = Object.fromEntries(categoryIds.map(id => [id, { seconds: 0, started: 0, completed: 0 }]));

  for (const { data } of months) {
    for (const visit of Object.values(data.sessions)) {
      const day = daily[visit.day];
      if (!day) continue;
      let playSeconds = 0;
      let started = 0;
      let completed = 0;
      for (const id of categoryIds) {
        const stats = visit.categories[id] ?? emptyCategory;
        const category = byCategory[id];
        category.seconds += stats.seconds;
        category.started += stats.started;
        category.completed += stats.completed;
        playSeconds += stats.seconds;
        started += stats.started;
        completed += stats.completed;
      }
      for (const stats of [total, day]) {
        stats.visits += 1;
        stats.seconds += visit.seconds;
        stats.playingVisits += started > 0 ? 1 : 0;
        stats.playSeconds += playSeconds;
        stats.started += started;
        stats.completed += completed;
      }
    }
  }
  return {
    total, categories: byCategory, daily,
    limited: months.some(({ data }) => data.reports >= reportLimit),
  };
}

function authorized(request, secret) {
  if (!secret || typeof request.headers.authorization !== 'string') return false;
  const candidate = request.headers.authorization.match(/^Bearer (\S+)$/)?.[1];
  if (!candidate || candidate.length > 128) return false;
  const digest = value => createHash('sha256').update(value).digest();
  return timingSafeEqual(digest(candidate), digest(secret));
}

async function requestBody(request) {
  if (request.headers['content-type']?.split(';')[0] !== 'application/json') throw new InputError(415);
  if (Number(request.headers['content-length']) > 4096) throw new InputError(413);
  if (request.body && typeof request.body === 'object') return request.body;
  let body = typeof request.body === 'string' ? request.body : '';
  if (!body) {
    for await (const chunk of request) {
      body += chunk;
      if (body.length > 4096) throw new InputError(413);
    }
  }
  if (body.length > 4096) throw new InputError(413);
  try { return JSON.parse(body); } catch { throw new InputError(400); }
}

function createHandler(store, secret, clock = Date.now) {
  return async (request, response) => {
    function send(status, value) {
      response.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      response.end(JSON.stringify(value));
    }
    try {
      if (request.method === 'GET') {
        if (!authorized(request, secret)) { send(401, { error: 'Access key required.' }); return; }
        const url = new URL(request.url, 'https://localhost');
        const days = Number(url.searchParams.get('days') ?? '7');
        if (![1, 7, 30].includes(days)) throw new InputError(400);
        const now = clock();
        const dates = Array.from({ length: days }, (_, index) => isoDay(now - index * dayMilliseconds)).reverse();
        const months = [...new Set(dates.map(day => day.slice(0, 7)))];
        send(200, summarize(await Promise.all(months.map(month => store.read(month))), dates));
        return;
      }
      if (request.method !== 'POST') {
        response.setHeader('Allow', 'GET, POST');
        throw new InputError(405);
      }
      const origin = request.headers.origin;
      if (request.headers['sec-fetch-site'] === 'cross-site' || (origin && origin !== `https://${request.headers.host}` && origin !== `http://${request.headers.host}`)) {
        throw new InputError(403);
      }
      const snapshot = readSnapshot(await requestBody(request), clock());
      const limited = await saveSnapshot(store, snapshot);
      send(limited ? 202 : 200, { accepted: !limited });
    } catch (error) {
      const status = error instanceof InputError ? error.status : 503;
      if (!(error instanceof InputError)) console.error('Engagement storage unavailable', error.name);
      send(status, { error: status === 503 ? 'Engagement service unavailable.' : 'Invalid engagement request.' });
    }
  };
}

module.exports = createHandler(blobStore, process.env.ENGAGEMENT_DASHBOARD_KEY);
module.exports.createHandler = createHandler;
