'use strict';

const unlockForm = document.querySelector('#unlock-dashboard');
const accessInput = document.querySelector('#access-key');
const reportPanel = document.querySelector('#engagement-report');
const statusMessage = document.querySelector('#dashboard-status');
const dateRange = document.querySelector('#date-range');
const refreshButton = document.querySelector('#refresh-dashboard');
const lockButton = document.querySelector('#lock-dashboard');
let accessKey = '';
let revision = 0;

function formatDuration(seconds) {
  const time = Math.round(seconds);
  const hours = Math.floor(time / 3600);
  const minutes = Math.floor(time % 3600 / 60);
  if (hours) return `${hours}h ${minutes}m`;
  if (minutes) return `${minutes}m ${time % 60}s`;
  return `${time}s`;
}

function average(seconds, visits) {
  return visits ? formatDuration(seconds / visits) : '–';
}

function showStatus(message = '') {
  statusMessage.textContent = message;
  statusMessage.hidden = !message;
}

function setText(id, value) {
  document.querySelector(`#${id}`).textContent = value;
}

function setRows(selector, rows) {
  const body = document.querySelector(selector);
  body.replaceChildren(...rows.map(values => {
    const row = document.createElement('tr');
    for (const value of values) {
      const cell = document.createElement('td');
      cell.textContent = value;
      row.appendChild(cell);
    }
    return row;
  }));
}

function renderReport(data) {
  const total = data.total;
  setText('visit-count', total.visits.toLocaleString());
  setText('average-visit', average(total.seconds, total.visits));
  setText('total-visit-time', `${formatDuration(total.seconds)} total`);
  setText('average-play', average(total.playSeconds, total.playingVisits));
  setText('total-play-time', `${formatDuration(total.playSeconds)} total`);
  setText('completed-rounds', total.completed.toLocaleString());
  setText('rounds-started', `${total.started.toLocaleString()} rounds started`);

  setRows('#category-report', categories.map(({ id, name }) => {
    const item = data.categories[id];
    return [name, formatDuration(item.seconds), item.started.toLocaleString(), item.completed.toLocaleString()];
  }));
  setRows('#daily-report', Object.entries(data.daily).reverse().map(([day, item]) => [
    day, item.visits.toLocaleString(), average(item.seconds, item.visits), formatDuration(item.playSeconds), item.completed.toLocaleString(),
  ]));
  showStatus(data.limited ? 'The monthly tracking limit was reached. These totals may be incomplete.' : '');
}

function lockDashboard() {
  revision += 1;
  accessKey = '';
  accessInput.value = '';
  for (const id of ['visit-count', 'average-visit', 'average-play', 'completed-rounds', 'total-visit-time', 'total-play-time', 'rounds-started']) setText(id, '');
  setRows('#category-report', []);
  setRows('#daily-report', []);
  reportPanel.hidden = true;
  lockButton.hidden = true;
  unlockForm.hidden = false;
  showStatus();
}

async function loadReport() {
  const requestRevision = ++revision;
  const submit = unlockForm.querySelector('button');
  submit.disabled = true;
  refreshButton.disabled = true;
  showStatus('Loading analytics…');
  try {
    const response = await fetch(`/api/engagement?days=${dateRange.value}`, {
      headers: { Authorization: `Bearer ${accessKey}` }, cache: 'no-store', signal: AbortSignal.timeout(10000),
    });
    if (requestRevision !== revision) return;
    if (response.status === 401) { lockDashboard(); showStatus('That access key is invalid.'); return; }
    if (!response.ok) throw new Error('Could not load analytics.');
    const data = await response.json();
    if (requestRevision !== revision) return;
    renderReport(data);
    unlockForm.hidden = true;
    lockButton.hidden = false;
    reportPanel.hidden = false;
  } catch {
    if (requestRevision === revision) showStatus('Analytics are temporarily unavailable. Try refreshing.');
  } finally {
    submit.disabled = false;
    refreshButton.disabled = false;
  }
}

unlockForm.addEventListener('submit', event => {
  event.preventDefault();
  accessKey = accessInput.value.trim();
  if (!accessKey) return;
  accessInput.value = '';
  loadReport();
});
lockButton.addEventListener('click', lockDashboard);
refreshButton.addEventListener('click', loadReport);
dateRange.addEventListener('change', loadReport);
