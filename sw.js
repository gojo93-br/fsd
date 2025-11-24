const CACHE_NAME = 'diario-roxo-v2'; // Mudei a versão para limpar o cache antigo
const urlsToCache = [
  '/',             // Página principal
  '/index.html',   // Arquivo HTML
  '/manifest.json' // Arquivo do aplicativo
];

self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) {
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request)
      .then(function(response) {
        // Se o arquivo está no cache, retorna ele
        if (response) {
          return response;
        }
        // Se não, busca na internet
        return fetch(event.request);
      }
    )
  );
});
