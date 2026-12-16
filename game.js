'use strict';

const categories = [
  {
    id: 'images', name: 'Images', singular: 'Image',
    starters: [['MaraPast12', 24], ['tomo_404', 20], ['julesOnMute', 17], ['NinaAfter9', 13], ['luca2am', 12]],
  },
  {
    id: 'videos', name: 'Videos', singular: 'Video',
    starters: [['owen_outside', 41], ['MiloNoSignal', 34], ['giawest7', 34], ['beckett27', 27], ['rayInStereo', 24]],
  },
  {
    id: 'websites', name: 'Websites', singular: 'Website',
    starters: [['tomo_404', 32], ['julesOnMute', 27], ['NinaAfter9', 25], ['MaraPast12', 25], ['luca2am', 18]],
  },
  {
    id: 'emails', name: 'Emails', singular: 'Email',
    starters: [['DrewLeftEarly', 21], ['robin_irl', 19], ['luisAnyway', 14], ['SamStillHere', 12], ['casey_crane', 11]],
  },
];

const licenseLinks = {
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/',
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
  'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0/',
  'CC0 1.0': 'https://creativecommons.org/publicdomain/zero/1.0/',
  'Pexels License': 'https://www.pexels.com/license/',
  'Mixkit Free License': 'https://mixkit.co/license/#videoFree',
  'TemplateMo Terms': 'https://templatemo.com/about',
};
const home = document.querySelector('#home');
const game = document.querySelector('#game');
const gameCard = game.querySelector('.game-card');
const result = document.querySelector('#result');
const example = document.querySelector('#example');
const choices = [...document.querySelectorAll('[data-answer]')];
const reveal = document.querySelector('#reveal');
const next = document.querySelector('#next');
const verdict = document.querySelector('#verdict');
const source = document.querySelector('#source');
const heading = document.querySelector('.round-heading');
const scoreForm = document.querySelector('#score-form');
const username = document.querySelector('#username');
const scoreStatus = document.querySelector('#score-status');
const shareStatus = document.querySelector('#share-status');
const playerScores = readPlayerScores();
let round;
let lastQuip;

function icon(name, className = '') {
  return `<svg aria-hidden="true" class="${className}"><use href="#${name}"/></svg>`;
}

function renderHome() {
  const container = document.querySelector('#categories');
  container.innerHTML = categories.map(({ id, name }) => `
      <section class="category theme-${id}" aria-label="${name}">
        <button type="button" class="tile" data-category="${id}">
          <span class="tile-art"><img src="assets/tile-${id}.svg" alt="" width="280" height="164"></span>
          <span class="tile-label">${name}<span class="tile-play">${icon('play')}</span></span>
        </button>
        <section class="leaderboard" aria-label="${name} leaderboard">
          <h2>Leaderboard</h2>
          <ol></ol>
        </section>
      </section>`).join('');

  const boards = container.querySelectorAll('.leaderboard ol');
  categories.forEach((category, boardIndex) => {
    rankedScores(category, playerScores).forEach(({ name, score, player }, rankIndex) => {
      const rank = rankIndex + 1;
      const row = document.createElement('li');
      row.classList.toggle('player-entry', Boolean(player));
      row.innerHTML = `
        <span class="rank-icon place-${rank}" role="img" aria-label="Rank ${rank}">${rank < 4 ? icon('trophy') : rank}</span>
        <span class="leader-name"></span>
        <span class="leader-score"></span>`;
      const label = row.querySelector('.leader-name');
      label.textContent = name;
      label.title = name;
      row.querySelector('.leader-score').textContent = score;
      boards[boardIndex].append(row);
    });
  });
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
  }
  return shuffled;
}

function start(category) {
  round = { category, deck: shuffle(questions[category.id]), index: 0, number: 1, lives: 3, score: 0, answered: false };
  home.hidden = true;
  game.hidden = false;
  heading.hidden = false;
  gameCard.hidden = false;
  result.hidden = true;
  const title = document.querySelector('#round-title');
  title.textContent = category.name;
  renderQuestion();
  title.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function renderStats() {
  document.querySelector('#score').textContent = round.score;
  const lives = document.querySelector('#lives');
  lives.setAttribute('aria-label', `${round.lives} of 3 lives remaining`);
  lives.innerHTML = Array.from({ length: 3 }, (_, index) => icon('heart', index >= round.lives ? 'lost' : '')).join('');
}

function renderQuestion() {
  round.answered = false;
  renderStats();
  document.querySelector('#question-count').textContent = `Question ${round.number}`;
  reveal.hidden = true;
  for (const button of choices) {
    button.disabled = false;
    button.classList.remove('is-answer', 'is-wrong');
    button.textContent = button.dataset.answer === 'true' ? 'AI' : 'Not AI';
  }
  renderExample(round.deck[round.index]);
}

function clearExample() {
  const video = example.querySelector('video');
  if (video) {
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
  example.replaceChildren();
}

function renderExample(question) {
  clearExample();
  if (round.category.id === 'emails') {
    const mail = document.createElement('article');
    mail.className = 'mail';
    mail.innerHTML = '<h2></h2><p class="mail-from"></p><div class="mail-body"></div>';
    mail.querySelector('h2').textContent = question.subject;
    mail.querySelector('.mail-from').textContent = question.sender;
    const body = mail.querySelector('.mail-body');
    for (const paragraph of question.body) {
      const line = document.createElement('p');
      line.textContent = paragraph;
      body.append(line);
    }
    example.append(mail);
    return;
  }

  const isVideo = round.category.id === 'videos';
  const media = document.createElement(isVideo ? 'video' : 'img');
  media.addEventListener('error', () => {
    if (!example.contains(media)) return;
    const message = document.createElement('p');
    message.className = 'media-error';
    message.textContent = `${round.category.singular} unavailable`;
    example.replaceChildren(message);
    for (const button of choices) button.disabled = true;
    verdict.textContent = '';
    source.textContent = '';
    next.textContent = 'Skip';
    round.answered = true;
    reveal.hidden = false;
    next.focus();
  }, { once: true });
  media.src = `assets/${question.file}`;
  if (isVideo) {
    media.controls = true;
    media.muted = true;
    media.loop = true;
    media.playsInline = true;
    media.preload = 'auto';
    media.setAttribute('aria-label', question.alt);
  } else {
    media.alt = question.alt;
  }

  if (round.category.id === 'websites') {
    const shot = document.createElement('div');
    shot.className = 'site-shot';
    shot.innerHTML = '<div class="browser-mock"><div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i></div></div>';
    shot.firstElementChild.append(media);
    example.append(shot);
  } else {
    example.append(media);
  }
}

function renderCredit(question) {
  const { singular } = round.category;
  source.textContent = question.url ? `${singular} from ` : `${singular} generated with ${question.tool || 'ChatGPT'} for Spot the Bot`;
  if (!question.url) return;
  const link = document.createElement('a');
  link.textContent = question.credit;
  link.href = question.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  source.append(link);
  if (!question.license) return;
  const licenseUrl = licenseLinks[question.license];
  source.append(' · ');
  if (!licenseUrl) {
    source.append(question.license);
    return;
  }
  const license = link.cloneNode();
  license.href = licenseUrl;
  license.textContent = question.license;
  source.append(license);
}

function answer(guess) {
  if (!round || round.answered) return;
  round.answered = true;
  const question = round.deck[round.index];
  const correct = question.ai === guess;
  if (correct) round.score += 1;
  else round.lives -= 1;
  renderStats();

  for (const button of choices) {
    button.disabled = true;
    const value = button.dataset.answer === 'true';
    if (value === question.ai) {
      button.classList.add('is-answer');
      button.insertAdjacentHTML('afterbegin', icon('check'));
    } else if (value === guess) {
      button.classList.add('is-wrong');
      button.insertAdjacentHTML('afterbegin', icon('close'));
    }
  }
  verdict.textContent = `${correct ? 'Correct' : 'Incorrect'} · ${question.ai ? 'AI' : 'Not AI'}`;
  renderCredit(question);
  next.textContent = round.lives === 0 ? 'Results' : 'Next';
  reveal.hidden = false;
  verdict.focus({ preventScroll: true });
  reveal.scrollIntoView({ block: 'nearest' });
}

function finish() {
  const { category, score } = round;
  round.quip = chooseQuip(score, lastQuip);
  lastQuip = round.quip;
  clearExample();
  heading.hidden = true;
  gameCard.hidden = true;
  result.hidden = false;
  result.className = `game-card result theme-${category.id}`;
  document.querySelector('#result-score').textContent = score;
  document.querySelector('#result-unit').textContent = pointsLabel(score);
  document.querySelector('#result-quip').textContent = round.quip;
  document.querySelector('#share-score').href = scoreShareUrl(round);
  scoreForm.reset();
  username.setCustomValidity('');
  scoreForm.querySelector('button').disabled = false;
  username.readOnly = false;
  scoreStatus.hidden = true;
  shareStatus.hidden = true;
  document.querySelector('#save-card').href = '#result';
  const title = document.querySelector('#result-title');
  title.textContent = `${category.name} · Game over`;
  title.focus();
}

function showRoute() {
  const category = categories.find(({ id }) => window.location.hash === `#${id}`);
  if (category) {
    start(category);
    return;
  }
  const lastCategory = round?.category.id;
  round = undefined;
  clearExample();
  game.hidden = true;
  home.hidden = false;
  renderHome();
  if (lastCategory) home.querySelector(`[data-category="${lastCategory}"]`).focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

document.querySelector('#categories').addEventListener('click', event => {
  const tile = event.target.closest('[data-category]');
  if (tile) window.location.hash = tile.dataset.category;
});

for (const button of choices) {
  button.addEventListener('click', () => answer(button.dataset.answer === 'true'));
}

next.addEventListener('click', () => {
  if (!round?.answered) return;
  if (round.lives === 0) {
    finish();
    return;
  }
  round.index += 1;
  round.number += 1;
  if (round.index === round.deck.length) {
    const last = round.deck.at(-1);
    round.deck = shuffle(questions[round.category.id]);
    if (round.deck.length > 1 && round.deck[0] === last) {
      [round.deck[0], round.deck[1]] = [round.deck[1], round.deck[0]];
    }
    round.index = 0;
  }
  renderQuestion();
  document.querySelector('#round-title').focus({ preventScroll: true });
  gameCard.scrollIntoView({ block: 'nearest' });
});

username.addEventListener('input', () => username.setCustomValidity(''));
scoreForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!round?.quip || username.readOnly) return;
  const name = username.value.trim();
  if (!name) {
    username.setCustomValidity('Enter a username to save your score.');
    username.reportValidity();
    return;
  }
  const { entry, improved, saved } = recordScore(playerScores, round, name);
  const place = rankedScores(round.category, playerScores)
    .findIndex(row => row.player && row.name === entry.name) + 1;
  const status = [improved ? 'Score saved' : `Personal best ${entry.score}`, place ? `rank ${place}` : `outside the top ${round.category.starters.length}`];
  if (!saved) status.push('this session');
  scoreStatus.textContent = status.join(' · ');
  scoreStatus.hidden = false;
  username.readOnly = true;
  scoreForm.querySelector('button').disabled = true;
});

document.querySelector('#save-card').addEventListener('click', event => {
  const link = event.currentTarget;
  try {
    const accent = getComputedStyle(result).getPropertyValue('--tile').trim();
    link.download = `spot-the-bot-${round.category.id}-${round.score}.png`;
    link.href = createScorecard(round, accent);
    shareStatus.hidden = true;
  } catch {
    event.preventDefault();
    shareStatus.textContent = 'Couldn’t download the scorecard';
    shareStatus.hidden = false;
  }
});

document.querySelector('#replay').addEventListener('click', () => start(round.category));
window.addEventListener('hashchange', showRoute);
showRoute();
