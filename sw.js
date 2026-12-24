// Service worker: guarda la "cáscara" de la app para que abra sin internet.
// Los videos NO pasan por aquí: viven en el almacenamiento del dispositivo.
const CACHE = 'automix-v23';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];
const EXTRA = ['vendor/lame.min.js', 'vendor/ort.webgpu.bundle.min.mjs', 'vendor/mediabunny.min.mjs'];   // opcionales: si no están, la app los baja de internet
// El modelo de IA y el motor (ort-wasm-part*.wasm) los guarda la propia app en su caché 'amx-ia' la primera vez que se usan.

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL).then(() => Promise.all(EXTRA.map(u => c.add(u).catch(() => {}))))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin || req.headers.has('range') || req.url.includes('ort-wasm-part')) return;
  // Red primero (para recibir actualizaciones), y si no hay internet, la copia guardada.
  e.respondWith(
    // La página y el service worker se piden sin caché del navegador (GitHub Pages la guarda 10 min),
    // así una versión nueva aparece al primer abrir. Si no cambió, el servidor contesta "sin cambios" y no gasta datos.
    fetch(req, req.mode === 'navigate' || /\/(index\.html|sw\.js)?$/.test(new URL(req.url).pathname) ? {cache: 'no-cache'} : undefined).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, {ignoreSearch: true}).then(r => r || caches.match('index.html')))
  );
});
