'use strict';

const engagement = (() => {
  if (window.location.protocol !== 'https:' || navigator.webdriver || navigator.globalPrivacyControl) return null;

  const sessionId = crypto.randomUUID();
  const startedAt = Date.now();
  const idleLimit = 2 * 60 * 1000;
  const reportInterval = 4 * 60 * 1000;
  const categoryStats = Object.fromEntries(categories.map(({ id }) => [id, { milliseconds: 0, started: 0, completed: 0 }]));
  let siteTime = 0;
  let playing;
  let lastTick = performance.now();
  let lastActivity = lastTick;
  let foreground = document.visibilityState === 'visible' && document.hasFocus();
  let lastReport;

  function measure() {
    const now = performance.now();
    if (foreground) {
      const elapsed = Math.max(0, Math.min(now, lastActivity + idleLimit) - lastTick);
      siteTime += elapsed;
      if (playing) categoryStats[playing].milliseconds += elapsed;
    }
    lastTick = now;
  }

  function activity() {
    measure();
    lastActivity = lastTick;
  }

  function report(closing = false) {
    measure();
    const snapshot = JSON.stringify({
      id: sessionId,
      startedAt,
      seconds: Math.floor(siteTime / 1000),
      categories: Object.fromEntries(Object.entries(categoryStats).map(([id, data]) => [id, {
        seconds: Math.floor(data.milliseconds / 1000), started: data.started, completed: data.completed,
      }])),
    });
    if (snapshot === lastReport) return;
    const previousReport = lastReport;
    lastReport = snapshot;

    const endpoint = '/api/engagement';
    if (closing && navigator.sendBeacon?.(endpoint, new Blob([snapshot], { type: 'application/json' }))) return;

    const retryLater = () => { if (lastReport === snapshot) lastReport = previousReport; };
    fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: snapshot, keepalive: true })
      .then(response => { if (!response.ok) retryLater(); }).catch(retryLater);
  }

  function updateForeground() {
    measure();
    const nextState = document.visibilityState === 'visible' && document.hasFocus();
    if (nextState && !foreground) lastActivity = lastTick;
    foreground = nextState;
    if (document.visibilityState === 'hidden') report(true);
  }

  for (const event of ['pointerdown', 'keydown', 'scroll']) {
    window.addEventListener(event, activity, { capture: true, passive: true });
  }
  window.addEventListener('focus', updateForeground);
  window.addEventListener('blur', updateForeground);
  document.addEventListener('visibilitychange', updateForeground);
  window.addEventListener('pageshow', updateForeground);
  window.addEventListener('pagehide', () => {
    report(true);
    foreground = false;
  });
  window.setInterval(() => { if (foreground) report(); }, reportInterval);

  return {
    startRound(category) {
      measure();
      playing = category;
      categoryStats[category].started += 1;
    },
    endRound(completed = false) {
      measure();
      if (playing && completed) categoryStats[playing].completed += 1;
      playing = undefined;
    },
  };
})();
