const CACHE_NAME = 'ai-dm-cache-v1';
const urlsToCache = [
  './',
  './index.html',
  './styles/main.css',
  './js/storage.js',
  './js/i18n.js',
  './js/character.js',
  './js/dice.js',
  './js/ai.js',
  './js/app.js',
  './manifest.json',
  'https://cdn.jsdelivr.net/npm/marked/marked.min.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  // We only want to cache our static assets, not the API calls to Gemini
  if (event.request.url.includes('generativelanguage.googleapis.com')) {
      return; // Let the browser handle the API request normally
  }

  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});
