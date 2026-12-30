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
  {
    id: 'songs', name: 'Songs', singular: 'Song',
    starters: [['marlowe.fm', 14], ['rayInStereo', 13], ['bea_atnoon', 12], ['sidetwojo', 12], ['noahontape', 10]],
  },
];

function spreadArtists(shuffled, previous) {
  const groups = new Map();
  for (const [index, song] of shuffled.entries()) {
    if (!groups.has(song.artist)) groups.set(song.artist, { songs: [], due: index });
    groups.get(song.artist).songs.push(song);
  }

  // Give each artist evenly spaced turns with a random initial offset.
  // The shuffled order also determines which song the artist plays next.
  const queue = [...groups.values()];
  for (const group of queue) group.interval = shuffled.length / group.songs.length;
  const deck = [];
  while (deck.length < shuffled.length) {
    let next;
    for (const group of queue) {
      if (!group.songs.length || group.songs[0].artist === deck.at(-1)?.artist) continue;
      // Skipping a majority artist here would force a repeat later.
      if (group.songs.length * 2 > shuffled.length - deck.length) {
        next = group;
        break;
      }
      if (!next || group.due < next.due) next = group;
    }
    next ??= queue.find(group => group.songs.length);
    deck.push(next.songs.pop());
    next.due += next.interval;
  }

  // Move a boundary repeat into a safe gap. Keep the last song unchanged
  // so resuming a saved round only needs to regenerate one previous pass.
  if (deck[0].artist === previous?.artist) {
    const gap = deck.findIndex((song, i) => i > 1 && song.artist !== previous.artist
      && deck[i - 1].artist !== previous.artist);
    if (gap !== -1) {
      const first = deck.shift();
      deck.splice(gap - 1, 0, first);
    }
  }
  return deck;
}

function makeRoundDeck(items, seed, pass, previous) {
  const deck = [...items];
  let state = (seed + Math.imul(pass, 0x9e3779b9)) >>> 0;
  for (let index = deck.length - 1; index > 0; index -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const other = Math.floor(state * (index + 1) / 0x100000000);
    [deck[index], deck[other]] = [deck[other], deck[index]];
  }
  if (deck[0]?.artist) return spreadArtists(deck, previous);
  if (deck.length > 1 && deck[0] === previous) {
    [deck[0], deck[1]] = [deck[1], deck[0]];
  }
  return deck;
}

function validRotation(rotation) {
  const { seed, position } = rotation ?? {};
  return Number.isInteger(seed) && seed >= 0 && seed <= 0xffffffff
    && Number.isInteger(position) && position >= 0 && position <= 0xffffffff;
}

function roundDeckAt(items, seed, position) {
  const pass = Math.floor(position / items.length);
  // Boundary adjustments leave the previous deck's last card in place.
  const previous = pass > 0 ? makeRoundDeck(items, seed, pass - 1).at(-1) : undefined;
  return { pass, index: position % items.length, deck: makeRoundDeck(items, seed, pass, previous) };
}

function rankedScores(category, playerScores) {
  const starters = category.starters.map(([name, score]) => ({ name, score }));
  const players = (playerScores[category.id] ?? []).map(entry => ({ ...entry, player: true }));
  return [...players, ...starters].sort((first, second) => second.score - first.score).slice(0, starters.length);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { categories, makeRoundDeck, validRotation, roundDeckAt, rankedScores };
}
