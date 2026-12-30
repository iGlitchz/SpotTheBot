'use strict';

// Compare calendar dates in Eastern time, independent of device zone and DST.
const dailyStart = '2026-12-29';
const dailyOrder = ['images', 'songs', 'videos', 'emails', 'websites'];
const dayFormat = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit',
});

function dailyIndex(now = new Date()) {
  return (Date.parse(dayFormat.format(now)) - Date.parse(dailyStart)) / 86400000;
}

function releasedCount(index = dailyIndex()) {
  return Math.max(0, Math.min(index, dailyCatalog.length));
}

function regularItems(category, count) {
  return questions[category].concat(dailyCatalog.slice(0, count).map(day => day[category]));
}

function dailyEdition(index = dailyIndex()) {
  const day = dailyCatalog[index];
  if (!day) return null;
  const date = new Date(Date.parse(dailyStart) + index * 86400000);
  const label = date.toLocaleDateString('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric' });
  const deck = dailyOrder.map(key => ({ ...day[key], kind: key }));
  deck.push({ ...day.finale, kind: 'finale' });
  return { label, index, deck };
}
