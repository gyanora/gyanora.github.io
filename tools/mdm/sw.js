const CACHE_NAME = 'gyanora-mdm-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.png'
];

let reminderCfg = null;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached || caches.match('./index.html'));

      return cached || networkFetch;
    })
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SYNC_REMINDER_CONFIG') {
    reminderCfg = event.data;
  }
});

async function checkBackgroundReminder() {
  if (!reminderCfg || !reminderCfg.enabled) return;
  const now = new Date();
  if (now.getHours() < 12) return;
  if (now.getDay() === 0) return;

  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const todayISO = `${y}-${m}-${d}`;
  const mk = `${y}-${m}`;

  if (reminderCfg.notifiedDate === todayISO) return;
  if (Array.isArray(reminderCfg.entriesKeys) && reminderCfg.entriesKeys.includes(todayISO)) return;
  if (Array.isArray(reminderCfg.lockedMonths) && reminderCfg.lockedMonths.includes(mk)) return;
  if (Array.isArray(reminderCfg.holidays) && reminderCfg.holidays.some((h) => todayISO >= h.start && todayISO <= h.end)) return;

  reminderCfg.notifiedDate = todayISO;
  await self.registration.showNotification('MDM Calculator — दैनिक रिमाइंडर', {
    body: reminderCfg.message || 'आपने अभी तक मिड डे मील के डाटा मोबाइल एप्प (ऑफलाइन) पर दर्ज नही किया, दर्ज करें।',
    icon: './icon.png',
    badge: './icon.png',
    tag: 'mdm-12pm-reminder-' + todayISO,
    renotify: true,
    data: { url: './?open=entry' }
  });
}

self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'mdm-daily-12pm-check') {
    event.waitUntil(checkBackgroundReminder());
  }
});

self.addEventListener('sync', (event) => {
  if (event.tag === 'mdm-reminder-sync') {
    event.waitUntil(checkBackgroundReminder());
  }
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || './?open=entry';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) {
          client.navigate(targetUrl);
          return client.focus();
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
    })
  );
});
