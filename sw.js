/* Gyanora Offline-First PWA Service Worker v2.0 */
const CACHE_NAME = 'gyanora-pwa-v5.5-20270102';
const CORE_ASSETS = [
  './',
  './index.html',
  './data.json',
  './gyanora-core.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './tools/rbse-10th-board-papers.html',
  './tools/rbse-5th-8th-board-papers.html',
  './tools/secondary-staffing-tool.html',
  './tools/leave-application-maker.html',
  './tools/monthly-attendance-calc.html',
  './tools/csg-cashbook-uc.html',
  './tools/school-stock-register.html',
  './tools/result-greensheet.html',
  './tools/exam-seating-plan.html',
  './tools/timetable-generator.html',
  './tools/textbook-library-register.html',
  './tools/sdmc-smc-balsansad.html',
  './tools/nmms-jnvst-sainik-test.html',
  './tools/career-guide-10-12.html',
  './tools/assembly-nobagday.html',
  './tools/fln-worksheet-maker.html',
  './tools/question-paper.html',
  './tools/board-revision-hub.html',
  './tools/whatsapp-poster-maker.html',
  './tools/pdf-esign-validator.html',
  './tools/pension-ta-calculator.html'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      Promise.allSettled(CORE_ASSETS.map(url => cache.add(url)))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for ALL HTML pages (including tools/*.html) and data.json so updates appear immediately!
  if (req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/data.json') || url.pathname.endsWith('/manifest.json') || url.pathname.endsWith('/')) {
    event.respondWith(
      fetch(req).then(res => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, clone));
        }
        return res;
      }).catch(() => caches.match(req).then(m => m || caches.match('./index.html')))
    );
    return;
  }

  // Stale-While-Revalidate for HTML, JS, CSS, Icons
  event.respondWith(
    caches.match(req).then(cached => {
      const fetchPromise = fetch(req).then(netRes => {
        if (netRes && netRes.ok) {
          const clone = netRes.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, clone));
        }
        return netRes;
      }).catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
