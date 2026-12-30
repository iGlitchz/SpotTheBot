'use strict';

const licenseLinks = {
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/',
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
  'CC BY-SA 3.0 AU': 'https://creativecommons.org/licenses/by-sa/3.0/au/',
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
const saveScoreButton = scoreForm.querySelector('button');
const scoreStatus = document.querySelector('#score-status');
const shareStatus = document.querySelector('#share-status');
const leaderboardStatus = document.querySelector('#leaderboard-status');
const leaderboardEndpoint = /^https?:$/.test(window.location.protocol) ? 'api/leaderboard' : '';
const playerScores = readPlayerScores();
const rotations = new Map();
let sharedBoard;
let boardRequest;
let round;
let songPlayer;
let lastQuip;

function icon(name, className = '') {
  return `<svg aria-hidden="true" class="${className}"><use href="#${name}"/></svg>`;
}

function renderCategory({ id, name }) {
  return `
      <section class="category theme-${id}" aria-label="${name}" data-board="${id}">
        <button type="button" class="tile" data-category="${id}">
          <span class="tile-art"><img src="assets/tile-${id}.svg" alt="" width="280" height="164"></span>
          <span class="tile-label">${name}<span class="tile-play">${icon('play')}</span></span>
        </button>
        <section class="leaderboard" aria-label="${name} leaderboard">
          <h2>Leaderboard</h2>
          <ol></ol>
        </section>
      </section>`;
}

function renderHome() {
  document.querySelector('#categories').innerHTML = categories.map(renderCategory).join('');
  renderDailyTile();
  renderLeaderboards();
}

function renderDailyTile() {
  const edition = dailyEdition();
  const panel = document.querySelector('#beta-categories');
  const status = edition ? edition.deck.at(-1).name : 'This series has ended.';
  panel.innerHTML = `
    <button class="daily-tile theme-daily" data-category="daily" type="button" ${edition ? '' : 'disabled'}>
      <span class="tile-art"><img src="assets/tile-daily.svg" alt=""></span>
      <span class="daily-copy">
        <strong>Daily Load ${edition ? '· ' + edition.label : ''}</strong>
        <span>${edition ? 'Five categories + ' + status : status}</span>
        <small>${edition ? 'New at midnight ET' : 'Play the collection in Categories'}</small>
      </span>
      <span class="tile-play">${icon('play')}</span>
    </button>`;
}

function renderLeaderboards() {
  const scores = sharedBoard?.scores ?? playerScores;
  categories.forEach(category => {
    const board = home.querySelector(`[data-board="${category.id}"] .leaderboard ol`);
    board.replaceChildren();
    rankedScores(category, scores).forEach(({ name, score, player }, rankIndex) => {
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
      board.append(row);
    });
  });
}

async function leaderboardRequest(payload) {
  const options = { signal: AbortSignal.timeout(8000), cache: 'no-store' };
  if (payload) {
    options.method = 'POST';
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(payload);
  }
  const response = await fetch(leaderboardEndpoint, options);
  if (!response.headers.get('Content-Type')?.includes('application/json')) {
    throw new Error('Shared leaderboard unavailable.');
  }
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}

function updateSharedBoard(board) {
  if (!sharedBoard || board.revision >= sharedBoard.revision) {
    sharedBoard = board;
    if (!home.hidden) renderLeaderboards();
  }
  leaderboardStatus.hidden = true;
}

function refreshSharedBoard() {
  if (!leaderboardEndpoint || boardRequest) return;
  boardRequest = leaderboardRequest().then(updateSharedBoard).catch(() => {
    leaderboardStatus.textContent = sharedBoard ? 'Couldn’t refresh shared scores.' : 'Shared leaderboard unavailable. Showing scores from this browser.';
    leaderboardStatus.hidden = false;
  }).finally(() => { boardRequest = undefined; });
}

function rotationKey(category) {
  return `spot-bot-${category.singular.toLowerCase()}-rotation-v1`;
}

function readRotation(category, size) {
  const cached = rotations.get(category.id);
  const current = cached?.size === size ? cached : undefined;
  try {
    const saved = JSON.parse(localStorage.getItem(rotationKey(category)));
    if (saved?.size === size && validRotation(saved)) {
      if (current?.seed === saved.seed && current.position > saved.position) return current;
      return saved;
    }
  } catch {
    // Keep rotating within the open page when browser storage is unavailable.
  }
  return current;
}

function rememberQuestion() {
  const { category, seed } = round;
  const position = round.startPosition + round.number;
  const saved = readRotation(category, round.items.length);
  if (saved?.seed === seed && saved.position >= position) return;
  const next = { seed, position, size: round.items.length };
  rotations.set(category.id, next);
  try {
    localStorage.setItem(rotationKey(category), JSON.stringify(next));
  } catch {
    // The in-memory position still carries over to the next round.
  }
}

async function start(category) {
  engagement?.endRound();
  const daily = category.id === 'daily' && dailyEdition();
  if (category.id === 'daily' && !daily) {
    window.location.hash = '';
    return;
  }
  const items = daily ? daily.deck : regularItems(category.id, releasedCount());
  const rotation = daily ? null : readRotation(category, items.length);
  const activeRound = { category, items, daily, seed: rotation?.seed, startPosition: rotation?.position ?? 0, number: 1, lives: 3, score: 0, answers: [], answered: false };
  round = activeRound;
  home.hidden = true;
  game.hidden = false;
  heading.hidden = false;
  gameCard.hidden = false;
  result.hidden = true;
  clearExample();
  const title = document.querySelector('#round-title');
  document.querySelector('#choices').hidden = false;
  title.textContent = category.name;
  title.focus({ preventScroll: true });
  window.scrollTo(0, 0);

  document.querySelector('#lives').hidden = Boolean(daily);
  if (daily) {
    Object.assign(round, { deck: items, index: 0 });
    renderQuestion();
    return;
  }
  if (leaderboardEndpoint) {
    reveal.hidden = true;
    choices.forEach(button => { button.disabled = true; });
    renderStats();
    document.querySelector('#question-count').textContent = 'Question 1';
    example.textContent = 'Loading question…';
    try {
      const ticket = await leaderboardRequest({ action: 'start', category: category.id, rotation });
      activeRound.items = regularItems(category.id, ticket.released);
      activeRound.seed = ticket.seed;
      activeRound.token = ticket.token;
      activeRound.startPosition = ticket.position ?? 0;
    } catch {
      // Play remains available when the shared service cannot start a round.
    }
  }
  if (round !== activeRound) return;
  activeRound.seed ??= crypto.getRandomValues(new Uint32Array(1))[0];
  Object.assign(activeRound, roundDeckAt(activeRound.items, activeRound.seed, activeRound.startPosition));
  engagement?.startRound(category.id);
  renderQuestion();
}

function renderStats() {
  document.querySelector('#score').textContent = round.score;
  const lives = document.querySelector('#lives');
  lives.setAttribute('aria-label', `${round.lives} of 3 lives remaining`);
  lives.innerHTML = Array.from({ length: 3 }, (_, index) => icon('heart', index >= round.lives ? 'lost' : '')).join('');
}

function renderQuestion() {
  round.answered = false;
  const question = round.deck[round.index];
  const finale = question.kind === 'finale';
  document.querySelector('#choices').hidden = finale;
  if (!round.daily) rememberQuestion();
  renderStats();
  document.querySelector('#question-count').textContent = round.daily
    ? `${round.daily.label} · ${round.number} of ${round.deck.length} · ${finale ? 'Final game' : categories.find(c => c.id === question.kind).singular}`
    : `Question ${round.number}`;
  reveal.hidden = true;
  for (const button of choices) {
    button.disabled = false;
    button.classList.remove('is-answer', 'is-wrong');
    button.textContent = button.dataset.answer === 'true' ? 'AI' : 'Not AI';
  }
  if (finale) renderFinale(question);
  else renderExample(question);
}

function clearExample() {
  songPlayer?.destroy();
  songPlayer = undefined;
  const media = example.querySelector('video, audio');
  if (media) {
    media.pause();
    media.removeAttribute('src');
    media.load();
  }
  example.replaceChildren();
}

function renderExample(question) {
  clearExample();
  const kind = question.kind || round.category.id;
  if (kind === 'emails') {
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

  const isVideo = kind === 'videos';
  const isSong = kind === 'songs';
  const media = document.createElement(isVideo ? 'video' : isSong ? 'audio' : 'img');
  media.addEventListener('error', () => {
    if (!example.contains(media) || round.answered) return;
    const message = document.createElement('p');
    message.className = 'media-error';
    message.textContent = `${categories.find(c => c.id === kind).singular} unavailable`;
    clearExample();
    example.replaceChildren(message);
    for (const button of choices) button.disabled = true;
    verdict.textContent = '';
    source.textContent = '';
    next.textContent = 'Skip';
    round.answers.push('-');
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
  } else if (isSong) {
    media.preload = 'metadata';
    media.setAttribute('aria-label', 'Song excerpt to classify');
  } else {
    media.alt = question.alt;
  }

  if (isSong) {
    songPlayer = createSongPlayer(media, question);
    example.append(songPlayer.element);
  } else if (kind === 'websites') {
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
  const { singular } = categories.find(c => c.id === question.kind) || round.category;
  const generated = `generated with ${question.tool || 'ChatGPT'} for ${document.title}`;
  source.textContent = question.url ? `${singular} from ` : `${question.title ? `${question.title} ·` : singular} ${generated}`;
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
  if (!round?.deck || round.answered) return;
  round.answered = true;
  round.answers.push(guess ? '1' : '0');
  const question = round.deck[round.index];
  const correct = question.ai === guess;
  if (correct) round.score += 1;
  else if (!round.daily) round.lives -= 1;
  if (round.lives === 0) engagement?.endRound(true);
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
  songPlayer?.revealArtist();
  next.textContent = round.lives === 0 ? 'Results' : 'Next';
  reveal.hidden = false;
  verdict.focus({ preventScroll: true });
  reveal.scrollIntoView({ block: 'nearest' });
}

function renderFinale(question) {
  clearExample();
  const box = document.createElement('article');
  box.className = 'finale';
  box.innerHTML = '<h2></h2><p></p>';
  box.querySelector('h2').textContent = question.name;
  box.querySelector('p').textContent = question.prompt;
  for (const [index, option] of question.options.entries()) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer answer-ai';
    button.textContent = option;
    button.onclick = () => {
      if (round.answered) return;
      round.answered = true;
      const correct = index === question.correct;
      if (correct) round.score++;
      for (const [i, choice] of box.querySelectorAll('button').entries()) {
        choice.disabled = true;
        if (i === question.correct) choice.classList.add('is-answer');
        else if (i === index) choice.classList.add('is-wrong');
      }
      renderStats();
      verdict.textContent = (correct ? 'Correct' : 'Incorrect') + ' · ' + question.options[question.correct];
      renderCredit(question);
      next.textContent = 'Results';
      reveal.hidden = false;
      next.focus();
    };
    box.append(button);
  }
  example.append(box);
}

function finish() {
  const { category, score } = round;
  scoreForm.hidden = Boolean(round.daily);
  round.quip = round.daily
    ? (score === round.deck.length ? 'Perfect sweep!' : 'Thanks for playing!') + ' · ' + round.daily.label + ' · ' + score + ' of ' + round.deck.length
    : chooseQuip(score, lastQuip);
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
  saveScoreButton.disabled = false;
  username.readOnly = false;
  scoreStatus.hidden = true;
  shareStatus.hidden = true;
  document.querySelector('#save-card').href = '#result';
  const title = document.querySelector('#result-title');
  title.textContent = `${category.name} · Game over`;
  title.focus();
}

function showRoute() {
  const category = window.location.hash === '#daily'
    ? { id: 'daily', name: 'Daily Load', singular: 'Final game' }
    : categories.find(({ id }) => window.location.hash === `#${id}`);
  if (category) {
    start(category);
    return;
  }
  const lastCategory = round?.category.id;
  engagement?.endRound();
  round = undefined;
  clearExample();
  game.hidden = true;
  home.hidden = false;
  renderHome();
  refreshSharedBoard();
  if (lastCategory) home.querySelector(`[data-category="${lastCategory}"]`).focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

home.addEventListener('click', event => {
  const tile = event.target.closest('[data-category]');
  if (tile) window.location.hash = tile.dataset.category;
});

for (const button of choices) {
  button.addEventListener('click', () => answer(button.dataset.answer === 'true'));
}

next.addEventListener('click', () => {
  if (!round?.answered) return;
  if (round.lives === 0 || (round.daily && round.number === round.deck.length)) {
    finish();
    return;
  }
  round.index += 1;
  round.number += 1;
  if (round.index === round.deck.length) {
    const last = round.deck.at(-1);
    round.pass += 1;
    round.deck = makeRoundDeck(round.items, round.seed, round.pass, last);
    round.index = 0;
  }
  renderQuestion();
  document.querySelector('#round-title').focus({ preventScroll: true });
  gameCard.scrollIntoView({ block: 'nearest' });
});

username.addEventListener('input', () => username.setCustomValidity(''));
scoreForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (!round?.quip || username.readOnly) return;
  const name = username.value.trim();
  if (!name) {
    username.setCustomValidity('Enter a username to save your score.');
    username.reportValidity();
    return;
  }
  const completedRound = round;
  const { entry, improved, saved } = recordScore(playerScores, completedRound, name);
  const place = rankedScores(completedRound.category, playerScores)
    .findIndex(row => row.player && row.name === entry.name) + 1;
  scoreStatus.hidden = false;
  username.readOnly = true;
  saveScoreButton.disabled = true;
  if (!leaderboardEndpoint) {
    const status = [improved ? 'Score saved' : `Personal best ${entry.score}`, place ? `rank ${place}` : 'outside the top five'];
    if (!saved) status.push('this session');
    scoreStatus.textContent = status.join(' · ');
    return;
  }
  if (!completedRound.token) {
    scoreStatus.textContent = saved ? 'Saved in this browser. Start an online round to share a score.' : 'Start an online round to share a score.';
    return;
  }
  scoreStatus.textContent = 'Saving to the shared leaderboard…';
  try {
    const published = await leaderboardRequest({ action: 'save', token: completedRound.token, answers: completedRound.answers.join(''), name });
    updateSharedBoard(published);
    if (round !== completedRound) return;
    if (published.best !== undefined) scoreStatus.textContent = `Shared best ${published.best} · rank ${published.place}`;
    else scoreStatus.textContent = published.place ? `Shared leaderboard · rank ${published.place}` : 'Outside the shared top five';
  } catch (error) {
    if (round !== completedRound) return;
    scoreStatus.textContent = saved ? `Saved in this browser. ${error.message}` : error.message;
    username.readOnly = false;
    saveScoreButton.disabled = false;
  }
});

document.querySelector('#save-card').addEventListener('click', event => {
  const link = event.currentTarget;
  try {
    const accent = getComputedStyle(result).getPropertyValue('--tile').trim();
    link.download = `ai-or-hey-hi-${round.category.id}-${round.score}.png`;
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
// Leave an in-progress game intact across midnight. New starts use the new date.
let displayedDay = dailyIndex();
function checkDay() {
  const today = dailyIndex();
  if (displayedDay === today) return;
  displayedDay = today;
  if (!home.hidden) renderDailyTile();
}
function scheduleDayCheck() {
  // Eastern midnight always lands on an exact UTC hour, including DST.
  const hour = 3600000;
  window.setTimeout(() => {
    checkDay();
    scheduleDayCheck();
  }, hour - Date.now() % hour);
}
scheduleDayCheck();
document.addEventListener('visibilitychange', checkDay);
window.addEventListener('focus', () => { if (!home.hidden) refreshSharedBoard(); });
showRoute();
