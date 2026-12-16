'use strict';

const playerScoreKey = 'spot-the-bot:scores:v2';
const previousSeeds = {
  images: [5, 4, 3, 2, 1],
  videos: [4, 3, 3, 2, 1],
  websites: [5, 4, 3, 3, 2],
  emails: [4, 3, 2, 2, 1],
};
const publicGameUrl = '';

const quips = [
  { minimum: 32, lines: [
    'The bots are workshopping your downfall.',
    'A bot just marked you as spam.',
    'Your CAPTCHA has requested a second opinion.',
    'You’re the reason the bot has trust issues.',
    'Somewhere, a model is requesting a refund.',
    'At this point the bots should be guessing you.',
    'The leaderboard needs a taller ceiling.',
    'You made the bots switch to airplane mode.',
    'The algorithm has filed a complaint.',
    'You could spot a fake in a room full of mirrors.',
    'The bots are looking for a different game.',
    'We’re sending you the next suspicious screenshot.',
  ] },
  { minimum: 25, lines: [
    'You just made a bot delete its drafts.',
    'Somebody’s been zooming in on the reflections.',
    'The uncanny valley just got a little quieter.',
    'You spotted the pixels that wanted to stay hidden.',
    'The bots want to see your references.',
    'Your group chat has a fact-checker now.',
    'Every fake was hoping you’d scroll past.',
    'You read between the generated lines.',
    'A convincing fake is going to need a better alibi.',
    'You caught the plot hole in the thumbnail.',
    'The bot’s poker face needs an update.',
    'Good luck sneaking a fake past you tomorrow.',
  ] },
  { minimum: 16, lines: [
    'You know how to count fingers, huh?',
    'You’ve got an eye for suspicious perfection.',
    'That’s a dangerous amount of pattern recognition.',
    'You survived the suspiciously smooth skin.',
    'Nice work, amateur pixel detective.',
    'You spotted enough weird shadows to earn a lamp.',
    'The cheerful fake email didn’t stand a chance.',
    'Someone checks the reflections before the caption.',
    'You earned the right to squint at people’s screenshots.',
    'The bots almost got away with it, too.',
    'You looked twice when it mattered.',
    'The internet is slightly safer with you in it.',
  ] },
  { minimum: 9, lines: [
    'A few bots slipped past the front desk.',
    'Your gut was right more often than your eyes.',
    'You’ve unlocked the very useful skill of squinting.',
    'You caught the obvious ones and a few sneaky ones.',
    'The suspicious eyebrow is starting to work.',
    'Solid run. The bots are acting casual about it.',
    'The pixels gave you a few clues. You took the hint.',
    'Mostly sharp. A couple of shadows got away.',
    'You’re getting suspicious of all the right things.',
    'Somebody should hand you a magnifying glass.',
    'Good instincts. The bots found a few gaps.',
    'You’ve officially made one bot nervous.',
  ] },
  { minimum: 3, lines: [
    'Your first instinct would like a word with your second.',
    'You found a few fakes before the fakes found you.',
    'You and the bots are still negotiating.',
    'Next time, zoom in before you get attached.',
    'A convincing thumbnail took the scenic route around you.',
    'You’ve got suspicions. Now get receipts.',
    'Those three lives went by a little too quickly.',
    'The algorithm has requested a rematch.',
    'You gave the bots a decent head start.',
    'Your thumb moved before your detective brain woke up.',
    'The bots fooled you a few times. They’re bragging about it.',
    'The bots were on their best behavior. Suspicious.',
  ] },
  { minimum: 0, lines: [
    'Somebody might be getting scammed soon…',
    'The bots would like to connect on LinkedIn.',
    'That suspicious email just added you to its favorites.',
    'Please let someone else check the group chat links.',
    'The bot with six fingers is feeling very seen.',
    'Your spam folder has been doing a lot of heavy lifting.',
    'The pixels barely had to try.',
    'A fake landlord somewhere just got hopeful.',
    'One of the bots asked if you were hiring.',
    'Your magnifying glass is still in the box.',
    'The bots are trying to look surprised.',
    'Even the blurry thumbnail looked worried for you.',
  ] },
];

function chooseQuip(score, previous) {
  const pool = quips.find(tier => score >= tier.minimum).lines.filter(line => line !== previous);
  return pool[Math.floor(Math.random() * pool.length)];
}

function readPlayerScores() {
  try {
    const saved = JSON.parse(localStorage.getItem(playerScoreKey));
    if (saved && typeof saved === 'object') {
      return Object.fromEntries(Object.keys(previousSeeds).map(id => [
        id,
        Array.isArray(saved[id]) ? saved[id].filter(entry => (
          entry && typeof entry.name === 'string' && entry.name.trim() && entry.name.length <= 20
          && Number.isSafeInteger(entry.score) && entry.score >= 0
        )) : [],
      ]));
    }
    const legacy = JSON.parse(localStorage.getItem('spot-the-bot:scores:v1'));
    return Object.fromEntries(Object.entries(previousSeeds).map(([id, seeds]) => {
      const unmatched = [...seeds];
      const earned = Array.isArray(legacy?.[id]) ? legacy[id].filter(score => {
        const seed = unmatched.indexOf(score);
        if (seed === -1) return Number.isSafeInteger(score) && score >= 0 && score <= 6;
        unmatched.splice(seed, 1);
        return false;
      }) : [];
      return [id, earned.length ? [{ name: 'You', score: Math.max(...earned) }] : []];
    }));
  } catch {
    return {};
  }
}

function rankedScores(category, playerScores) {
  const starters = category.starters.map(([name, score]) => ({ name, score }));
  const players = (playerScores[category.id] ?? []).map(entry => ({ ...entry, player: true }));
  return [...players, ...starters].sort((first, second) => second.score - first.score).slice(0, starters.length);
}

function recordScore(playerScores, { category, score }, name) {
  const id = category.id;
  const entries = playerScores[id] ??= [];
  const existing = entries.find(entry => entry.name.toLowerCase() === name.toLowerCase());
  const improved = !existing || score >= existing.score;
  const entry = existing ?? { name, score };
  if (!existing) entries.push(entry);
  if (improved) Object.assign(entry, { name, score });
  try {
    localStorage.setItem(playerScoreKey, JSON.stringify(playerScores));
    return { entry, improved, saved: true };
  } catch {
    return { entry, improved, saved: false };
  }
}

function pointsLabel(score) {
  return score === 1 ? 'point' : 'points';
}

function scoreShareUrl({ category, score, quip }) {
  const link = new URL('https://x.com/intent/tweet');
  link.searchParams.set('text', `I scored ${score} ${pointsLabel(score)} in ${category.name} on Spot the Bot.\n\n“${quip}”`);
  if (publicGameUrl) link.searchParams.set('url', publicGameUrl);
  return link.href;
}

function createScorecard({ category, score, quip }, accent) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 720;
  const ink = '#211936';
  const context = canvas.getContext('2d');
  context.fillStyle = '#f8f7f2';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = '#e4deea';
  for (let y = 18; y < canvas.height; y += 18) {
    for (let x = 18; x < canvas.width; x += 18) context.fillRect(x, y, 1.5, 1.5);
  }

  context.beginPath();
  context.roundRect(52, 52, 960, 598, 38);
  context.fillStyle = accent;
  context.fill();
  context.lineWidth = 3;
  context.strokeStyle = ink;
  context.stroke();

  context.fillStyle = ink;
  context.font = '700 35px Switzer, sans-serif';
  context.fillText('Spot the Bot', 100, 128);
  context.textAlign = 'right';
  context.font = '600 27px Switzer, sans-serif';
  context.fillText(category.name, 964, 128);
  context.beginPath();
  context.moveTo(100, 154);
  context.lineTo(964, 154);
  context.lineWidth = 2;
  context.stroke();

  context.textAlign = 'center';
  context.font = '750 204px Switzer, sans-serif';
  context.fillText(score, 532, 375, 830);
  context.font = '600 31px Switzer, sans-serif';
  context.fillText(pointsLabel(score), 532, 420);

  context.font = '700 44px Switzer, sans-serif';
  const lines = [''];
  for (const word of quip.split(' ')) {
    const current = lines.at(-1);
    const combined = current ? `${current} ${word}` : word;
    if (current && context.measureText(combined).width > 760) lines.push(word);
    else lines[lines.length - 1] = combined;
  }
  lines.forEach((line, index) => context.fillText(line, 532, 536 + 53 * (index - (lines.length - 1) / 2)));

  return canvas.toDataURL('image/png');
}
