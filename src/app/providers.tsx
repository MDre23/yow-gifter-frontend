"use client";

import { NotificationProvider } from "@/providers";
import { ToastProvider } from "@/providers";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <NotificationProvider>
        {children}
      </NotificationProvider>
    </ToastProvider>
  );
}