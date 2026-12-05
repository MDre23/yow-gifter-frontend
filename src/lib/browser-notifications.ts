"use client";

export type BrowserNotificationPermission =
  | "default"
  | "granted"
  | "denied"
  | "unsupported";

const LAST_SEEN_KEY = "yg_last_notification_id";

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

export function getLastSeenId(): number {
  if (typeof window === "undefined") return 0;
  const raw = localStorage.getItem(LAST_SEEN_KEY);
  const parsed = raw ? parseInt(raw, 10) : 0;
  return Number.isFinite(parsed) ? parsed : 0;
}

export function setLastSeenId(id: number): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(LAST_SEEN_KEY, String(id));
}

interface ShowOptions {
  body?: string;
  link?: string;
  tag?: string;
  silent?: boolean;
}

export async function showBrowserNotification(
  title: string,
  options: ShowOptions = {}
): Promise<void> {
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
    if ("serviceWorker" in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg) {
        await reg.showNotification(title, payload);
        return;
      }
    }
  } catch {}

  try {
    const n = new Notification(title, payload);
    n.onclick = () => {
      window.focus();
      if (options.link) window.location.href = options.link;
      n.close();
    };
  } catch {}
}