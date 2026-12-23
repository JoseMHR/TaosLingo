/* =====================================================================
   TaosLingo — service worker: instalable y sin conexión.
   Solo actúa cuando la web se sirve por http(s); con file:// no existe.

   Estrategia: RED PRIMERO. Con conexión siempre se sirve lo último (y se
   guarda una copia); sin conexión, o si la red tarda más de ESPERA ms y
   ya hay copia, se sirve la copia. Así nunca se queda contenido viejo.
   Al instalar se guardan TODOS los ficheros de datos publicados (los lee
   de datos/_publicados.js), para que funcione offline sin haberlos abierto.
   ===================================================================== */
const CACHE = 'taoslingo';
const ESPERA = 4000;
const NUCLEO = [
  './', './index.html', './manifest.webmanifest',
  './app/app.css', './app/app.js', './app/voz.js', './app/tonos.js', './app/fondo.js', './app/practicar.js', './app/extras.js', './app/nivel.js', './app/habla.js', './app/leccion.js',
  './app/icono.svg', './app/icono-192.png', './app/icono-512.png',
  './datos/base.js', './datos/catalogo.js', './datos/ruta.js', './datos/_publicados.js'
];

/* Rutas de datos publicadas: 'frases/saludos' → ./datos/frases/saludos.js */
const publicados = () => fetch('./datos/_publicados.js', { cache: 'no-store' })
  .then((r) => r.text())
  .then((txt) => [...txt.matchAll(/'([a-z0-9-]+\/[a-z0-9-]+)'/g)].map((m) => `./datos/${m[1]}.js`))
  .catch(() => []);

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    const datos = await publicados();
    /* uno a uno: si falta un fichero (p. ej. uno opcional), no se cae la instalación entera */
    await Promise.all([...NUCLEO, ...datos].map((u) => fetch(u, { cache: 'no-store' })
      .then((r) => (r.ok ? c.put(u, r) : null)).catch(() => null)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const alcance = self.registration.scope;
  if (req.method !== 'GET' || !req.url.startsWith(alcance)) return;
  const ruta = new URL(req.url);
  ruta.search = '';
  const navegacion = req.mode === 'navigate' && (ruta.href === alcance || ruta.href === new URL('index.html', alcance).href);
  const clave = navegacion ? new URL('index.html', alcance).href : req;
  const cache = caches.open(CACHE);
  let guardar;
  const red = fetch(req, { cache: 'no-cache' }).then((r) => {
    if (r.ok) {
      const copia = r.clone();
      guardar = cache.then((c) => c.put(clave, copia)).catch(() => {});
    }
    return r;
  }).catch(() => null);
  e.waitUntil(red.then(() => guardar));
  e.respondWith((async () => {
    const copia = await cache.then((c) => c.match(clave)).catch(() => null);
    if (!copia) return await red || Response.error();
    let limite;
    const tarde = new Promise((ok) => { limite = setTimeout(() => ok(copia), ESPERA); });
    try {
      return await Promise.race([red.then((r) => !r || r.status >= 500 ? copia : r), tarde]);
    } finally {
      clearTimeout(limite);
    }
  })());
});

/* ---------- Recordatorio de racha (opcional, Chrome/Edge con la app instalada) ----------
   La página guarda su estado en la caché 'taoslingo-estado' ({ ultimoDia, racha });
   el navegador despierta al service worker de vez en cuando (periodicsync) y, si hoy
   aún no has practicado y es por la tarde, muestra una notificación. */
self.addEventListener('periodicsync', (e) => {
  if (e.tag !== 'racha') return;
  e.waitUntil((async () => {
    const r = await (await caches.open('taoslingo-estado')).match('./estado');
    if (!r) return;
    const { ultimoDia, racha, activo } = await r.json();
    const hoy = Math.floor(Date.now() / 864e5);
    if (!activo || ultimoDia >= hoy || new Date().getHours() < 17) return;
    await self.registration.showNotification('TaosLingo', {
      body: racha > 0 ? `Tu racha de ${racha} día${racha === 1 ? '' : 's'} te espera: haz la lección de hoy.` : 'Unos minutos al día: tu lección te espera.',
      icon: './app/icono-192.png', badge: './app/icono-192.png', tag: 'racha'
    });
  })());
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then((ws) => (ws[0] ? ws[0].navigate('./index.html?s=leccion').then((w) => w.focus()) : self.clients.openWindow('./index.html?s=leccion'))));
});
