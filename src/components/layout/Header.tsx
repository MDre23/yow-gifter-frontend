"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import SantaHat from "@/components/ui/SantaHat";
import { Menu, X, Home, Gift, HelpCircle, PlusCircle, LogIn } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Barre unique : logo + nav + actions */}
        <div className="h-16 flex items-center justify-between gap-4">
          
          {/* Logo */}
          <Link href="/" className="inline-flex items-center gap-2.5 group shrink-0">
          <Image
  src="/images/logo.png"
  alt="Logo Yow Gifter"
  width={120}
  height={40}
  className="h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
/>
            <span className="relative font-medium text-emerald-700 text-xl tracking-tight hidden sm:inline">
              Yow Gifter
              <SantaHat />
            </span>
          </Link>

          {/* Navigation Desktop (inline) */}
          <nav className="hidden md:flex items-center gap-1 flex-1 justify-center">
            <Link
              href="/"
              className="px-3 py-1.5 bg-emerald-600 text-white text-sm font-medium rounded-full whitespace-nowrap flex items-center gap-2"
            >
              <Home className="w-4 h-4" />
              Accueil
            </Link>
            <Link
              href="#dons-disponibles"
              className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-emerald-50 rounded-full whitespace-nowrap flex items-center gap-2"
            >
              <Gift className="w-4 h-4" />
              Dons disponibles
            </Link>
            <Link
              href="#comment-ca-marche"
              className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-emerald-50 rounded-full whitespace-nowrap flex items-center gap-2"
            >
              <HelpCircle className="w-4 h-4" />
              Comment ça marche
            </Link>
          </nav>

          {/* Bouton Menu Mobile */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 cursor-pointer text-slate-700"
            aria-label="Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Actions Desktop */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <Link
              href="/auth"
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-4 py-2.5 rounded-lg font-medium transition-all shadow-xs whitespace-nowrap flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4" />
              Donner un objet
            </Link>
            <Link
              href="/auth"
              className="text-emerald-800 hover:bg-emerald-50 text-sm px-3 py-2 rounded-lg transition-colors font-medium whitespace-nowrap flex items-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              Se connecter
            </Link>
          </div>
        </div>
      </div>

      {/* ===== MENU MOBILE ===== */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100">
          <div className="px-4 py-4 flex flex-col gap-2">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium bg-emerald-50 text-emerald-700"
            >
              <Home className="w-5 h-5" />
              <span>Accueil</span>
            </Link>
            <Link
              href="#dons-disponibles"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <Gift className="w-5 h-5 text-slate-500" />
              <span>Dons disponibles</span>
            </Link>
            <Link
              href="#comment-ca-marche"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <HelpCircle className="w-5 h-5 text-slate-500" />
              <span>Comment ça marche</span>
            </Link>

            <div className="border-t border-slate-100 my-2"></div>

            <Link
              href="/auth"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 bg-emerald-600 text-white text-sm font-medium px-4 py-3 rounded-lg"
            >
              <PlusCircle className="w-5 h-5" />
              <span>Donner un objet</span>
            </Link>
            <Link
              href="/auth"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 text-emerald-800 text-sm font-medium px-4 py-3 rounded-lg hover:bg-emerald-50"
            >
              <LogIn className="w-5 h-5" />
              <span>Se connecter</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}