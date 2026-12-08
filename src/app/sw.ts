/// <reference lib="webworker" />

import { defaultCache } from "@serwist/next/worker";
import { Serwist } from "serwist";
import type { PrecacheEntry } from "serwist";

declare const self: ServiceWorkerGlobalScope & {
  __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
};

const serwist = new Serwist({
  precacheEntries: self.__SW_MANIFEST,
  skipWaiting: true,
  clientsClaim: true,
  navigationPreload: true,
  runtimeCaching: defaultCache, // <--- LE CORRECTIF EST ICI
});

serwist.addEventListeners();

// Écoute des notifications Push envoyées par le serveur
self.addEventListener("push", (event) => {
  if (!event.data) return;

  try {
    const data = event.data.json();
    const options = {
      body: data.body,
      icon: "/web-app-manifest-192x192.png",
      badge: "/web-app-manifest-192x192.png",
      data: { link: data.link || "/" },
    };
    event.waitUntil(self.registration.showNotification(data.title, options));
  } catch (e) {
    console.error("Push event error", e);
  }
});

// Gestion du clic sur la notification (même si l'app est fermée)
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const data = event.notification.data as { link?: string } | undefined;
  const link = data?.link ?? "/";

  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      // Si un onglet est déjà ouvert, on le focus et on navigue
      for (const client of clients) {
        if (client.url.includes(self.location.origin) && "focus" in client) {
          (client as WindowClient).navigate(link);
          return (client as WindowClient).focus();
        }
      }
      // Sinon, on ouvre un nouvel onglet
      return self.clients.openWindow(link);
    })
  );
});