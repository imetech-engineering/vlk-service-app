// Service worker: app offline beschikbaar (op locatie vaak geen bereik). Versie ophogen bij elke release.
const CACHE = 'vlk-service-v0.4.5';
const FILES = ['./', 'index.html', 'css/app.css', 'js/app.js', 'js/vlk.js', 'js/endstop.js', 'js/chart.js',
  'js/smp.js', 'js/icons.js', 'js/eindtest.js', 'js/gateway.js', 'js/help.js', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))); self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});
// eerst netwerk (nieuwste versie), anders cache
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  // 'no-cache': altijd bij de server navragen of het bestand nieuwer is. Zonder dit gaf de browser
  // tot 10 minuten na een release nog de oude js uit zijn eigen cache (GitHub Pages: max-age 600).
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then((r) => {
    const copy = r.clone();
    caches.open(CACHE).then((c) => c.put(e.request, copy));
    return r;
  }).catch(() => caches.match(e.request)));
});
