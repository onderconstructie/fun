// De tuin is een gewone webpagina, geen app. Dit script ruimt het offline-script van een vorige versie op.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('vogels-')).map((k) => caches.delete(k))))
      .then(() => self.registration.unregister()),
  );
});
