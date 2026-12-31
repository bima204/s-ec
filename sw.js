const CACHE_NAME = 'rekap-2026-offline-v1';

const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './game.js',
  './captions.js',
  './bunga.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './audio/2025.mp3',
  './audio/2026.mp3',
  './audio/bimbang.mp3',
  './video/rekap-2026-lite.mp4',
  'https://unpkg.com/three@0.160.0/build/three.min.js',
  ...Array.from({ length: 32 }, (_, i) => `./galeri/foto${i + 1}.jpg`)
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(CORE_ASSETS.map((url) => cache.add(url)))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.hostname.includes('peerjs')) return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((res) => {
        if (res && res.status === 200 && (url.origin === location.origin || url.hostname === 'unpkg.com')) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
        }
        return res;
      }).catch(() => cached);
    })
  );
});
