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
