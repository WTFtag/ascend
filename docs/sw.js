// Ascend service worker: app files network-first (updates show up right away),
// heavy assets (scan model, wasm, libraries) cache-first so the scan works offline.
const VERSION = 'ascend-2026-12-16-1';
const CORE = ['./', 'index.html', 'app.js', 'app.css', 'extras.js', 'analysis.js', 'scanner.js', 'manifest.webmanifest',
  'vendor/preact.mjs', 'vendor/htm.mjs', 'icons/icon-180.png', 'icons/icon-192.png'];
const HEAVY = /\/(mp|models|vendor|icons)\//;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!sameOrigin && !isFont) return;
  if ((sameOrigin && HEAVY.test(url.pathname)) || isFont) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
      return res;
    })));
    return;
  }
  e.respondWith(fetch(req).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req).then((hit) => hit || caches.match('index.html'))));
});
