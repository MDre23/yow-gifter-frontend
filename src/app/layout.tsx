import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import "./globals.css";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import { Providers } from "./providers";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#07241B",
};

export const metadata: Metadata = {
  title: { default: "Yow Gifter", template: "%s | Yow Gifter" },
  description: "Plateforme citoyenne de don d'objets et de réemploi.",
  appleWebApp: { capable: true, statusBarStyle: "default", title: "Yow Gifter" },
};

const initPreferencesScript = `(function(){try{var t=localStorage.getItem('yg_theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');var s=localStorage.getItem('yg_font_scale');if(s==='93.75%'||s==='100%'||s==='112.5%'||s==='122%')document.documentElement.style.fontSize=s;var l=localStorage.getItem('yg_lang');if(l==='en'||l==='fr')document.documentElement.lang=l;}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${dmSans.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initPreferencesScript }} />
      </head>
      <body className="min-h-dvh flex flex-col bg-background text-foreground overflow-x-hidden">
        <Providers>
          {children}
          <MobileBottomNav />
        </Providers>
      </body>
    </html>
  );
}
