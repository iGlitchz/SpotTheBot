'use strict';

const categories = [
  {
    id: 'images', name: 'Images', singular: 'Image',
    starters: [['MaraPast12', 24], ['tomo_404', 23], ['julesOnMute', 21], ['NinaAfter9', 21], ['luca2am', 19]],
  },
  {
    id: 'videos', name: 'Videos', singular: 'Video',
    starters: [['owen_outside', 41], ['MiloNoSignal', 40], ['giawest7', 39], ['beckett27', 37], ['rayInStereo', 35]],
  },
  {
    id: 'websites', name: 'Websites', singular: 'Website',
    starters: [['tomo_404', 32], ['julesOnMute', 30], ['NinaAfter9', 29], ['MaraPast12', 29], ['luca2am', 28]],
  },
  {
    id: 'emails', name: 'Emails', singular: 'Email',
    starters: [['DrewLeftEarly', 21], ['robin_irl', 20], ['luisAnyway', 20], ['SamStillHere', 19], ['casey_crane', 17]],
  },
];

function makeRoundDeck(items, seed, pass, previous) {
  const deck = [...items];
  let state = (seed + Math.imul(pass, 0x9e3779b9)) >>> 0;
  for (let index = deck.length - 1; index > 0; index -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const other = Math.floor(state * (index + 1) / 0x100000000);
    [deck[index], deck[other]] = [deck[other], deck[index]];
  }
  if (deck.length > 1 && deck[0] === previous) {
    [deck[0], deck[1]] = [deck[1], deck[0]];
  }
  return deck;
}

function rankedScores(category, playerScores) {
  const starters = category.starters.map(([name, score]) => ({ name, score }));
  const players = (playerScores[category.id] ?? []).map(entry => ({ ...entry, player: true }));
  return [...players, ...starters].sort((first, second) => second.score - first.score).slice(0, starters.length);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { categories, makeRoundDeck, rankedScores };
}
