/* iRooji Service Worker — v2 (network-first)
 *
 * আগের version cache-first ছিল: পুরনো index.html আর পুরনো JS chunk cache থেকে
 * serve করত। নতুন build-এর পর সেই পুরনো chunk আর server-এ থাকে না — ফলে
 * page navigate করলেই lazy chunk load fail → WHITE SCREEN।
 *
 * এই version network-first: সবসময় আগে network থেকে টাটকা file আনে,
 * cache শুধু offline fallback হিসেবে ব্যবহার হয়।
 */
const CACHE_NAME = 'irooji-v2';

self.addEventListener('install', (e) => {
  // পুরনো poisoned cache যেন না থাকে — install-এই skipWaiting
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.pathname.includes('/api/')) return;      // API সবসময় সরাসরি network
  if (url.origin !== self.location.origin) return; // বাইরের origin ছুঁয়ো না

  // NETWORK-FIRST: টাটকা response আনো, সফল হলে cache-এ কপি রাখো;
  // network fail করলে (offline) তখনই কেবল cache থেকে দাও
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok && (res.type === 'basic' || res.type === 'default')) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches.match(req).then((cached) => {
          if (cached) return cached;
          // Offline-এ SPA navigation হলে cached shell দাও
          if (req.mode === 'navigate') return caches.match('/');
          return Response.error();
        })
      )
  );
});

// ── Push Notifications (অপরিবর্তিত) ─────────────────────────────────────────
self.addEventListener('push', (e) => {
  const data = e.data?.json() || {};
  const title = data.title || 'iRooji';
  const options = {
    body: data.body || 'নতুন আপডেট আছে!',
    icon: '/icon.png',
    badge: '/icon.png',
    data: { url: data.url || '/' },
    vibrate: [200, 100, 200],
  };
  e.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = e.notification.data?.url || '/';
  e.waitUntil(clients.openWindow(url));
});
