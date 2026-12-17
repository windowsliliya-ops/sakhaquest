// Необязательная синхронизация прогресса с сервером (по умолчанию ВЫКЛЮЧЕНА).
// Передаётся только анонимный идентификатор устройства и прогресс (id слов, счётчики, звёзды).
// Игра полностью работает и без сервера (ТЗ, разд. 6, 11.5): при недоступности сервера
// синхронизация молча отключается.
import { db, ensureClientId, onSave, save } from './storage.js';
import { mergeProgress } from './game.js';

let pushTimer = 0;
export const syncState = { status: 'off' }; // off | checking | ok | unavailable | error

async function api(path, options = {}) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 4000);
  try {
    return await fetch(path, { ...options, signal: ctrl.signal, headers: { 'Content-Type': 'application/json' } });
  } finally {
    clearTimeout(t);
  }
}

export async function serverAvailable() {
  try {
    const r = await api('api/health');
    if (!r.ok) return false;
    const j = await r.json();
    return j.status === 'ok';
  } catch {
    return false;
  }
}

async function pull() {
  const id = ensureClientId();
  const r = await api(`api/progress/${id}`);
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return (await r.json()).progress;
}

async function push() {
  const id = ensureClientId();
  const r = await api(`api/progress/${id}`, { method: 'PUT', body: JSON.stringify({ progress: db.progress }) });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
}

/** Включает синхронизацию: объединяет локальный и серверный прогресс, затем отправляет результат. */
export async function enableSync() {
  syncState.status = 'checking';
  if (!(await serverAvailable())) {
    syncState.status = 'unavailable';
    db.settings.sync = false;
    save();
    return false;
  }
  try {
    const remote = await pull();
    if (remote) db.progress = mergeProgress(db.progress, remote);
    db.settings.sync = true;
    await push();
    syncState.status = 'ok';
    save();
    return true;
  } catch (e) {
    console.error('[sync]', e.message);
    syncState.status = 'error';
    return false;
  }
}

export async function disableSync({ deleteRemote = false } = {}) {
  db.settings.sync = false;
  syncState.status = 'off';
  save();
  if (deleteRemote && db.clientId) {
    try {
      await api(`api/progress/${db.clientId}`, { method: 'DELETE' });
    } catch {
      /* сервер недоступен — ничего страшного */
    }
  }
}

/** Вызывается при запуске: тихо подтягивает прогресс, если синхронизация была включена. */
export async function initSync() {
  if (!db.settings.sync) return;
  if (!(await serverAvailable())) {
    syncState.status = 'unavailable';
    return;
  }
  try {
    const remote = await pull();
    if (remote) db.progress = mergeProgress(db.progress, remote);
    syncState.status = 'ok';
    save();
  } catch {
    syncState.status = 'error';
  }
}

/** Подписка на сохранения: вызывается один раз при запуске. */
export function watchSaves() {
  onSave(() => {
    if (!db.settings.sync || syncState.status === 'unavailable') return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => push().catch(() => (syncState.status = 'error')), 1500);
  });
}
