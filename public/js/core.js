// Ядро приложения: навигация между экранами (одностраничное приложение, раздел 7 ТЗ),
// таймер игровой сессии, пауза, диалоги и кнопка с удержанием.
import { audio } from './audio.js';
import { icon } from './art.js';
import { createRng, sessionExpired } from './game.js';
import { db, save } from './storage.js';

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/** Мини-помощник для создания элементов. */
export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') node.className = v;
    else if (k === 'html') node.innerHTML = v;
    else if (k === 'text') node.textContent = v;
    else if (k === 'style') node.setAttribute('style', v);
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v);
    else node.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat()) {
    if (c === null || c === undefined || c === false) continue;
    node.append(c.nodeType ? c : document.createTextNode(String(c)));
  }
  return node;
}

const query = new URLSearchParams(location.search);
const seedParam = query.get('seed');

export const app = {
  /** Данные из data/words.json */
  data: { params: {}, themes: [], words: [], ui: {} },
  wordsById: new Map(),
  themesById: new Map(),

  /** Генератор случайных чисел; ?seed=123 даёт воспроизводимые раунды (приложение В). */
  rng: createRng(seedParam !== null && seedParam !== '' ? Number(seedParam) : undefined),

  screens: {},
  current: null,
  currentParams: {},
  timers: new Set(),

  session: { started: false, elapsed: 0, paused: false, hidden: false, last: performance.now() },
  /** ?session=0.1 — сократить сессию до 0,1 минуты (для проверки ТК-10). */
  sessionOverrideMinutes: query.get('session') ? Number(query.get('session')) : null,

  setData(data) {
    this.data = data;
    this.wordsById = new Map(data.words.map((w) => [w.id, w]));
    this.themesById = new Map(data.themes.map((t) => [t.id, t]));
  },
  p(name) {
    return this.data.params?.[name];
  },
  themeWords(themeId) {
    return this.data.words.filter((w) => w.theme === themeId);
  },

  register(name, impl) {
    this.screens[name] = { header: true, pause: true, ...impl, node: document.getElementById(`screen-${name}`) };
  },

  /** Таймер, который автоматически отменяется при смене экрана. */
  later(fn, ms) {
    const id = setTimeout(() => {
      this.timers.delete(id);
      fn();
    }, ms);
    this.timers.add(id);
    return id;
  },
  clearLater() {
    this.timers.forEach(clearTimeout);
    this.timers.clear();
  },

  go(name, params = {}) {
    const next = this.screens[name];
    if (!next) return console.error('[nav] нет экрана', name);
    this.clearLater();
    audio.stop();
    closeOverlays();
    const prev = this.screens[this.current];
    if (prev) {
      prev.leave?.();
      prev.node.hidden = true;
    }
    this.current = name;
    this.currentParams = params;
    next.node.hidden = false;
    next.node.scrollTop = 0;
    $('#topbar').hidden = !next.header;
    $('#btn-pause').hidden = !next.pause;
    document.body.dataset.screen = name;
    const title = typeof next.title === 'function' ? next.title(params) : next.title || '';
    $('#topbar-title').textContent = title;
    updateStars();
    next.enter?.(params);
    // фокус на заголовок экрана — для клавиатуры и экранных дикторов
    const h = next.node.querySelector('h1, [data-focus]');
    if (h) {
      h.setAttribute('tabindex', '-1');
      h.focus({ preventScroll: true });
    }
  },

  // ---- Таймер сессии (ФТ-10) ----
  sessionMinutes() {
    return this.sessionOverrideMinutes || db.settings.sessionMinutes || this.p('sessionMinutesDefault') || 10;
  },
  sessionRunning() {
    const s = this.session;
    return s.started && !s.paused && !s.hidden && ['themes', 'minigames', 'game', 'result', 'album'].includes(this.current);
  },
  startSession() {
    this.session.started = true;
    this.session.last = performance.now();
  },
  resetSession() {
    this.session.elapsed = 0;
    this.session.last = performance.now();
  },
  tick() {
    const s = this.session;
    const now = performance.now();
    if (this.sessionRunning()) s.elapsed += now - s.last;
    s.last = now;
    if (this.sessionRunning() && sessionExpired(s.elapsed, this.sessionMinutes())) {
      this.go('break');
    }
  },
};

export function updateStars() {
  const n = db.progress.stars || 0;
  const chip = $('#stars-chip');
  if (chip) chip.querySelector('.stars-count').textContent = String(n);
}

export function bumpStars() {
  updateStars();
  const chip = $('#stars-chip');
  chip.classList.remove('bump');
  void chip.offsetWidth; // перезапуск анимации
  chip.classList.add('bump');
}

// ---- Пауза и диалоги ----
export function openPause() {
  if (!app.session.started && app.current === 'start') return;
  app.session.paused = true;
  audio.stop();
  const o = $('#pause');
  o.hidden = false;
  $('#btn-resume').focus();
}
export function closePause() {
  app.session.paused = false;
  app.session.last = performance.now();
  $('#pause').hidden = true;
}
export function closeOverlays() {
  if (!$('#pause').hidden) closePause();
  const c = $('#confirm');
  if (c && !c.hidden) c.hidden = true;
}

/** Подтверждение действия (сброс прогресса). Возвращает Promise<boolean>. */
export function confirmDialog(text, okLabel = 'Да', cancelLabel = 'Отмена') {
  return new Promise((resolve) => {
    const box = $('#confirm');
    $('#confirm-text').textContent = text;
    const ok = $('#confirm-ok');
    const no = $('#confirm-cancel');
    ok.textContent = okLabel;
    no.textContent = cancelLabel;
    const done = (v) => {
      box.hidden = true;
      ok.onclick = no.onclick = null;
      box.onkeydown = null;
      resolve(v);
    };
    ok.onclick = () => done(true);
    no.onclick = () => done(false);
    box.onkeydown = (e) => e.key === 'Escape' && done(false);
    box.hidden = false;
    no.focus();
  });
}

/**
 * Кнопка с удержанием (вход в режим для взрослых, раздел 7.3 ТЗ).
 * Отпускание раньше времени — без реакции и без сообщений об ошибке (ТК-09).
 */
export function attachHold(node, ms, onDone) {
  let timer = null;
  const start = () => {
    if (timer) return;
    node.style.setProperty('--hold-ms', `${ms}ms`);
    node.classList.add('holding');
    timer = setTimeout(() => {
      timer = null;
      node.classList.remove('holding');
      onDone();
    }, ms);
  };
  const stop = () => {
    clearTimeout(timer);
    timer = null;
    node.classList.remove('holding');
  };
  node.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    start();
  });
  ['pointerup', 'pointerleave', 'pointercancel', 'blur'].forEach((ev) => node.addEventListener(ev, stop));
  node.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
      e.preventDefault();
      start();
    }
  });
  node.addEventListener('keyup', (e) => (e.key === 'Enter' || e.key === ' ') && stop());
  node.addEventListener('contextmenu', (e) => e.preventDefault());
  node.addEventListener('click', (e) => e.preventDefault());
}

export function applySettings() {
  const root = document.documentElement;
  root.dataset.theme = db.settings.theme === 'dark' ? 'dark' : 'light';
  root.dataset.reduceMotion = db.settings.reduceMotion ? 'true' : 'false';
  audio.setVolume(db.settings.volume);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = db.settings.theme === 'dark' ? '#1D343D' : '#FFF9EA';
}

export function setSetting(key, value) {
  db.settings[key] = value;
  applySettings();
  save();
}

export { icon };
