// Garde la page et le coffre (toujours chiffré) sur le téléphone pour l'usage hors connexion. Réseau d'abord.
const VERSION = "my42b35l";
const DOCS = ["carte-we-thomas","carte-we-marie","billet-1","billet-2","avantage-1-pdf","avantage-2-pdf","avantage-1-qr","avantage-2-qr","document-1"];
const CACHE = "voyages-" + VERSION;
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["./", "manifest.json", "assets/icon.svg", "assets/vault/data.js?v=" + VERSION,
    ...DOCS.map((d) => "assets/vault/docs/" + d + ".enc")].map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith("voyages-") && x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  const cle = e.request.mode === "navigate" ? "./" : e.request;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok) { const copie = r.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(cle, copie))); }
    return r;
  }).catch(() => caches.open(CACHE).then((c) => c.match(cle)).then((r) => r || Response.error())));
});
