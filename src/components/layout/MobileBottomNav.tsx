"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, ClipboardList, MessageSquare, User, Plus } from "lucide-react";

const HIDDEN_ON = ["/", "/auth"];

const tabs = [
  { name: "Explorer", href: "/explorer", icon: Compass },
  { name: "Demandes", href: "/profil", icon: ClipboardList },
  { name: "Messages", href: "/messages", icon: MessageSquare },
  { name: "Profil", href: "/profil/modifier", icon: User },
];

function isTabActive(pathname: string, href: string) {
  if (href === "/profil") return pathname === "/profil";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function TabLink({ tab, active }: { tab: (typeof tabs)[number]; active: boolean }) {
  const Icon = tab.icon;
  return (
    <Link
      href={tab.href}
      aria-current={active ? "page" : undefined}
      className={`flex flex-1 flex-col items-center justify-center gap-0.5 h-full transition-colors ${
        active ? "text-[#004e3e]" : "text-slate-400"
      }`}
    >
      <Icon className={`w-[22px] h-[22px] ${active ? "stroke-[2.5px]" : "stroke-2"}`} />
      <span className={`text-[10px] leading-none ${active ? "font-semibold" : "font-medium"}`}>{tab.name}</span>
    </Link>
  );
}

export default function MobileBottomNav() {
  const pathname = usePathname();

  if (HIDDEN_ON.includes(pathname)) return null;

  return (
    <>
      <div aria-hidden="true" className="md:hidden shrink-0 h-[var(--mobile-nav-h)]" />
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-lg border-t border-slate-200/80 shadow-[0_-4px_16px_rgba(15,23,42,0.06)] pb-[env(safe-area-inset-bottom)]">
        <div className="flex items-center h-16 px-1">
          {tabs.slice(0, 2).map((tab) => (
            <TabLink key={tab.name} tab={tab} active={isTabActive(pathname, tab.href)} />
          ))}

          <div className="flex flex-1 items-center justify-center h-full">
            <Link
              href="/donner"
              aria-label="Donner un objet"
              className={`flex items-center justify-center w-12 h-12 -translate-y-3 rounded-full text-white shadow-lg shadow-[#004e3e]/30 ring-4 ring-white active:scale-95 transition-transform ${
                pathname === "/donner" ? "bg-[#0d6854]" : "bg-[#004e3e]"
              }`}
            >
              <Plus className="w-6 h-6 stroke-[2.5px]" />
            </Link>
          </div>

          {tabs.slice(2).map((tab) => (
            <TabLink key={tab.name} tab={tab} active={isTabActive(pathname, tab.href)} />
          ))}
        </div>
      </nav>
    </>
  );
}
