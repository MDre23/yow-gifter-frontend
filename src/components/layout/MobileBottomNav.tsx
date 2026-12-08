"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, CalendarCheck, MessageSquare, User, Plus } from "lucide-react";
import { useNotifications, useUiPreferences } from "@/providers";

const HIDDEN_ON = ["/", "/auth"];

function isTabActive(pathname: string, href: string) {
  if (href === "/profil") return pathname === "/profil" || pathname.startsWith("/profil/");
  if (href === "/explorer") return pathname === "/explorer" || pathname.startsWith("/dons/");
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { unreadMessages, unreadAppointments } = useNotifications();
  const { lang } = useUiPreferences();

  if (HIDDEN_ON.includes(pathname)) return null;

  const tabs = [
    { name: lang === "fr" ? "Explorer" : "Explore", href: "/explorer", icon: Compass },
    {
      name: lang === "fr" ? "Rendez-vous" : "Meetings",
      href: "/rendez-vous",
      icon: CalendarCheck,
    },
    { name: lang === "fr" ? "Donner" : "Give", href: "/donner", icon: Plus },
    { name: "Messages", href: "/messages", icon: MessageSquare },
    { name: lang === "fr" ? "Profil" : "Profile", href: "/profil", icon: User },
  ];

  return (
    <>
      <div aria-hidden="true" className="md:hidden shrink-0 h-[var(--mobile-nav-h)]" />
      <nav className="md:hidden fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-50 h-16 px-2 flex items-center justify-between rounded-[20px] bg-[#FFFFFF]/95 dark:bg-[#141917]/95 backdrop-blur-xl border border-[#E5E7E6] dark:border-[#262F2B] shadow-lg">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = isTabActive(pathname, tab.href);
          const isDonner = tab.href === "/donner";

          let badge = 0;
          if (tab.href === "/messages") badge = unreadMessages;
          if (tab.href === "/rendez-vous") badge = unreadAppointments;

          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-label={isDonner ? (lang === "fr" ? "Donner un objet" : "Give an item") : tab.name}
              aria-current={active ? "page" : undefined}
              className={`relative flex items-center justify-center gap-1.5 h-11 rounded-[12px] transition-colors ${
                active
                  ? "px-3.5 bg-[#0A5C46] dark:bg-[#10B981] text-white dark:text-[#07241B]"
                  : isDonner
                    ? "w-11 bg-[#EFF5F1] dark:bg-[#0F1915] text-[#0A5C46] dark:text-[#10B981]"
                    : "w-11 text-[#5A615E] dark:text-[#A1ABA6] hover:text-[#111312] dark:hover:text-[#F1F4F2]"
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" strokeWidth={active || isDonner ? 2.25 : 1.9} />
              {active && <span className="text-xs font-semibold">{tab.name}</span>}

              {badge > 0 && !active && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-[10px] bg-[#0A5C46] dark:bg-[#10B981] px-1 text-[10px] font-bold text-white dark:text-[#07241B]">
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
