"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Search, Compass, ClipboardList, MessageSquare, PlusCircle } from "lucide-react";
import { ApiError } from "@/services/api";
import { authService } from "@/services/auth.service";
import { conversationService } from "@/services/conversation.service";

export default function AppHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [currentUser, setCurrentUser] = useState<{ name: string; location: string }>({
    name: "Mon Compte",
    location: "Yaoundé",
  });
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const pathname = usePathname();
  const router = useRouter();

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
      if (storedName) {
        setCurrentUser({ name: storedName, location: "Yaoundé" });
      }

      authService.getMe().then((me) => {
        if (me) {
          setCurrentUser({
            name: `${me.firstName} ${me.lastName ? me.lastName[0] + "." : ""}`,
            location: me.neighborhood || me.city || "Yaoundé",
          });
        }
      }).catch((err: unknown) => {
        if (err instanceof ApiError && (err.status === 401 || err.status === 403)) {
          authService.logout();
          router.replace("/auth");
        }
      });

      conversationService.getMyConversations().then((convs) => {
        if (convs && Array.isArray(convs)) setUnreadCount(convs.length);
      }).catch(() => {});
    }
  }, [router]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/explorer?q=${encodeURIComponent(search.trim())}`);
    } else {
      router.push(`/explorer`);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-[0_1px_8px_rgba(0,0,0,0.03)]">
      <div className="h-20 max-w-[1280px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-4">
        
        {/* Logo */}
        <div className="flex items-center gap-4 shrink-0">
          <Link href="/explorer" className="flex items-center gap-2.5 group">
          <Image
  src="/images/logo.png"
  alt="Logo Yow Gifter"
  width={120}
  height={40}
  className="h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
/>
            <span className="font-medium text-[#004e3e] text-xl tracking-tight leading-none hidden sm:inline">
              Yow Gifter
            </span>
          </Link>
        </div>

        {/* Barre de recherche centrale */}
        <div className="flex-1 max-w-md hidden md:block mx-4">
          <form onSubmit={handleSearch} className="relative flex items-center">
            <Search className="w-4 h-4 absolute left-3.5 text-slate-400 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un objet, livre, vêtement..."
              className="w-full h-11 pl-10 pr-4 rounded-full bg-[#eaf6f4] text-slate-800 placeholder:text-slate-500 text-sm transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#004e3e]/20"
            />
          </form>
        </div>

        {/* Navigation & Actions Desktop */}
        <div className="flex items-center gap-3 shrink-0">
          <nav className="hidden xl:flex items-center gap-1">
            <Link
              href="/explorer"
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${
                pathname === "/explorer"
                  ? "bg-[#0d6854] text-white"
                  : "text-slate-700 hover:text-[#004e3e] hover:bg-slate-100"
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>Explorer</span>
            </Link>

            <Link
              href="/profil"
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${
                pathname === "/profil"
                  ? "bg-[#0d6854] text-white"
                  : "text-slate-700 hover:text-[#004e3e] hover:bg-slate-100"
              }`}
            >
              <ClipboardList className="w-4 h-4" />
              <span>Mes demandes</span>
            </Link>

            <Link
              href="/messages"
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 ${
                pathname === "/messages"
                  ? "bg-[#0d6854] text-white"
                  : "text-slate-700 hover:text-[#004e3e] hover:bg-slate-100"
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Messages</span>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-[#006a6a] text-white text-xs font-medium leading-none">
                  {unreadCount}
                </span>
              )}
            </Link>
          </nav>

          {/* Bouton Donner un objet */}
          <Link
            href="/donner"
            className="h-11 px-5 rounded-full bg-[#004e3e] hover:bg-[#0d6854] text-white font-medium text-sm transition-all flex items-center gap-2 shadow-[0_2px_8px_rgba(13,104,84,0.16)] shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Donner</span>
          </Link>

          {/* Chip Profil Utilisateur Dynamique */}
          <Link
            href="/profil/modifier"
            className="flex items-center gap-2.5 pl-2 hover:opacity-85 transition-opacity"
            title="Mon profil & Paramètres"
          >
            <div className="w-9 h-9 rounded-full bg-[#004e3e] flex items-center justify-center text-white shrink-0 shadow-xs font-medium text-xs">
              {currentUser.name ? currentUser.name.slice(0, 2).toUpperCase() : "YG"}
            </div>
            <div className="hidden lg:flex flex-col text-left">
              <span className="text-xs font-medium text-slate-900 leading-tight">
                {currentUser.name}
              </span>
              <span className="text-[11px] text-slate-500 leading-tight">
                {currentUser.location}
              </span>
            </div>
          </Link>

          {/* Menu Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="xl:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 cursor-pointer"
            aria-label="Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {isOpen && (
        <div className="xl:hidden bg-white border-t border-slate-100 shadow-lg px-4 py-4 space-y-2 animate-in slide-in-from-top-2">
          {/* Recherche mobile */}
          <form onSubmit={handleSearch} className="relative mb-3">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un objet..."
              className="w-full h-10 pl-9 pr-4 rounded-full bg-slate-100 text-sm focus:outline-none"
            />
          </form>

          <Link
            href="/explorer"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Compass className="w-5 h-5 text-slate-500" />
            <span>Explorer</span>
          </Link>
          <Link
            href="/profil"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <ClipboardList className="w-5 h-5 text-slate-500" />
            <span>Mes demandes</span>
          </Link>
          <Link
            href="/messages"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <div className="flex items-center gap-3">
              <MessageSquare className="w-5 h-5 text-slate-500" />
              <span>Messages</span>
            </div>
            {unreadCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-[#006a6a] text-white text-xs font-medium">
                {unreadCount}
              </span>
            )}
          </Link>
          <Link
            href="/donner"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-2 bg-[#004e3e] text-white text-sm font-medium px-4 py-3 rounded-xl shadow-xs"
          >
            <PlusCircle className="w-5 h-5" />
            <span>Donner un objet</span>
          </Link>
        </div>
      )}
    </header>
  );
}