import http from 'node:http';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
};
const COMPRESSIBLE = new Set(['.html', '.css', '.js', '.mjs', '.json', '.svg', '.webmanifest', '.txt']);

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'SAMEORIGIN',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy':
    "default-src 'self'; img-src 'self' data: blob:; media-src 'self' blob: data:; " +
    "style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self'; " +
    "worker-src 'self'; font-src 'self' data:; base-uri 'self'; form-action 'self'; frame-ancestors 'self'",
};

const CLIENT_ID_RE = /^[a-f0-9-]{16,64}$/i;
const MAX_BODY = 16 * 1024;
const MAX_CLIENTS = 10000;

// ---------- Хранилище прогресса (JSON-файл, атомарная запись) ----------
class ProgressStore {
  constructor(file) {
    this.file = file;
    this.data = {};
    this.queue = Promise.resolve();
    try {
      this.data = JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch {
      this.data = {};
    }
  }
  get(id) {
    return this.data[id] || null;
  }
  count() {
    return Object.keys(this.data).length;
  }
  set(id, value) {
    if (!(id in this.data) && this.count() >= MAX_CLIENTS) {
      const err = new Error('storage full');
      err.status = 507;
      throw err;
    }
    this.data[id] = value;
    return this.#flush();
  }
  delete(id) {
    delete this.data[id];
    return this.#flush();
  }
  #flush() {
    this.queue = this.queue.then(async () => {
      await fsp.mkdir(path.dirname(this.file), { recursive: true });
      const tmp = `${this.file}.${process.pid}.tmp`;
      await fsp.writeFile(tmp, JSON.stringify(this.data));
      await fsp.rename(tmp, this.file);
    }).catch((e) => console.error('[store] ошибка записи:', e.message));
    return this.queue;
  }
}

// ---------- Словник (перечитывается при изменении файла) ----------
class Vocabulary {
  constructor(file) {
    this.file = file;
    this.mtime = 0;
    this.value = { themes: [], words: [], params: {}, ui: {}, meta: {} };
  }
  async get() {
    try {
      const st = await fsp.stat(this.file);
      if (st.mtimeMs !== this.mtime) {
        this.value = JSON.parse(await fsp.readFile(this.file, 'utf8'));
        this.mtime = st.mtimeMs;
      }
    } catch (e) {
      console.error('[vocabulary] не удалось прочитать словник:', e.message);
    }
    return this.value;
  }
}

// ---------- Вспомогательные функции ----------
function sendJson(res, status, body, extra = {}) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(payload),
    'Cache-Control': 'no-store',
    ...SECURITY_HEADERS,
    ...extra,
  });
  res.end(payload);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY) {
        const err = new Error('payload too large');
        err.status = 413;
        reject(err);
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'));
      } catch {
        const err = new Error('invalid json');
        err.status = 400;
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function cacheControlFor(rel, ext) {
  if (rel === 'sw.js' || ext === '.html' || ext === '.webmanifest') return 'no-cache';
  if (rel.startsWith('data/')) return 'no-cache';
  if (rel.startsWith('assets/')) return 'public, max-age=604800'; // изображения, звук, шрифты
  return 'public, max-age=300, must-revalidate'; // css/js
}

/** Приводит присланный прогресс к безопасному виду. Неизвестные слова отбрасываются. */
export function sanitizeProgress(input, knownIds) {
  const out = { stars: 0, correct: {}, heard: {}, updatedAt: Date.now() };
  if (!input || typeof input !== 'object') return out;
  const stars = Number(input.stars);
  out.stars = Number.isFinite(stars) ? Math.min(Math.max(Math.trunc(stars), 0), 100000) : 0;
  for (const [id, n] of Object.entries(input.correct || {})) {
    if (!knownIds.has(id)) continue;
    const v = Math.trunc(Number(n));
    if (Number.isFinite(v) && v > 0) out.correct[id] = Math.min(v, 9999);
  }
  for (const [id, v] of Object.entries(input.heard || {})) {
    if (knownIds.has(id) && v) out.heard[id] = true;
  }
  return out;
}

// ---------- Создание сервера ----------
export function createServer({
  publicDir = path.join(ROOT, 'public'),
  dataFile = path.join(ROOT, 'public', 'data', 'words.json'),
  storeFile = path.join(ROOT, 'server', 'storage', 'progress.json'),
} = {}) {
  const vocab = new Vocabulary(dataFile);
  const store = new ProgressStore(storeFile);
  const rate = new Map(); // ip -> {count, reset}

  function rateLimited(req) {
    const ip = req.socket.remoteAddress || 'x';
    const now = Date.now();
    let r = rate.get(ip);
    if (!r || r.reset < now) {
      r = { count: 0, reset: now + 60_000 };
      rate.set(ip, r);
    }
    r.count += 1;
    if (rate.size > 5000) for (const [k, v] of rate) if (v.reset < now) rate.delete(k);
    return r.count > 120;
  }

  async function handleApi(req, res, url) {
    const parts = url.pathname.split('/').filter(Boolean).slice(1); // без "api"
    const method = req.method;
    const v = await vocab.get();

    if (parts[0] === 'health' && parts.length === 1) {
      if (method !== 'GET') return sendJson(res, 405, { error: 'method not allowed' }, { Allow: 'GET' });
      return sendJson(res, 200, {
        status: 'ok',
        version: v.meta?.version || null,
        themes: v.themes?.length || 0,
        words: v.words?.length || 0,
        time: new Date().toISOString(),
      });
    }

    if (parts[0] === 'themes' && parts.length === 1) {
      if (method !== 'GET') return sendJson(res, 405, { error: 'method not allowed' }, { Allow: 'GET' });
      const themes = (v.themes || []).map((t) => ({
        ...t,
        wordCount: (v.words || []).filter((w) => w.theme === t.id).length,
      }));
      return sendJson(res, 200, { themes });
    }

    if (parts[0] === 'words') {
      if (method !== 'GET') return sendJson(res, 405, { error: 'method not allowed' }, { Allow: 'GET' });
      if (parts.length === 1) {
        const theme = url.searchParams.get('theme');
        const words = (v.words || []).filter((w) => !theme || w.theme === theme);
        if (theme && !(v.themes || []).some((t) => t.id === theme)) {
          return sendJson(res, 404, { error: 'theme not found' });
        }
        return sendJson(res, 200, { words });
      }
      if (parts.length === 2) {
        const word = (v.words || []).find((w) => w.id === decodeURIComponent(parts[1]));
        return word ? sendJson(res, 200, { word }) : sendJson(res, 404, { error: 'word not found' });
      }
    }

    if (parts[0] === 'progress' && parts.length === 2) {
      if (rateLimited(req)) return sendJson(res, 429, { error: 'too many requests' }, { 'Retry-After': '60' });
      const id = parts[1];
      if (!CLIENT_ID_RE.test(id)) return sendJson(res, 400, { error: 'invalid client id' });
      if (method === 'GET') {
        const p = store.get(id);
        return p ? sendJson(res, 200, { progress: p }) : sendJson(res, 404, { error: 'no progress' });
      }
      if (method === 'PUT') {
        const body = await readBody(req);
        const known = new Set((v.words || []).map((w) => w.id));
        const clean = sanitizeProgress(body.progress ?? body, known);
        await store.set(id, clean);
        return sendJson(res, 200, { progress: clean });
      }
      if (method === 'DELETE') {
        await store.delete(id);
        res.writeHead(204, { 'Cache-Control': 'no-store', ...SECURITY_HEADERS });
        return res.end();
      }
      return sendJson(res, 405, { error: 'method not allowed' }, { Allow: 'GET, PUT, DELETE' });
    }

    return sendJson(res, 404, { error: 'not found' });
  }

  async function handleStatic(req, res, url) {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { Allow: 'GET, HEAD', ...SECURITY_HEADERS });
      return res.end();
    }
    let rel;
    try {
      rel = decodeURIComponent(url.pathname);
    } catch {
      res.writeHead(400, SECURITY_HEADERS);
      return res.end('Bad request');
    }
    if (rel.includes('\0')) {
      res.writeHead(400, SECURITY_HEADERS);
      return res.end('Bad request');
    }
    if (rel.endsWith('/')) rel += 'index.html';
    const abs = path.resolve(publicDir, '.' + path.sep + rel);
    if (abs !== publicDir && !abs.startsWith(publicDir + path.sep)) {
      res.writeHead(403, SECURITY_HEADERS);
      return res.end('Forbidden');
    }

    let st;
    try {
      st = await fsp.stat(abs);
      if (st.isDirectory()) {
        res.writeHead(301, { Location: url.pathname.replace(/\/?$/, '/'), ...SECURITY_HEADERS });
        return res.end();
      }
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', ...SECURITY_HEADERS });
      return res.end('Не найдено');
    }

    const ext = path.extname(abs).toLowerCase();
    const relPosix = path.relative(publicDir, abs).split(path.sep).join('/');
    const etag = `W/"${st.size.toString(16)}-${Math.trunc(st.mtimeMs).toString(16)}"`;
    const headers = {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': cacheControlFor(relPosix, ext),
      ETag: etag,
      'Last-Modified': st.mtime.toUTCString(),
      'Accept-Ranges': 'bytes',
      Vary: 'Accept-Encoding',
      ...SECURITY_HEADERS,
    };

    if (req.headers['if-none-match'] === etag) {
      res.writeHead(304, headers);
      return res.end();
    }

    // Range (нужен Safari/iOS для воспроизведения аудио)
    const range = req.headers.range;
    if (range) {
      const m = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (!m || (m[1] === '' && m[2] === '')) {
        res.writeHead(416, { 'Content-Range': `bytes */${st.size}`, ...SECURITY_HEADERS });
        return res.end();
      }
      let start, end;
      if (m[1] === '') {
        start = Math.max(st.size - Number(m[2]), 0);
        end = st.size - 1;
      } else {
        start = Number(m[1]);
        end = m[2] === '' ? st.size - 1 : Math.min(Number(m[2]), st.size - 1);
      }
      if (start > end || start >= st.size) {
        res.writeHead(416, { 'Content-Range': `bytes */${st.size}`, ...SECURITY_HEADERS });
        return res.end();
      }
      res.writeHead(206, {
        ...headers,
        'Content-Range': `bytes ${start}-${end}/${st.size}`,
        'Content-Length': end - start + 1,
      });
      if (req.method === 'HEAD') return res.end();
      return fs.createReadStream(abs, { start, end }).pipe(res);
    }

    const acceptsGzip = /\bgzip\b/.test(req.headers['accept-encoding'] || '');
    if (acceptsGzip && COMPRESSIBLE.has(ext) && st.size > 512) {
      res.writeHead(200, { ...headers, 'Content-Encoding': 'gzip' });
      if (req.method === 'HEAD') return res.end();
      return fs.createReadStream(abs).pipe(zlib.createGzip()).pipe(res);
    }

    res.writeHead(200, { ...headers, 'Content-Length': st.size });
    if (req.method === 'HEAD') return res.end();
    return fs.createReadStream(abs).pipe(res);
  }

  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      if (url.pathname === '/api' || url.pathname.startsWith('/api/')) return await handleApi(req, res, url);
      return await handleStatic(req, res, url);
    } catch (e) {
      const status = e.status || 500;
      if (status === 500) console.error('[server]', e);
      if (!res.headersSent) sendJson(res, status, { error: status === 500 ? 'internal error' : e.message });
      else res.end();
    }
  });
  server.requestTimeout = 15_000;
  server.store = store;
  return server;
}

// ---------- Запуск из командной строки ----------
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT) || 3000;
  const host = process.env.HOST || '0.0.0.0';
  const server = createServer();
  server.listen(port, host, () => {
    console.log('Саха тыла — сервер запущен');
    console.log(`  Игра:    http://localhost:${port}/`);
    console.log(`  API:     http://localhost:${port}/api/health`);
    console.log('  Остановить: Ctrl+C');
  });
  const stop = () => server.close(() => process.exit(0));
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
}
