"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  notificationService,
  type NotificationItem,
} from "@/services/notification.service";
import {
  showBrowserNotification,
  getPermission,
  requestPermission,
  type BrowserNotificationPermission,
} from "@/lib/browser-notifications";
import { subscribeNotificationStream } from "@/services/notification-stream";
import { pushService } from "@/services/push.service";

interface NotificationContextValue {
  count: number;
  items: NotificationItem[];
  permission: BrowserNotificationPermission;
  isLoading: boolean;
  isStreamConnected: boolean;
  refresh: () => Promise<void>;
  markAllRead: () => Promise<void>;
  requestBrowserPermission: () => Promise<BrowserNotificationPermission>;
}

const NotificationContext = createContext<NotificationContextValue | null>(null);

const MAX_ITEMS = 30;

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [permission, setPermission] = useState<BrowserNotificationPermission>("default");
  const [isLoading, setIsLoading] = useState(false);
  const [isStreamConnected, setIsStreamConnected] = useState(false);
  const permissionRef = useRef<BrowserNotificationPermission>("default");

  useEffect(() => {
    setPermission(getPermission());
    permissionRef.current = getPermission();
  }, []);

  const refresh = useCallback(async () => {
    if (typeof window === "undefined" || !localStorage.getItem("yg_jwt")) return;
    setIsLoading(true);
    try {
      const list = await notificationService.getMine();
      setItems(list.slice(0, MAX_ITEMS));
      setCount(list.filter((n) => !n.isRead).length);
    } catch {
      // silencieux
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleIncoming = useCallback((incoming: NotificationItem) => {
    setItems((prev) => {
      if (prev.some((n) => n.id === incoming.id)) return prev;
      return [incoming, ...prev].slice(0, MAX_ITEMS);
    });
    if (!incoming.isRead) {
      setCount((c) => c + 1);
    }
    if (permissionRef.current === "granted") {
      void showBrowserNotification(incoming.title, {
        body: incoming.body ?? undefined,
        link: incoming.link ?? "/rendez-vous",
        tag: `yg-${incoming.id}`,
      });
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!localStorage.getItem("yg_jwt")) return;

    void refresh();

    const stop = subscribeNotificationStream({
      onNotification: handleIncoming,
      onConnected: () => setIsStreamConnected(true),
      onDisconnected: () => setIsStreamConnected(false),
      onFallbackNeeded: () => {
        void refresh();
      },
    });

    return () => {
      stop();
      setIsStreamConnected(false);
    };
  }, [handleIncoming, refresh]);

  const markAllRead = useCallback(async () => {
    if (count === 0) return;
    try {
      await notificationService.markAllRead();
      setCount(0);
      setItems((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch {}
  }, [count]);

  const requestBrowserPermission = useCallback(async () => {
    const result = await requestPermission();
    setPermission(result);
    permissionRef.current = result;
    
    if (result === "granted") {
      await pushService.subscribe();
    }
    
    return result;
  }, []);

  return (
    <NotificationContext.Provider
      value={{
        count,
        items,
        permission,
        isLoading,
        isStreamConnected,
        refresh,
        markAllRead,
        requestBrowserPermission,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications(): NotificationContextValue {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error("useNotifications must be used within NotificationProvider");
  return ctx;
}