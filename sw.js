// Offline cache: serve from cache, refresh in the background (stale-while-revalidate). The devī forms are cached as they are first seen.
const V = 'sricakra-v11';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'js/app.js', 'js/content.js', 'js/deva.js', 'js/meru3d.js', 'data/devis.json', 'assets/meru.bin',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
const CDN = 'https://cdn.jsdelivr.net/npm/three@0.170.0/';
const LIBS = ['build/three.module.min.js', 'examples/jsm/controls/OrbitControls.js', 'examples/jsm/environments/RoomEnvironment.js'].map((f) => CDN + f);
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(CORE).then(() => Promise.all(LIBS.map((u) => c.add(u).catch(() => {}))))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => {
    const net = fetch(e.request).then((res) => {
      if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(V).then((c) => c.put(e.request, copy)); }
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
