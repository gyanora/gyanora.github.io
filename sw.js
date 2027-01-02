/* Gyanora Offline-First PWA Service Worker v2.0 */
const CACHE_NAME = 'gyanora-pwa-v5.9-20270102';
const CORE_ASSETS = [
  './',
  './index.html',
  './data.json',
  './gyanora-core.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './tools/incometax.html',
  './tools/rbse-5th-8th-board-papers.html',
  './tools/rbse-10th-board-papers.html',
  './tools/secondary-staffing-tool.html',
  './tools/pdf-esign-validator.html',
  './tools/omr-sheet-scorer.html',
  './tools/map-quiz-studio.html',
  './tools/typing-speed-test.html',
  './tools/passport-photo-sheet.html',
  './tools/school-qr-studio.html',
  './tools/question-paper.html',
  './tools/fln-worksheet-maker.html',
  './tools/result-greensheet.html',
  './tools/sessional-marks.html',
  './tools/letterhead-pro.html',
  './tools/csg-cashbook-uc.html',
  './tools/leave-application-maker.html',
  './tools/whatsapp-poster-maker.html',
  './tools/seniority-search.html',
  './tools/apar-acr.html',
  './tools/schemes.html',
  './tools/circular.html',
  './tools/shivira-panchang.html',
  './tools/monthly-attendance-calc.html',
  './tools/school-stock-register.html',
  './tools/exam-seating-plan.html',
  './tools/timetable-generator.html',
  './tools/textbook-library-register.html',
  './tools/sdmc-smc-balsansad.html',
  './tools/pension-ta-calculator.html',
  './tools/pay-matrix-calculator.html',
  './tools/arrear.html',
  './tools/pl-order.html',
  './tools/si-emi-calculator.html',
  './tools/age-service-calculator.html',
  './tools/staffing-tool.html',
  './tools/nmms-jnvst-sainik-test.html',
  './tools/student-quiz.html',
  './tools/assembly-nobagday.html',
  './tools/career-guide-10-12.html',
  './tools/image-pdf-tools.html',
  './tools/hindi-font-converter.html',
  './tools/pdf-to-json-pro.html',
  './tools/excel-json-tools.html',
  './tools/board-revision-hub.html'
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
