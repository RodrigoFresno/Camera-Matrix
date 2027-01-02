/* Matrix Cam Code - cache v32 */
var CACHE = "matrix-cam-code-v32";
var FILES = ["./", "index.html", "manifest.webmanifest", "assets/icon512.png", "assets/icon180.png", "assets/gota1.mp3", "assets/gota2.mp3", "assets/matrix-code-1.wav", "assets/matrix-code-2.wav", "assets/tv-frame.png"];
self.addEventListener("install", function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(FILES); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.map(function(k){ return k === CACHE ? null : caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener("fetch", function(e){
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(function(r){
    var copy = r.clone();
    caches.open(CACHE).then(function(c){ c.put(e.request, copy); });
    return r;
  }).catch(function(){ return caches.match(e.request); }));
});
