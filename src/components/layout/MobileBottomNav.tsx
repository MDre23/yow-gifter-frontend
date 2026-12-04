"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, ClipboardList, MessageSquare, User, PlusCircle } from "lucide-react";

export default function MobileBottomNav() {
  const pathname = usePathname();

  const tabs = [
    { name: "Explorer", href: "/explorer", icon: Compass },
    { name: "Demandes", href: "/profil", icon: ClipboardList },
    { name: "Messages", href: "/messages", icon: MessageSquare },
    { name: "Profil", href: "/profil/modifier", icon: User },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-lg border-t border-slate-200/80 pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-end justify-around h-16 px-2">
        {tabs.slice(0, 2).map((tab) => {
          const isActive = pathname === tab.href || (tab.href !== "/explorer" && pathname.startsWith(tab.href));
          const Icon = tab.icon;
          return (
            <Link
              key={tab.name}
              href={tab.href}
              className={`flex flex-col items-center justify-center gap-1 w-16 h-full pb-2 transition-colors ${
                isActive ? "text-[#004e3e]" : "text-slate-400"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "stroke-[2.5px]" : "stroke-2"}`} />
              <span className={`text-[10px] ${isActive ? "font-semibold" : "font-medium"}`}>{tab.name}</span>
            </Link>
          );
        })}

        {/* Bouton d'action central flottant */}
        <Link
          href="/donner"
          className="flex items-center justify-center w-14 h-14 -mb-6 rounded-full bg-[#004e3e] text-white shadow-lg shadow-[#004e3e]/40 active:scale-95 transition-transform"
          aria-label="Donner un objet"
        >
          <PlusCircle className="w-7 h-7" />
        </Link>

        {tabs.slice(2).map((tab) => {
          const isActive = pathname === tab.href || pathname.startsWith(tab.href);
          const Icon = tab.icon;
          return (
            <Link
              key={tab.name}
              href={tab.href}
              className={`flex flex-col items-center justify-center gap-1 w-16 h-full pb-2 transition-colors ${
                isActive ? "text-[#004e3e]" : "text-slate-400"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "stroke-[2.5px]" : "stroke-2"}`} />
              <span className={`text-[10px] ${isActive ? "font-semibold" : "font-medium"}`}>{tab.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}