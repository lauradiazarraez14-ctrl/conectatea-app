// La app de Alma no guarda nada: siempre pide la versión de internet.
// Existe solo para que la memoria de la app de familias no se meta en /alma/.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

// La página siempre se pide nueva a internet (si no hay, la normal), para que los cambios lleguen al momento.
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).catch(() => fetch(e.request)));
});
