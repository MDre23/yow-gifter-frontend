"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Bell, Check, ExternalLink, BellOff } from "lucide-react";
import { useNotifications } from "@/providers";

export default function NotificationBell() {
  const {
    count,
    items,
    isLoading,
    refresh,
    markAllRead,
    permission,
    requestBrowserPermission,
    isStreamConnected,
  } = useNotifications();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const hasAskedRef = useRef(false);

  useEffect(() => {
    if (!isOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [isOpen]);

  const handleToggle = async () => {
    const next = !isOpen;
    setIsOpen(next);
    if (!next) return;
    if (!hasAskedRef.current && permission === "default") {
      hasAskedRef.current = true;
      await requestBrowserPermission();
    }
    await refresh();
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={handleToggle}
        aria-label={count > 0 ? `Notifications (${count} non lues)` : "Notifications"}
        aria-expanded={isOpen}
        className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-100 cursor-pointer"
      >
        <Bell className="h-5 w-5" />
        <span
          className={`absolute bottom-0.5 right-0.5 h-2 w-2 rounded-full border border-white ${
            isStreamConnected ? "bg-emerald-500" : "bg-slate-300"
          }`}
          aria-hidden="true"
        />
        {count > 0 && (
          <span className="absolute -right-0.5 -top-0.5 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full border-2 border-white bg-amber-400 px-1 text-[10px] font-bold text-amber-950">
            {count > 99 ? "99+" : count}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 w-80 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl sm:w-96">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
            <h3 className="text-sm font-semibold text-slate-900">Notifications</h3>
            {count > 0 && (
              <button
                type="button"
                onClick={() => void markAllRead()}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#004e3e] hover:underline cursor-pointer"
              >
                <Check className="h-3.5 w-3.5" />
                Tout marquer lu
              </button>
            )}
          </div>

          {permission === "denied" && (
            <div className="flex items-start gap-2 border-b border-amber-100 bg-amber-50 px-4 py-2.5 text-[11px] text-amber-900">
              <BellOff className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>Notifications navigateur bloquees. Autorisez-les dans les reglages du navigateur.</span>
            </div>
          )}

          {permission === "default" && (
            <button
              type="button"
              onClick={() => void requestBrowserPermission()}
              className="w-full border-b border-slate-100 bg-[#e6f0ee] px-4 py-2.5 text-left text-xs font-medium text-[#004e3e] hover:bg-[#d7e5e2] cursor-pointer"
            >
              Activer les notifications navigateur
            </button>
          )}

          <div className="max-h-96 overflow-y-auto custom-scrollbar">
            {isLoading ? (
              <div className="space-y-3 p-4">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="space-y-1.5">
                    <div className="h-3 w-2/3 rounded-full bg-slate-100 animate-pulse" />
                    <div className="h-2.5 w-full rounded-full bg-slate-100 animate-pulse" />
                  </div>
                ))}
              </div>
            ) : items.length === 0 ? (
              <p className="p-6 text-center text-sm text-slate-500">
                Aucune notification pour le moment.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {items.map((n) => (
                  <NotificationRow key={n.id} notification={n} onNavigate={() => setIsOpen(false)} />
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function NotificationRow({
  notification,
  onNavigate,
}: {
  notification: {
    id: number;
    title: string;
    body?: string | null;
    link?: string | null;
    isRead: boolean;
    createdAt: string;
  };
  onNavigate: () => void;
}) {
  const body = (
    <div
      className={`flex items-start gap-3 px-4 py-3 transition-colors ${
        notification.isRead ? "bg-white" : "bg-amber-50/40"
      } ${notification.link ? "cursor-pointer hover:bg-slate-50" : ""}`}
    >
      <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${notification.isRead ? "bg-slate-300" : "bg-amber-400"}`} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-semibold text-slate-900">{notification.title}</p>
        {notification.body && (
          <p className="mt-0.5 line-clamp-2 text-xs text-slate-600">{notification.body}</p>
        )}
        <span className="mt-1 inline-block text-[10px] text-slate-400">
          {formatRelative(notification.createdAt)}
        </span>
      </div>
      {notification.link && <ExternalLink className="mt-1 h-3.5 w-3.5 shrink-0 text-slate-400" />}
    </div>
  );

  if (notification.link) {
    return (
      <li>
        <Link href={notification.link} onClick={onNavigate}>
          {body}
        </Link>
      </li>
    );
  }
  return <li>{body}</li>;
}

function formatRelative(iso: string): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const diffMin = Math.floor((Date.now() - date.getTime()) / 60_000);
  if (diffMin < 1) return "A l'instant";
  if (diffMin < 60) return `Il y a ${diffMin} min`;
  const hours = Math.floor(diffMin / 60);
  if (hours < 24) return `Il y a ${hours}h`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `Il y a ${days}j`;
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short" }).format(date);
}