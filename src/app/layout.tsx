import type { Metadata, Viewport } from "next";
import "./globals.css";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import { Providers } from "./providers";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0A4533",
};

export const metadata: Metadata = {
  title: { default: "Yow Gifter", template: "%s | Yow Gifter" },
  description: "Plateforme citoyenne de don d'objets et de réemploi.",
  appleWebApp: { capable: true, statusBarStyle: "default", title: "Yow Gifter" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="antialiased">
      <body className="min-h-dvh flex flex-col bg-background text-foreground overflow-x-hidden">
        <Providers>
          {children}
          <MobileBottomNav />
        </Providers>
      </body>
    </html>
  );
}