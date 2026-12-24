// Facil'eat hors connexion : le réseau d'abord, la copie gardée sur l'appareil sinon
const C = 'facileat-1', FONTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'manifest.webmanifest', 'icone-192.png']))) });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(K => Promise.all(K.filter(k => k.startsWith('facileat-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
const keep = (r, k) => { if (r.ok || r.type === 'opaque') { const x = r.clone(); caches.open(C).then(c => c.put(k, x)) } return r };
self.addEventListener('fetch', e => { const q = e.request, u = new URL(q.url); if (q.method !== 'GET') return;
  if (q.mode === 'navigate') return e.respondWith(fetch(q).then(r => keep(r, './')).catch(() => caches.match('./')));
  if (FONTS.includes(u.hostname)) return e.respondWith(caches.match(q).then(r => r || fetch(q).then(r => keep(r, q))));
  if (u.origin === location.origin) e.respondWith(fetch(q).then(r => keep(r, q)).catch(() => caches.match(q)));
});
