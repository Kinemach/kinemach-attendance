// Keeps the app screens on the phone so it opens fast. Attendance data always comes live from the server.
// Leave notifications: Firebase Cloud Messaging shows them when the app is closed.
try {
  importScripts('push-config.js', 'fb/firebase-app-compat.js', 'fb/firebase-messaging-compat.js');
  firebase.initializeApp(PUSH_CONFIG.firebase);
  firebase.messaging();
} catch (e) { }
var CACHE = 'kinemach-attendance-v3';
var FILES = ['./', 'index.html', 'config.js', 'logo.png', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'push-config.js'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// Network first (so updates show at once), cached copy when offline. Only same-site GET files.
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(fetch(req).then(function (res) {
    var copy = res.clone();
    caches.open(CACHE).then(function (c) { c.put(req, copy); });
    return res;
  }).catch(function () { return caches.match(req, { ignoreSearch: true }); }));
});
// Tapping a notification the open app put in the panel: bring the app to the front.
self.addEventListener('notificationclick', function (e) {
  var link = e.notification && e.notification.data && e.notification.data.appLink;
  if (!link) return;
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) if ('focus' in list[i]) return list[i].focus();
    return self.clients.openWindow(link);
  }));
});
