"use client";

export type BrowserNotificationPermission = "default" | "granted" | "denied" | "unsupported";

export function isSupported(): boolean {
  return typeof window !== "undefined" && "Notification" in window;
}

export function getPermission(): BrowserNotificationPermission {
  if (!isSupported()) return "unsupported";
  return Notification.permission as BrowserNotificationPermission;
}

export async function requestPermission(): Promise<BrowserNotificationPermission> {
  if (!isSupported()) return "unsupported";
  if (Notification.permission === "granted") return "granted";
  if (Notification.permission === "denied") return "denied";
  try {
    const result = await Notification.requestPermission();
    return result as BrowserNotificationPermission;
  } catch {
    return "denied";
  }
}

interface ShowOptions {
  body?: string;
  link?: string;
  tag?: string;
  silent?: boolean;
}

export async function showBrowserNotification(title: string, options: ShowOptions = {}): Promise<void> {
  if (!isSupported() || Notification.permission !== "granted") return;

  const payload = {
    body: options.body ?? "",
    icon: "/web-app-manifest-192x192.png",
    badge: "/web-app-manifest-192x192.png",
    tag: options.tag ?? `yg-${Date.now()}`,
    silent: options.silent ?? false,
    data: { link: options.link ?? "/" },
  };

  try {
    // 2026 Standard: On utilise le Service Worker pour les notifs natives (même onglet fermé)
    if ("serviceWorker" in navigator) {
      const reg = await navigator.serviceWorker.ready;
      await reg.showNotification(title, payload);
      return;
    }
  } catch (e) {
    console.warn("SW not ready, fallback to basic notification", e);
  }

  // Fallback pour les anciens navigateurs
  try {
    const n = new Notification(title, payload);
    n.onclick = () => {
      window.focus();
      if (options.link) window.location.href = options.link;
      n.close();
    };
  } catch {}
}