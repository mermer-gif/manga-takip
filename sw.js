self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('manga-app').then(cache =>
      cache.addAll(['index.html'])
    )
  );
});