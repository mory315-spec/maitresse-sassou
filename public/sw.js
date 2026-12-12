self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('push', (event) => {
  if (!event.data) return;
  let data;
  try { data = event.data.json(); } catch { data = { title: 'Maîtresse Sassou', body: event.data.text() }; }
  event.waitUntil(self.registration.showNotification(data.title || 'Maîtresse Sassou', {
    body: data.body || '',
    icon: '/app-icon-192.png',
    badge: '/app-icon-192.png',
    tag: data.tag || 'sassouschool',
    data: { url: data.url || '/admin' },
  }));
});
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = new URL(event.notification.data?.url || '/admin', self.location.origin).href;
  event.waitUntil(self.clients.openWindow(url));
});
