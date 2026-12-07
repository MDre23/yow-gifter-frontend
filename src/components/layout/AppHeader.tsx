"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import {
  Menu, X, Search, Compass, ClipboardList, MessageSquare, CalendarCheck, PlusCircle,
} from "lucide-react";
import { ApiError } from "@/services/api";
import { authService } from "@/services/auth.service";
import { formatImageUrl } from "@/services/donation.service"; // NOUVEAU
import { useNotifications } from "@/providers";
import SantaHat from "@/components/ui/SantaHat";

export default function AppHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  // NOUVEAU : On ajoute avatarUrl dans l'état
  const [currentUser, setCurrentUser] = useState<{ name: string; location: string; avatarUrl?: string | null }>({ 
    name: "Mon Compte", 
    location: "Yaounde" 
  });
  
  const pathname = usePathname();
  const router = useRouter();
  const { unreadMessages, unreadAppointments } = useNotifications();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const isAuth = localStorage.getItem("yg_authenticated");
      const token = localStorage.getItem("yg_jwt");
      if (!isAuth || !token) {
        authService.logout();
        router.replace("/auth");
        return;
      }
      const storedName = localStorage.getItem("yg_username");
      if (storedName) setCurrentUser({ name: storedName, location: "Yaounde" });

      authService.getMe().then((me) => {
          if (me) setCurrentUser({
              name: `${me.firstName} ${me.lastName ? me.lastName[0] + "." : ""}`,
              location: me.neighborhood || me.city || "Yaounde",
              avatarUrl: me.avatarUrl, // NOUVEAU
          });
      }).catch((err: unknown) => {
          if (err instanceof ApiError && (err.status === 401 || err.status === 403)) {
            authService.logout();
            router.replace("/auth");
          }
      });
    }
  }, [router]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) router.push(`/explorer?q=${encodeURIComponent(search.trim())}`);
    else router.push(`/explorer`);
  };

  const NavLinkWithBadge = ({ href, label, Icon, badgeCount }: { href: string, label: string, Icon: any, badgeCount?: number }) => {
    const active = pathname === href || (href !== "/explorer" && pathname.startsWith(`${href}/`));
    return (
      <Link
        href={href}
        className={`relative flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
          active ? "bg-slate-100 text-[#004e3e]" : "text-slate-600 hover:bg-slate-50 hover:text-[#004e3e]"
        }`}
      >
        <Icon className="h-4 w-4" />
        <span>{label}</span>
        {badgeCount !== undefined && badgeCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-amber-400 px-1 text-[9px] font-bold text-amber-950">
            {badgeCount > 99 ? "99+" : badgeCount}
          </span>
        )}
      </Link>
    );
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200/60">
      <div className="h-16 max-w-[1280px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        
        <Link href="/explorer" className="flex items-center gap-2 shrink-0">
          <img src="/images/logo.png" alt="Logo Yow Gifter" width={32} height={32} className="h-8 w-8 object-contain" />
          <span className="relative font-semibold text-[#004e3e] text-lg tracking-tight">
            Yow Gifter
            <SantaHat />
          </span>
        </Link>

        <div className="flex-1 max-w-sm hidden md:block mx-4">
          <form onSubmit={handleSearch} className="relative flex items-center">
            <Search className="w-4 h-4 absolute left-3 text-slate-400 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher..."
              className="w-full h-9 pl-9 pr-3 rounded-lg bg-slate-100/70 border-none text-sm text-slate-800 placeholder:text-slate-500 focus:bg-white focus:ring-1 focus:ring-slate-300 transition-all"
            />
          </form>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          
          <nav className="hidden xl:flex items-center gap-1 mr-2">
            <NavLinkWithBadge href="/explorer" label="Explorer" Icon={Compass} />
            <NavLinkWithBadge href="/profil" label="Mes demandes" Icon={ClipboardList} />
            <NavLinkWithBadge href="/messages" label="Messages" Icon={MessageSquare} badgeCount={unreadMessages} />
            <NavLinkWithBadge href="/rendez-vous" label="Rendez-vous" Icon={CalendarCheck} badgeCount={unreadAppointments} />
          </nav>

          <div className="w-px h-6 bg-slate-200 mx-1 hidden xl:block"></div>

          <Link
            href="/donner"
            className="hidden md:flex h-9 px-4 rounded-lg bg-[#004e3e] hover:bg-[#0d6854] text-white font-medium text-sm transition-all items-center gap-2 shadow-sm ml-1"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Donner</span>
          </Link>

          <Link
            href="/profil/modifier"
            className="hidden md:flex items-center gap-2 ml-2 pl-2 border-l border-slate-200 hover:opacity-80 transition-opacity"
          >
            {/* NOUVEAU : Affichage de l'avatar */}
            <div className="w-8 h-8 rounded-full bg-[#eaf6f4] border border-[#004e3e]/20 flex items-center justify-center text-[#004e3e] font-bold text-xs overflow-hidden">
              {currentUser.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={formatImageUrl(currentUser.avatarUrl)} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                currentUser.name ? currentUser.name.slice(0, 2).toUpperCase() : "YG"
              )}
            </div>
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Menu"
            className="hidden md:block xl:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 ml-1 cursor-pointer"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="hidden md:block xl:hidden bg-white border-t border-slate-100 px-4 py-3 space-y-1 shadow-lg">
          <Link href="/explorer" onClick={() => setIsOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
            <Compass className="w-4 h-4 text-slate-400" /> Explorer
          </Link>
          <Link href="/profil" onClick={() => setIsOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
            <ClipboardList className="w-4 h-4 text-slate-400" /> Mes demandes
          </Link>
          <Link href="/messages" onClick={() => setIsOpen(false)} className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
            <div className="flex items-center gap-3"><MessageSquare className="w-4 h-4 text-slate-400" /> Messages</div>
            {unreadMessages > 0 && <span className="px-1.5 py-0.5 rounded-md bg-amber-400 text-amber-950 text-[10px] font-bold">{unreadMessages}</span>}
          </Link>
          <Link href="/rendez-vous" onClick={() => setIsOpen(false)} className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
            <div className="flex items-center gap-3"><CalendarCheck className="w-4 h-4 text-slate-400" /> Rendez-vous</div>
            {unreadAppointments > 0 && <span className="px-1.5 py-0.5 rounded-md bg-amber-400 text-amber-950 text-[10px] font-bold">{unreadAppointments}</span>}
          </Link>
          <div className="h-px bg-slate-100 my-2"></div>
          <Link href="/donner" onClick={() => setIsOpen(false)} className="flex items-center justify-center gap-2 bg-[#004e3e] text-white text-sm font-medium px-4 py-2.5 rounded-lg">
            <PlusCircle className="w-4 h-4" /> Donner un objet
          </Link>
        </div>
      )}
    </header>
  );
}