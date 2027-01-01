/* Réseau d'abord pour recevoir les mises à jour ; copie locale hors ligne ou si le réseau tarde (sous-sol, stade).
   Les gros fichiers 3D viennent de la copie locale : changer VERSION à chaque mise à jour. */
const VERSION = '4.0', CACHE = 'planner-force-' + VERSION;
const FICHIERS = ['./', 'index.html', 'style.css', 'exercices.js', 'exercices-plus.js', 'donnees.js', 'config.js', 'enligne.js', 'app.js', 'corps.js', 'mouvement.js', 'gestes.js', 'corps.bin', 'muscles.bin', 'avantbras.bin', 'muscles.js', 'tendons.js', 'programmes.js', 'graphes.js', 'three.module.min.js', 'three.core.min.js', 'manifest.webmanifest', 'qr.svg', 'icone-180.png', 'icone-192.png', 'icone-512.png'];
const LOURDS = /((corps|muscles|avantbras)\.bin|three\.\w+\.min\.js)$/;
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: 'reload' }))))); });
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('planner-force-') && k !== CACHE) await caches.delete(k); await clients.claim(); })()));
self.addEventListener('fetch', e => {
  const u = e.request.url.split(/[?#]/)[0]; if (e.request.method !== 'GET' || !u.startsWith(self.registration.scope)) return;
  const local = () => caches.open(CACHE).then(c => c.match(u)), reseau = () => fetch(u, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(k => k.put(u, c)); } return r; });
  if (LOURDS.test(u)) return e.respondWith(local().then(r => r || reseau()));
  const net = reseau(), lent = new Promise(ok => setTimeout(ok, 2500)).then(local).then(r => r || net);
  e.respondWith(Promise.race([net.catch(async x => { const r = await local(); if (r) return r; throw x; }), lent]));
});
