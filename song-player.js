'use strict';

function createSongPlayer(audio, question) {
  const element = document.createElement('div');
  element.className = 'song-player';
  element.innerHTML = `
    <div class="song-info" aria-live="polite">
      <span class="record" aria-hidden="true"></span>
      <div><strong>Mystery track</strong><span>Artist hidden until you guess</span></div>
    </div>
    <canvas aria-hidden="true"></canvas>
    <div class="song-controls">
      <button class="toggle" aria-label="Play excerpt">
        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#play"/></svg>
        <svg viewBox="0 0 24 24" aria-hidden="true" hidden><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>
      </button>
      <span class="elapsed"></span>
      <input type="range" min="0" max="20" value="0" step="0.01" aria-label="Seek in excerpt">
      <span class="duration"></span>
      <button class="mute" aria-label="Mute">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 9h4l6-5v16l-6-5H3Z"/>
          <path class="sound" d="M16 8q4 4 0 8m3-11q7 7 0 14"/>
          <path class="silent" d="m16 9 6 6m0-6-6 6" hidden/>
        </svg>
      </button>
    </div>`;
  element.append(audio);
  const find = selector => element.querySelector(selector);
  const toggle = find('.toggle');
  const mute = find('.mute');
  const seek = find('input');
  const canvas = find('canvas');
  const ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const wave = atob(songWaves[question.file]);
  let frame;
  let width, height, gradient;

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const scale = Math.min(devicePixelRatio, 2);
    canvas.width = width * scale;
    canvas.height = height * scale;
    ctx.scale(scale, scale);
    gradient = ctx.createLinearGradient(0, 0, width, 0);
    ['#75e7ff', '#a498ff', '#ffc7ed', '#ff87c2', '#ffb577'].forEach((color, i) =>
      gradient.addColorStop(i / 4, color));
    draw();
  }

  // Scroll a window of the clip's RMS envelope past the center playhead.
  // Pad the ends by reflection so even the paused intro shows the track.
  function draw() {
    if (!width) return;
    const fraction = audio.currentTime / Number(seek.max);
    const step = width < 500 ? 5 : 7;
    const center = reduced.matches ? wave.length / 2 : fraction * (wave.length - 1);
    const stride = reduced.matches ? wave.length * step / width : 2;
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = gradient;
    ctx.lineCap = 'round';
    ctx.lineWidth = step * 0.62;
    ctx.beginPath();
    const offset = center / stride;
    for (let i = Math.floor(offset - width / (2 * step)); i <= offset + width / (2 * step); i++) {
      const x = width / 2 + (i - offset) * step;
      const index = Math.abs(Math.round(i * stride));
      const sample = wave.charCodeAt(index >= wave.length ? 2 * wave.length - index - 2 : index);
      const envelope = Math.sin(Math.PI * Math.max(0, x) / width);
      const size = 1 + height * 0.47 * sample / 255 * Math.sqrt(envelope);
      ctx.moveTo(x, height / 2 - size);
      ctx.lineTo(x, height / 2 + size);
    }
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.fillRect(reduced.matches ? fraction * width : width / 2, 0, 1.5, height);
  }

  const time = seconds => '0:' + String(Math.floor(seconds)).padStart(2, '0');
  function sync() {
    const duration = Number.isFinite(audio.duration) ? audio.duration : 20;
    seek.max = duration;
    seek.value = audio.currentTime;
    seek.style.setProperty('--position', (100 * audio.currentTime / duration) + '%');
    seek.setAttribute('aria-valuetext', time(audio.currentTime) + ' of ' + time(Math.round(duration)));
    find('.elapsed').textContent = time(audio.currentTime);
    find('.duration').textContent = time(Math.round(duration));
    draw();
  }
  function animate() {
    if (audio.paused || !element.isConnected) return;
    draw();
    frame = requestAnimationFrame(animate);
  }
  function playback() {
    toggle.setAttribute('aria-label', audio.paused ? 'Play excerpt' : 'Pause excerpt');
    toggle.firstElementChild.toggleAttribute('hidden', !audio.paused);
    toggle.lastElementChild.toggleAttribute('hidden', audio.paused);
    cancelAnimationFrame(frame);
    if (!reduced.matches) animate();
    sync();
  }
  toggle.onclick = () => {
    if (audio.paused) audio.play().catch(playback);
    else audio.pause();
  };
  mute.onclick = () => {
    audio.muted = !audio.muted;
    mute.setAttribute('aria-label', audio.muted ? 'Unmute' : 'Mute');
    find('.sound').toggleAttribute('hidden', audio.muted);
    find('.silent').toggleAttribute('hidden', !audio.muted);
  };
  seek.oninput = () => { audio.currentTime = Number(seek.value); sync(); };
  audio.onplay = audio.onpause = audio.onended = playback;
  audio.ontimeupdate = audio.onloadedmetadata = sync;
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  reduced.addEventListener('change', playback);
  sync();

  function revealArtist() {
    const { title, artist } = question;
    find('.song-info strong').textContent = title;
    find('.song-info div span').textContent = question.ai ? 'AI music by ' + artist : artist;
    if (question.file.startsWith('daily/')) return;
    const url = new URL(question.url);
    const collection = url.pathname.split('/')[2];
    const photo = new Image();
    const profile = question.profile || (url.hostname === 'freemusicarchive.org' && collection + '.webp');
    photo.alt = profile ? 'Artist profile for ' + artist : 'Collection cover for ' + title;
    photo.title = photo.alt;
    photo.onload = () => find('.record').replaceWith(photo);
    photo.src = 'assets/songs/art/' + (profile || collection + '.jpg');
  }

  return { element, revealArtist, destroy() {
    observer.disconnect();
    reduced.removeEventListener('change', playback);
    cancelAnimationFrame(frame);
  } };
}
