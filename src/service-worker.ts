/// <reference lib="webworker" />

const CACHE_NAME = "bmakam-welfare-v2";
const CORE_FILES = ["/", "/manifest.webmanifest", "/favicon.svg"];
const worker = self as unknown as ServiceWorkerGlobalScope;

worker.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await cache.addAll(CORE_FILES);
      const shellResponse = await fetch("/");
      if (!shellResponse.ok) throw new Error(`Failed to precache app shell: ${shellResponse.status}`);
      const shellHtml = await shellResponse.clone().text();
      const appAssets = [...shellHtml.matchAll(/(?:src|href)="([^"]*\/assets\/[^"]+)"/g)]
        .map((match) => match[1]);
      await cache.addAll(appAssets);
      await cache.put("/", shellResponse);
      await worker.skipWaiting();
    })(),
  );
});

worker.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames
          .filter((name) => name.startsWith("bmakam-welfare-") && name !== CACHE_NAME)
          .map((name) => caches.delete(name)),
      );
      await worker.clients.claim();
    })(),
  );
});

worker.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (
    request.method !== "GET" ||
    url.origin !== worker.location.origin ||
    url.pathname.startsWith("/api/")
  ) {
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(networkFirst(request));
    return;
  }

  if (
    url.pathname.startsWith("/assets/") ||
    url.pathname.startsWith("/data/") ||
    url.pathname.startsWith("/images/") ||
    url.pathname.startsWith("/fonts/") ||
    ["/favicon.svg", "/manifest.webmanifest", "/feed.xml"].includes(url.pathname)
  ) {
    event.respondWith(staleWhileRevalidate(request));
  }
});

async function networkFirst(request: Request): Promise<Response> {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    const cached = await caches.match(request) ?? await caches.match("/");
    if (cached) return cached;

    console.error("Offline navigation failed and no cached page is available", error);
    return Response.error();
  }
}

async function staleWhileRevalidate(request: Request): Promise<Response> {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  const revalidation = fetch(request)
    .then(async (response) => {
      if (response.ok) await cache.put(request, response.clone());
      return response;
    })
    .catch((error: unknown) => {
      if (!cached) {
        console.error("Offline asset request failed and no cached response is available", error);
        return Response.error();
      }
      return cached;
    });

  return cached ?? revalidation;
}
