// Service worker de Life Planner: guarda la app para abrirla sin internet. Solo toca su propia memoria ("planner-").
const CACHE = "planner-v1";
const SHELL = ["./", "app.js", "manifest.json", "icon-192.png", "icon-180.png"];

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL).catch(() => {})));
});
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("planner-") && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

// Archivos de la app: primero internet y, si no hay, lo guardado. Firebase y las letras (versión fija): primero lo guardado.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const keep = (key, res) => { if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(key, copy)); } return res; };
  if ((url.hostname === "www.gstatic.com" && url.pathname.startsWith("/firebasejs/")) || /^fonts\.(gstatic|googleapis)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => keep(req, res))));
    return;
  }
  if (url.origin !== location.origin) return;
  const key = req.mode === "navigate" ? "./" : req;
  e.respondWith(fetch(req.url, { cache: "no-cache", credentials: "same-origin" }).then((res) => keep(key, res))
    .catch(() => caches.match(key, { ignoreSearch: true }).then((hit) => hit || Response.error())));
});
