/* Cana's service worker: shows push notifications and opens the right screen when one is tapped. */
self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {}
  const scope = self.registration.scope;
  event.waitUntil(
    self.registration.showNotification(data.title || "Cana", {
      body: data.body || "You have something new on Cana",
      icon: `${scope}icon-192.png`,
      badge: `${scope}icon-192.png`,
      data: { url: data.url || scope },
      tag: data.url || "cana",
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = event.notification.data?.url || self.registration.scope;
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((wins) => {
      for (const w of wins) if (w.url.startsWith(self.registration.scope) && "focus" in w) return w.navigate(url).then((c) => c?.focus());
      return self.clients.openWindow(url);
    }),
  );
});
