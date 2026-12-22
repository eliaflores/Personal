// Service worker de Life Planner: guarda la app para abrirla sin internet. Solo toca su propia memoria ("planner-").
// También muestra los avisos que llegan con la app cerrada.
const CACHE = "planner-v3";
const SHELL = ["./", "app.js", "dinero.js", "dinero.css", "agenda.js", "agenda.css", "avisos.js", "manifest.json", "icon-192.png", "icon-180.png"];

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL).catch(() => {})));
});
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("planner-") && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

// Archivos de la app: primero internet y, si no hay, lo guardado. Firebase, gráficas y letras (versión fija): primero lo guardado.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const keep = (key, res) => { if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(key, copy)); } return res; };
  if ((url.hostname === "www.gstatic.com" && url.pathname.startsWith("/firebasejs/")) || (url.hostname === "cdnjs.cloudflare.com" && url.pathname.includes("/Chart.js/")) || /^fonts\.(gstatic|googleapis)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => keep(req, res))));
    return;
  }
  if (url.origin !== location.origin) return;
  const key = req.mode === "navigate" ? "./" : req;
  e.respondWith(fetch(req.url, { cache: "no-cache", credentials: "same-origin" }).then((res) => keep(key, res))
    .catch(() => caches.match(key, { ignoreSearch: true }).then((hit) => hit || Response.error())));
});

self.addEventListener("push", (e) => {
  let p = {};
  try { p = e.data ? e.data.json() : {}; } catch (_) { p = { data: { body: e.data ? e.data.text() : "" } }; }
  const d = p.data || {}, n = p.notification || {};
  e.waitUntil(self.registration.showNotification(d.title || n.title || "Life Planner", {
    body: d.body || n.body || "", icon: "icon-192.png", badge: "icon-192.png", tag: d.tag || undefined, data: { url: d.url || "./" },
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "./", self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((cs) => {
    const c = cs.find((x) => x.url.startsWith(self.registration.scope));   // las otras apps comparten dirección: esas no
    if (c) { if (c.navigate) c.navigate(url).catch(() => {}); return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
