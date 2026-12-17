// Сервис-воркер: офлайн-режим после первой загрузки (ФТ-15).
// Стратегия: «сначала сеть, при отсутствии сети — кэш» для страницы и данных;
// «сначала кэш, затем обновление» для изображений и звука. Запросы /api/ не кэшируются.
const VERSION = 'sahatyla-v2';
const CORE = [
  './', 'index.html', 'favicon.svg', 'css/styles.css', 'data/words.json',
  'js/app.js', 'js/core.js', 'js/screens.js', 'js/games.js', 'js/game.js',
  'js/audio.js', 'js/art.js', 'js/illustrations.js', 'js/storage.js', 'js/sync.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Ответ 206 из полного файла в кэше (Safari запрашивает аудио диапазонами)
async function rangeFromCache(request, cached) {
  const buf = await cached.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(request.headers.get('range') || '');
  const start = m && m[1] ? Number(m[1]) : 0;
  const end = m && m[2] ? Math.min(Number(m[2]), buf.byteLength - 1) : buf.byteLength - 1;
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': cached.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': `bytes ${start}-${end}/${buf.byteLength}`,
      'Content-Length': String(end - start + 1),
    },
  });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || url.pathname.startsWith('/api/')) return;

  const isMedia = url.pathname.includes('/assets/');
  if (isMedia) {
    event.respondWith((async () => {
      const cache = await caches.open(VERSION);
      const key = new Request(req.url);
      const cached = await cache.match(key);
      if (cached) return req.headers.has('range') ? rangeFromCache(req, cached) : cached;
      try {
        // всегда запрашиваем файл целиком, чтобы положить в кэш
        const full = await fetch(key);
        if (full.ok) cache.put(key, full.clone());
        if (req.headers.has('range') && full.ok) return rangeFromCache(req, full.clone());
        return full;
      } catch {
        return Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    try {
      const fresh = await fetch(req);
      if (fresh.ok) cache.put(req, fresh.clone());
      return fresh;
    } catch {
      return (await cache.match(req, { ignoreSearch: true })) || (await cache.match('index.html')) || Response.error();
    }
  })());
});
