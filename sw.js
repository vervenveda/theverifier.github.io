/* The Verifier · offline application shell · v1.2.0
   Caches same-origin application code and stable directory data.
   Generated news JSON is deliberately network-first and is NOT cache-first here;
   user editions/history live in IndexedDB through the Local Browser Cloud. */
const CACHE_NAME = "the-verifier-shell-v6";
const NEWSROOM_DIRECTORY = "./data/verifier-newsroom-directory.json";
const SHELL = [
  "./",
  "./index.html",
  "./offline.html",
  "./assets/verifier-safety.js",
  "./assets/verifier-typography.css",
  "./assets/verifier-home-extension.js",
  "./assets/verifier-local-cloud.js",
  "./assets/verifier-news-data.js",
  "./data/sources.json",
  NEWSROOM_DIRECTORY,
  "./data/verifier-editorial-columns.json",
  "./assets/verifier-home.js?v=ver-fa01d",
  "./assets/verifier-home.css?v=ver-fa01d"
];

async function newsroomOfflineShell() {
  try {
    const response = await fetch(NEWSROOM_DIRECTORY, {cache:"no-store"});
    if (!response.ok) throw new Error("Newsroom directory unavailable");
    const directory = await response.json();
    return (Array.isArray(directory.entries) ? directory.entries : [])
      .filter(entry => entry?.offlineEligible === true && entry?.file)
      .map(entry => "./apps/" + entry.file);
  } catch {
    return [];
  }
}

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    try {
      const cache = await caches.open(CACHE_NAME);
      const newsroom = await newsroomOfflineShell();
      await cache.addAll([...SHELL, ...newsroom]);
    } catch {}
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key => key.startsWith("the-verifier-shell-") && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Generated current-news data must not become stale because of a cache-first shell.
  // If the network is unavailable, the apps fall back to IndexedDB editions/history.
  if (url.pathname.includes("/data/generated/")) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.ok && response.type === "basic") {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(async () => {
          const hit = await caches.match(request);
          if (hit) return hit;
          return (await caches.match("./offline.html")) ||
            new Response("This page is not available offline.", {status:503, headers:{"Content-Type":"text/plain; charset=utf-8"}});
        })
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(hit => hit || fetch(request).then(response => {
      if (response.ok && response.type === "basic") {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy)).catch(() => {});
      }
      return response;
    }))
  );
});
