// Тесты серверной части. Запуск: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createServer, sanitizeProgress } from '../server/server.js';

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sahatyla-'));
const server = createServer({ storeFile: path.join(tmp, 'progress.json') });
let base;
test.before(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}`;
});
test.after(() => {
  server.close();
  fs.rmSync(tmp, { recursive: true, force: true });
});

const ID = 'a1b2c3d4-e5f6-4a7b-8c9d-0123456789ab';

test('GET / отдаёт игру с заголовками безопасности', async () => {
  const r = await fetch(`${base}/`);
  assert.equal(r.status, 200);
  assert.match(r.headers.get('content-type'), /text\/html/);
  assert.ok(r.headers.get('content-security-policy'));
  assert.equal(r.headers.get('x-content-type-options'), 'nosniff');
  assert.match(await r.text(), /Саха тыла/);
});

test('кэширование: ETag → 304; для assets — max-age', async () => {
  const r1 = await fetch(`${base}/css/styles.css`);
  const etag = r1.headers.get('etag');
  assert.ok(etag);
  const r2 = await fetch(`${base}/css/styles.css`, { headers: { 'If-None-Match': etag } });
  assert.equal(r2.status, 304);
  const r3 = await fetch(`${base}/index.html`);
  assert.equal(r3.headers.get('cache-control'), 'no-cache');
});

test('защита от выхода за пределы public (path traversal)', async () => {
  for (const p of ['/../package.json', '/%2e%2e/package.json', '/..%2fserver/server.js']) {
    const r = await fetch(`${base}${p}`);
    assert.ok([400, 403, 404].includes(r.status), `${p} → ${r.status}`);
    assert.doesNotMatch(await r.text(), /sahatyla-game|createServer/);
  }
});

test('несуществующий файл → 404', async () => {
  assert.equal((await fetch(`${base}/nope.html`)).status, 404);
});

test('Range-запрос возвращает 206', async () => {
  const r = await fetch(`${base}/data/words.json`, { headers: { Range: 'bytes=0-9' } });
  assert.equal(r.status, 206);
  assert.equal((await r.arrayBuffer()).byteLength, 10);
});

test('/api/health, /api/themes, /api/words', async () => {
  const h = await (await fetch(`${base}/api/health`)).json();
  assert.equal(h.status, 'ok');
  assert.ok(h.words >= 50);
  const t = await (await fetch(`${base}/api/themes`)).json();
  assert.equal(t.themes.length, 6);
  assert.ok(t.themes.every((x) => x.wordCount > 0));
  const w = await (await fetch(`${base}/api/words?theme=animals`)).json();
  assert.ok(w.words.length >= 8 && w.words.every((x) => x.theme === 'animals'));
  assert.equal((await fetch(`${base}/api/words?theme=zzz`)).status, 404);
  const one = await (await fetch(`${base}/api/words/animals_at`)).json();
  assert.equal(one.word.sah, 'ат');
  assert.equal((await fetch(`${base}/api/words/unknown`)).status, 404);
});

test('прогресс: PUT → GET → DELETE', async () => {
  assert.equal((await fetch(`${base}/api/progress/${ID}`)).status, 404);
  const put = await fetch(`${base}/api/progress/${ID}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ progress: { stars: 7, correct: { animals_at: 2, hacker: 99 }, heard: { animals_at: true } } }),
  });
  assert.equal(put.status, 200);
  const got = (await (await fetch(`${base}/api/progress/${ID}`)).json()).progress;
  assert.equal(got.stars, 7);
  assert.deepEqual(got.correct, { animals_at: 2 }); // неизвестное слово отброшено
  assert.equal((await fetch(`${base}/api/progress/${ID}`, { method: 'DELETE' })).status, 204);
  assert.equal((await fetch(`${base}/api/progress/${ID}`)).status, 404);
});

test('прогресс: неверный id, неверный JSON, слишком большое тело, неверный метод', async () => {
  assert.equal((await fetch(`${base}/api/progress/bad`)).status, 400);
  const bad = await fetch(`${base}/api/progress/${ID}`, { method: 'PUT', body: '{oops' });
  assert.equal(bad.status, 400);
  const big = await fetch(`${base}/api/progress/${ID}`, { method: 'PUT', body: JSON.stringify({ x: 'a'.repeat(40000) }) }).catch(() => ({ status: 413 }));
  assert.equal(big.status, 413);
  assert.equal((await fetch(`${base}/api/health`, { method: 'POST' })).status, 405);
  assert.equal((await fetch(`${base}/api/unknown`)).status, 404);
});

test('sanitizeProgress ограничивает значения', () => {
  const out = sanitizeProgress({ stars: -5, correct: { a: 1e9, b: -1, c: 'x' }, heard: { a: 1, z: 1 } }, new Set(['a', 'b', 'c']));
  assert.equal(out.stars, 0);
  assert.deepEqual(out.correct, { a: 9999 });
  assert.deepEqual(out.heard, { a: true });
});
