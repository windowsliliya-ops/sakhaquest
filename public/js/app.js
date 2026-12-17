// Точка входа: загрузка словника, настройка, регистрация экранов и запуск.
import { app, $, icon, applySettings, openPause, closePause, updateStars } from './core.js';
import { audio } from './audio.js';
import { starSvg } from './art.js';
import { db, ensureClientId } from './storage.js';
import { registerScreens } from './screens.js';
import { registerGame } from './games.js';
import { initSync, watchSaves } from './sync.js';

async function loadData() {
  const res = await fetch('data/words.json', { cache: 'no-cache' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (!Array.isArray(data.words) || !Array.isArray(data.themes)) throw new Error('неверный формат словника');
  return data;
}

function buildChrome() {
  $('#btn-home').innerHTML = icon('home', 30);
  $('#btn-pause').innerHTML = `${icon('pause', 28)}<span class="lbl">Пауза</span>`;
  $('#stars-chip .stars-ic').innerHTML = starSvg(true, 28);
  $('#btn-resume').innerHTML = `${icon('play', 28)}<span>Продолжить</span>`;
  $('#btn-pause-home').innerHTML = `${icon('home', 24)}<span>Домой</span>`;

  $('#btn-home').addEventListener('click', () => app.go('start'));
  $('#btn-pause').addEventListener('click', openPause);
  $('#btn-resume').addEventListener('click', closePause);
  $('#btn-pause-home').addEventListener('click', () => app.go('start'));
  $('#pause').addEventListener('keydown', (e) => e.key === 'Escape' && closePause());
}

function watchVisibility() {
  const apply = () => {
    const hidden = document.hidden;
    app.session.hidden = hidden;
    app.session.last = performance.now();
    if (hidden) audio.stop(); // потеря фокуса вкладки: звук остановлен, таймер на паузе
  };
  document.addEventListener('visibilitychange', apply);
  addEventListener('blur', () => audio.stop());
}

async function registerWorker() {
  if (!('serviceWorker' in navigator)) return;
  if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
  try {
    await navigator.serviceWorker.register('sw.js');
  } catch (e) {
    console.warn('[sw] офлайн-режим недоступен:', e.message);
  }
}

async function main() {
  applySettings();
  buildChrome();
  try {
    app.setData(await loadData());
  } catch (e) {
    console.error('[data] не удалось загрузить словник:', e.message);
    $('#loading-text').textContent =
      'Не удалось загрузить игру. Откройте её через сервер (npm start → http://localhost:3000), а не двойным щелчком по файлу.';
    return;
  }
  ensureClientId();
  registerScreens();
  registerGame();
  watchVisibility();
  watchSaves();
  $('#screen-loading').remove();
  updateStars();
  app.go('start');
  setInterval(() => app.tick(), 250);
  initSync().then(updateStars);
  registerWorker();
}

main();

// Для отладки и автотестов в браузере
window.__sahatyla = { app, db, audio };
