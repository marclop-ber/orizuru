/* Orizuru · service worker
   - Guarda la app para que abra rápido y también sin conexión
     (puedes leer y editar tus historias; para escribir con la IA sí necesitas internet).
   Tus historias NO pasan por aquí: se guardan en tu navegador y van directo a tu Supabase. */
const VERSION = 'orizuru-v1';
const SHELL = ['./', './index.html', './config.js', './manifest.webmanifest', './logo.svg', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // IA, Supabase, fuentes: siempre por la red
  // Primero la red (para ver siempre la versión nueva); si no hay conexión, la copia guardada
  e.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then(res => { if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); } return res; })
      .catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
  );
});
