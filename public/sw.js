/* Musafir service worker: works offline after the first visit.
   App files: network first, so new versions show up straight away.
   Photos (ours and Wikimedia's) and fonts: cache first, since they rarely change, so saved trips keep their pictures offline.
   Bump VERSION when you want every phone to drop its old cache. */
const VERSION = "musafir-v13";
const PHOTOS = "musafir-photos"; // kept across versions, so saved trips keep their pictures after an update
const PHOTO_MAX = 600;            // oldest photos are dropped beyond this, so the phone's storage never fills up
const SHELL = ["/", "/index.html", "/css/app.css", "/js/boot.js", "/js/data.js", "/js/app.js",
  "/js/01-native-names.js", "/js/02-cards-and-splash.js", "/js/03-trip-and-city.js",
  "/js/04-profile.js", "/js/05-onboarding-and-nav.js", "/js/06-language.js", "/js/07-share.js", "/js/08-feedback.js", "/manifest.webmanifest", "/icons/icon-192.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== PHOTOS).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const cacheFirst = url.pathname.startsWith("/photos/") || url.pathname.startsWith("/icons/") ||
    url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com" ||
    url.hostname === "upload.wikimedia.org" || url.hostname === "thumb.wikimedia.org";
  if (cacheFirst) {
    const store = /\/icons\/|fonts\./.test(req.url) ? VERSION : PHOTOS;
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok || res.type === "opaque") {
        const copy = res.clone();
        caches.open(store).then(c => c.put(req, copy).then(() => store === PHOTOS && trim(c))).catch(() => {});
      }
      return res;
    })));
    return;
  }
  if (url.origin !== location.origin) return;
  if (url.pathname.startsWith("/web/")) return; // the website has its own loading; leave it alone
  e.respondWith(fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req).then(hit => hit || caches.match("/index.html"))));
});

let trimming = false;
function trim(c) {
  if (trimming) return; trimming = true;
  return c.keys().then(keys => Promise.all(keys.slice(0, Math.max(0, keys.length - PHOTO_MAX)).map(k => c.delete(k))))
    .catch(() => {}).then(() => { trimming = false; });
}
