"use client";

import { NotificationProvider, ToastProvider, UiPreferencesProvider } from "@/providers";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <UiPreferencesProvider>
      <ToastProvider>
        <NotificationProvider>
          {children}
        </NotificationProvider>
      </ToastProvider>
    </UiPreferencesProvider>
  );
}