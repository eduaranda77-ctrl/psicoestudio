// Guarda la app para usarla sin conexión. Sube la versión al cambiar el contenido.
const CACHE = "psicoestudio-v55";
const FILES = ["./", "./index.html", "./app.js", "./data/psicobiologia.js", "./data/psicobiologia-resumenes.js", "./data/psicobiologia-test.js", "./data/motivacion.js", "./data/motivacion-resumenes.js", "./data/motivacion-test.js", "./data/investigacion.js", "./data/investigacion-resumenes.js", "./data/investigacion-test.js", "./data/datos.js", "./data/datos-resumenes.js", "./data/datos-test.js", "./data/datos-ejercicios.js", "./data/psicobiologia-porque.js", "./data/motivacion-porque.js", "./data/investigacion-porque.js", "./data/datos-porque.js", "./icons/maskable-512.png", "./manifest.json", "./icons/icon.svg", "./icons/icon-192.png", "./icons/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
