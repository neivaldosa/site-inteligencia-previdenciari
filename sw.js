self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Apenas repassa a requisição para a rede (evita cache antigo no mobile)
  event.respondWith(fetch(event.request));
});
