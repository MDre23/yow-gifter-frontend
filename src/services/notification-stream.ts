import type { NotificationItem } from "./notification.service";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1";

const BASE_RECONNECT_MS = 2000;
const MAX_RECONNECT_MS = 30000;
const FALLBACK_AFTER_ATTEMPTS = 3;

interface StreamCallbacks {
  onNotification: (notification: NotificationItem) => void;
  onConnected?: () => void;
  onDisconnected?: (reason: "closed" | "error" | "unauthorized") => void;
  onFallbackNeeded?: () => void;
}

export function subscribeNotificationStream(callbacks: StreamCallbacks): () => void {
  const controller = new AbortController();
  let stopped = false;
  let attempt = 0;
  let reconnectTimer: number | null = null;

  const clearReconnect = () => {
    if (reconnectTimer !== null) {
      window.clearTimeout(reconnectTimer);
      reconnectTimer = null;
    }
  };

  const scheduleReconnect = (reason: "closed" | "error" | "unauthorized") => {
    if (stopped) return;
    callbacks.onDisconnected?.(reason);

    // NOUVEAU : Si non autorisé, on ne réessaie pas !
    if (reason === "unauthorized") {
      callbacks.onFallbackNeeded?.();
      return; 
    }

    attempt += 1;
    if (attempt >= FALLBACK_AFTER_ATTEMPTS) {
      callbacks.onFallbackNeeded?.();
    }

    const delay = Math.min(BASE_RECONNECT_MS * Math.pow(2, attempt - 1), MAX_RECONNECT_MS);
    reconnectTimer = window.setTimeout(connect, delay);
  };

  const connect = async () => {
    if (stopped) return;

    const token =
      typeof window !== "undefined" ? localStorage.getItem("yg_jwt") : null;
    if (!token) {
      scheduleReconnect("unauthorized");
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/notifications/stream`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "text/event-stream",
        },
        signal: controller.signal,
        cache: "no-store",
      });

      if (response.status === 401 || response.status === 403) {
        scheduleReconnect("unauthorized");
        return;
      }

      if (!response.ok || !response.body) {
        scheduleReconnect("error");
        return;
      }

      attempt = 0;
      callbacks.onConnected?.();

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (!stopped) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const chunks = buffer.split("\n\n");
        buffer = chunks.pop() ?? "";

        for (const chunk of chunks) {
          const parsed = parseSseChunk(chunk);
          if (parsed?.event === "notification" && parsed.data) {
            try {
              callbacks.onNotification(JSON.parse(parsed.data) as NotificationItem);
            } catch {
              // ignore
            }
          }
        }
      }

      if (!stopped) scheduleReconnect("closed");
    } catch (err: unknown) {
      if (stopped) return;
      if (err instanceof DOMException && err.name === "AbortError") return;
      scheduleReconnect("error");
    }
  };

  connect();

  return () => {
    stopped = true;
    clearReconnect();
    controller.abort();
  };
}

function parseSseChunk(chunk: string): { event: string; data: string } | null {
  const lines = chunk.split("\n");
  let event = "message";
  let data = "";

  for (const line of lines) {
    if (line.startsWith(":")) continue;
    if (line.startsWith("event:")) event = line.slice(6).trim();
    else if (line.startsWith("data:")) data += line.slice(5).trim();
  }

  if (!data) return null;
  return { event, data };
}