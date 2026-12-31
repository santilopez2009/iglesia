// Service worker de Life World Mission: guarda la app en el teléfono para que
// abra aunque no haya señal. Los datos los maneja la app (no se guardan aquí).
const CACHE = 'lwm-app-myb7hzid';
const FILES = ["./","app.css","app.js","assets/icon-192.png","assets/icon-512.png","assets/logo-life-world-mission.svg","assets/paloma.svg","chunks/admin-TDFISUCK.js","chunks/attendance-WX2AWYNV.js","chunks/auto-T6V5PG5Y.js","chunks/browser-OGE3WJWD.js","chunks/calendar-FEHHKQGE.js","chunks/chunk-DTRGSZZK.js","chunks/chunk-GE5MCRGO.js","chunks/chunk-I3PO6TIP.js","chunks/chunk-KX3HFV7O.js","chunks/chunk-LD2YXBR5.js","chunks/chunk-QHDNOTBI.js","chunks/chunk-T3K3LXSZ.js","chunks/chunk-XEQC62Q4.js","chunks/dashboard-5FMEKENP.js","chunks/html2canvas-REWGGLXT.js","chunks/index.es-ZSELRFG3.js","chunks/jsQR-IYU6CYNO.js","chunks/jspdf.es.min-5OYFYODJ.js","chunks/jspdf.plugin.autotable-XRWHD7BR.js","chunks/logo3d-VIV56EYJ.js","chunks/news-YSEI67UX.js","chunks/observations-CVELEKEN.js","chunks/parent-Q62TF5B5.js","chunks/purify.es-S26MVC5G.js","chunks/qr-FGTUVCAJ.js","chunks/reports-M3CQFCAN.js","chunks/settings-A5R2S65V.js","chunks/students-4DFKWCSA.js","chunks/tasks-B5TY3QGU.js","chunks/ui-222UGD6T.js","chunks/verses-DKNGRF2H.js","chunks/xlsx-TPH7KT7D.js","config.js","index.html","manifest.webmanifest"];
const FRESH = /(^|\/)(index\.html|app\.js|app\.css|config\.js|manifest\.webmanifest)?$/;   // se buscan primero en internet

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('lwm-app-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   // Supabase y otros servicios: siempre por internet
  const path = url.pathname.replace(self.registration.scope.replace(self.location.origin, ''), '');
  if (req.mode === 'navigate' || FRESH.test(path)) {
    e.respondWith(fetch(req).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res; })
      .catch(() => caches.match(req).then(r => r || caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res; })));
});
