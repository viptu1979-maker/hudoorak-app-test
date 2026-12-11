/* حضورك: عامل خدمة بسيط — يجعل البرنامج قابلًا للتثبيت، ويفتح الصفحة الأخيرة إن انقطع الإنترنت.
   لا يخزّن بيانات الموظفين؛ والصفحة تُجلب دائمًا من الشبكة أولًا حتى تصل التحديثات فورًا. */
const C = "hudoorak-shell-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(fetch(e.request).then((r) => { const cp = r.clone(); caches.open(C).then((c) => c.put("./", cp)); return r; }).catch(() => caches.match("./")));
});
