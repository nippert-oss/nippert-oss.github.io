importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyDcZ7eFZWTHbc0scG5cxBpSVap7geXhRcc",
  authDomain: "my-awesome-370e5.firebaseapp.com",
  projectId: "my-awesome-370e5",
  storageBucket: "my-awesome-370e5.firebasestorage.app",
  messagingSenderId: "101537344828",
  appId: "1:101537344828:web:8f2453f136aa6206968239"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  self.registration.showNotification(payload.notification?.title || '정총무 CRM', {
    body: payload.notification?.body || '새 알림이 있습니다',
    icon: '/crm/icon-192.png',
    badge: '/crm/icon-192.png',
    tag: 'crm-notification',
    data: payload.data || {}
  });
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window' }).then(clientList => {
      for (const client of clientList) {
        if (client.url.includes('/crm') && 'focus' in client) return client.focus();
      }
      return clients.openWindow('https://nippert-oss.github.io/crm/');
    })
  );
});

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(clients.claim()));
