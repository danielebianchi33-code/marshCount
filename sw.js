// MarshCount - service worker: tiene l'app disponibile senza connessione e mostra le notifiche push.
// Se pubblichi una nuova versione dei file, cambia il numero qui sotto.
const CACHE = "marshcount-v104";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k.indexOf("marshcount-slider") !== 0).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Risponde subito dalla memoria del telefono e, se c'è rete, aggiorna in sottofondo.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => hit || (req.mode === "navigate" ? caches.match("./index.html") : undefined));
      return hit || net;
    })
  );
});

// Notifiche push (inviate da Firebase tramite lo script Google): ogni messaggio mostra sempre una notifica.
self.addEventListener("push", (e) => {
  let d = {};
  try {
    const raw = e.data ? e.data.json() : {};
    d = raw.data || raw.notification || raw;
  } catch (err) {
    try { d = { body: e.data.text() }; } catch (x) { d = {}; }
  }
  const opt = {
    body: d.body || "",
    icon: "icon-192.png",
    badge: "icon-192.png",
    tag: d.tag || undefined,
    data: { url: d.url || "./", ck: d.ck || "" }
  };
  // biscotto con penitenza: pulsanti Accetta / Rifiuta (Android; su iPhone le app web non li mostrano e si risponde nell'app)
  if (d.act === "1" && d.ck) { opt.actions = [{ action: "accept", title: "Accetta" }, { action: "refuse", title: "Rifiuta" }]; opt.requireInteraction = true; }
  // app aperta sullo schermo: le diciamo di suonare il mulinello (le notifiche web non possono avere un suono loro)
  const reel = self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
    list.forEach((c) => { if (c.visibilityState === "visible") c.postMessage({ type: "reel" }); });
  }).catch(() => {});
  e.waitUntil(Promise.all([self.registration.showNotification(d.title || "MarshCount", opt), reel]));
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const nd = e.notification.data || {};
  let url = nd.url || "./";
  const act = e.action === "accept" || e.action === "refuse" ? e.action : "";
  if (nd.ck && act) url += (url.indexOf("?") >= 0 ? "&" : "?") + "a=" + act;   // l'app applica la scelta appena si apre
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if ("focus" in c) {
          if (nd.ck) c.postMessage({ type: "ck", ck: nd.ck, a: act });          // app già aperta: le diciamo quale biscotto e cosa fare
          const cm = /[?&]chat=([^&]+)/.exec(url);                          // notifica della chat: l'app già aperta apre la chat
          if (cm) c.postMessage({ type: "chat", ev: decodeURIComponent(cm[1]) });
          return c.focus();
        }
      }
      return self.clients.openWindow(url);
    })
  );
});
