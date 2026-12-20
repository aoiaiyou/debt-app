// Keep navigation network-first without caching private data or app releases.
self.addEventListener("activate", (event) =>
  event.waitUntil(self.clients.claim()),
);
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    (async () => {
      const root = self.registration.scope;
      const windows = await self.clients.matchAll({
        type: "window",
        includeUncontrolled: true,
      });
      const open = windows.find((c) =>
        [root, root + "index.html"].includes(c.url.split(/[?#]/)[0]),
      );
      if (open) return open.focus();
      return self.clients.openWindow(root);
    })(),
  );
});

// Navigation only. Never store an application response, session or save.
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (
    request.mode !== "navigate" ||
    !request.url.startsWith(self.registration.scope)
  )
    return;
  event.respondWith(
    fetch(request).catch(
      () =>
        new Response(
          '<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>りぺい♡</title><body style="padding:15%;background:#fff4fa;color:#793052;text-align:center"><h1>りぺい♡</h1><p>通信が戻ったらもう一度開いてね。</p><a href="">再読み込み</a></body></html>',
          {
            headers: {
              "Content-Type": "text/html; charset=UTF-8",
              "Cache-Control": "no-store",
            },
          },
        ),
    ),
  );
});
