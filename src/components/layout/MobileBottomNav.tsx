"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, CalendarCheck, MessageSquare, User, Plus } from "lucide-react";
import { useNotifications } from "@/providers";

const HIDDEN_ON = ["/", "/auth"];

const tabs = [
  { name: "Explorer", href: "/explorer", icon: Compass },
  { name: "Rendez-vous", href: "/rendez-vous", icon: CalendarCheck },
  { name: "Donner", href: "/donner", icon: Plus },
  { name: "Messages", href: "/messages", icon: MessageSquare },
  { name: "Profil", href: "/profil", icon: User },
];

function isTabActive(pathname: string, href: string) {
  if (href === "/profil") return pathname === "/profil" || pathname.startsWith("/profil/");
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { unreadMessages, unreadAppointments } = useNotifications();

  if (HIDDEN_ON.includes(pathname)) return null;

  return (
    <>
      <div aria-hidden="true" className="md:hidden shrink-0 h-[var(--mobile-nav-h)]" />
      <nav className="md:hidden fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-50 h-16 px-2 flex items-center justify-between rounded-full bg-white shadow-[0_8px_30px_rgba(15,23,42,0.12)]">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = isTabActive(pathname, tab.href);
          const isDonner = tab.href === "/donner";
          
          let badge = 0;
          if (tab.href === "/messages") badge = unreadMessages;
          if (tab.href === "/rendez-vous") badge = unreadAppointments;

          return (
            <Link
              key={tab.name}
              href={tab.href}
              aria-label={isDonner ? "Donner un objet" : tab.name}
              aria-current={active ? "page" : undefined}
              className={`relative flex items-center justify-center gap-1.5 h-12 rounded-full transition-all duration-200 ${
                active
                  ? "px-4 bg-[#004e3e] text-white"
                  : isDonner
                  ? "w-12 bg-[#e6f0ee] text-[#004e3e]"
                  : "w-12 text-slate-400 hover:text-slate-600"
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" strokeWidth={active || isDonner ? 2.4 : 2} />
              {active && <span className="text-sm font-medium">{tab.name}</span>}
              
              {badge > 0 && !active && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-amber-400 px-1 text-[9px] font-bold text-amber-950 border-2 border-white">
                  {badge > 99 ? "99+" : badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
    </>
  );
}