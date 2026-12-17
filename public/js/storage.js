// Локальное хранилище с безопасным запасным вариантом (ФТ-14, раздел 8.4 ТЗ).
// Если localStorage недоступен — игра работает без сохранения, а в режиме для взрослых
// показывается соответствующее сообщение.
import { emptyProgress } from './game.js';

const KEY = 'sahatyla:v1';

const defaults = () => ({
  v: 1,
  clientId: null,
  settings: { volume: 0.8, sessionMinutes: 10, reduceMotion: false, theme: 'light', sync: false },
  progress: emptyProgress(),
});

let persistent = false;
try {
  const probe = '__sahatyla_probe__';
  window.localStorage.setItem(probe, '1');
  window.localStorage.removeItem(probe);
  persistent = true;
} catch {
  persistent = false;
}

export const storageAvailable = () => persistent;

function newClientId() {
  if (globalThis.crypto?.randomUUID) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

function load() {
  const base = defaults();
  if (!persistent) return base;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!raw || typeof raw !== 'object') return base;
    return {
      v: 1,
      clientId: typeof raw.clientId === 'string' ? raw.clientId : null,
      settings: { ...base.settings, ...(raw.settings || {}) },
      progress: {
        stars: Number(raw.progress?.stars) || 0,
        correct: { ...(raw.progress?.correct || {}) },
        heard: { ...(raw.progress?.heard || {}) },
      },
    };
  } catch {
    return base;
  }
}

/** Единый объект состояния: db.settings, db.progress. */
export const db = load();

let saveTimer = 0;
const listeners = new Set();
export const onSave = (fn) => listeners.add(fn);

export function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 120);
}

export function flush() {
  clearTimeout(saveTimer);
  if (persistent) {
    try {
      localStorage.setItem(KEY, JSON.stringify(db));
    } catch (e) {
      persistent = false; // переполнено или запрещено — продолжаем без сохранения
      console.error('[storage] сохранение невозможно:', e.message);
    }
  }
  listeners.forEach((fn) => fn(db));
}

export function ensureClientId() {
  if (!db.clientId) {
    db.clientId = newClientId();
    save();
  }
  return db.clientId;
}

export function resetProgress() {
  db.progress = emptyProgress();
  flush();
}

addEventListener('pagehide', () => flush());
