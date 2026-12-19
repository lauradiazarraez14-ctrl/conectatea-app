// La app de Alma no guarda nada: siempre pide la versión de internet.
// Existe solo para que la memoria de la app de familias no se meta en /alma/.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
