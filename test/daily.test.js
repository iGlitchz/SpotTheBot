'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const { createHash } = require('node:crypto');
const { categories } = require('../quiz');
const source = ['questions','media-catalog','email-catalog','song-catalog','daily-catalog','daily','song-waves']
  .map(name => readFileSync(require.resolve('../' + name), 'utf8')).join('\n');
const { dailyIndex, dailyEdition, releasedCount, regularItems, questions, songWaves } =
  runInNewContext(source + '\n({dailyIndex, dailyEdition, releasedCount, regularItems, questions, songWaves})');

test('midnight ET releases the previous edition, with no restart after day 40', () => {
  assert.equal(dailyIndex(new Date('2026-12-30T04:59:59Z')), 0);
  assert.equal(dailyIndex(new Date('2026-12-30T05:00:00Z')), 1);
  assert.equal(dailyIndex(new Date('2027-02-07T04:59:59Z')), 39);
  assert.equal(dailyIndex(new Date('2027-02-07T05:00:00Z')), 40);
  assert.equal(dailyEdition(-1), null);
  assert.equal(dailyEdition(40), null);
  for (const {id} of categories) {
    assert.equal(regularItems(id, releasedCount(-1)).length, questions[id].length);
    assert.equal(regularItems(id, releasedCount(99)).length, questions[id].length + 40);
    for (let i = 1; i <= 40; i++) {
      const items = regularItems(id, releasedCount(i));
      assert.equal(items.length, questions[id].length + i);
      const previous = dailyEdition(i - 1).deck.find(q => q.kind === id);
      assert.equal(items.at(-1).file ?? items.at(-1).body, previous.file ?? previous.body);
    }
  }
});

test('40 complete daily editions with unique content and seven weekday games', () => {
  const games = new Map();
  const seen = new Set();
  const hash = file => createHash('sha256').update(readFileSync(require.resolve('../assets/' + file))).digest('hex');
  for (const item of Object.values(questions).flat()) {
    seen.add(item.file ? hash(item.file) : item.body.join(' '));
  }
  for (let i = 0; i < 40; i++) {
    const { deck } = dailyEdition(i);
    assert.deepEqual(Array.from(deck, q => q.kind), ['images','songs','videos','emails','websites','finale']);
    for (const q of deck.slice(0,5)) {
      const key = q.file ? hash(q.file) : q.body.join(' ');
      assert.ok(!seen.has(key), q.file || q.subject);
      seen.add(key);
      assert.equal(typeof q.ai, 'boolean');
      if (q.kind === 'songs') {
        assert.ok(q.artist && q.title && songWaves[q.file]);
        const wave = Buffer.from(songWaves[q.file], 'base64');
        assert.ok(wave.filter(level => level > 0).length > 400, q.file);
      }
    }
    const f = deck.at(-1);
    assert.ok(f.options[f.correct]);
    const key = JSON.stringify([f.prompt, f.options]);
    assert.ok(!seen.has(key));
    seen.add(key);
    if (i < 7) games.set(i, f.name);
    assert.equal(games.get(i % 7), f.name);
  }
  assert.equal(new Set(games.values()).size, 7);
});
