'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const { makeRoundDeck, roundDeckAt } = require('../quiz');
const { createHandler } = require('../api/leaderboard');

const questions = {};
runInNewContext(readFileSync(require.resolve('../song-catalog'), 'utf8'), { questions });
const songs = questions.songs;

test('songs rotate through every recording without consecutive artists, even across passes', () => {
  assert.ok(songs.every(song => song.artist && song.title));
  for (const seed of [0, 7, 42, 1009, 87654321, 0xffffffff]) {
    let last;
    for (let pass = 0; pass < 5; pass++) {
      const deck = makeRoundDeck(songs, seed, pass, last);
      assert.deepEqual(new Set(deck), new Set(songs));
      assert.equal(deck.length, songs.length);
      for (const song of deck) {
        assert.notEqual(song.artist, last?.artist);
        last = song;
      }
      const resumed = roundDeckAt(songs, seed, pass * songs.length + 3);
      assert.equal(resumed.index, 3);
      assert.deepEqual(resumed.deck, deck);
    }
  }
});

test('leaderboard scores a resumed song round across a shuffle boundary', async () => {
  const store = {
    read: async () => ({ data: { revision: 0, scores: {} } }),
    write: async () => true,
  };
  const handler = createHandler(store, 'test');
  async function post(body) {
    let result;
    await handler({ method: 'POST', headers: { 'content-type': 'application/json' }, body }, {
      writeHead(status) { assert.equal(status, 200); },
      end(value) { result = JSON.parse(value); },
    });
    return result;
  }

  const rotation = { seed: 42, position: songs.length * 2 - 7 };
  const { seed, position, token, released } = await post({ action: 'start', category: 'songs', rotation });
  const daily = runInNewContext(readFileSync(require.resolve('../daily-catalog'), 'utf8') + '\ndailyCatalog');
  const items = songs.concat(daily.slice(0, released).map(day => day.songs));
  const { deck, index, pass } = roundDeckAt(items, seed, position);
  const upcoming = deck.slice(index).concat(makeRoundDeck(items, seed, pass + 1, deck.at(-1)));
  const answers = upcoming.map(({ ai }, i) => Number(i < upcoming.length - 3 ? ai : !ai)).join('');
  const board = await post({ action: 'save', name: 'Player', token, answers });
  assert.equal(board.scores.songs[0].score, upcoming.length - 3);
});
