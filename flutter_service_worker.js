// Il vecchio sito Flutter registrava un service worker con questo nome, che
// continuerebbe a servire la versione in cache ai visitatori di ritorno.
// Questa versione si sostituisce a quella vecchia, svuota le cache, si
// disinstalla e ricarica le pagine aperte sul nuovo sito.
// Si può cancellare tra qualche mese.
self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) { return Promise.all(keys.map(function (k) { return caches.delete(k); })); })
      .then(function () { return self.registration.unregister(); })
      .then(function () { return self.clients.matchAll({ type: 'window' }); })
      .then(function (clients) { clients.forEach(function (c) { c.navigate(c.url); }); })
  );
});
