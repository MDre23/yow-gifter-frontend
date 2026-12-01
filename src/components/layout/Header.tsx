"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Barre unique : logo + nav + actions */}
        <div className="h-16 flex items-center justify-between gap-4">
          
          {/* Logo */}
          <Link href="/" className="inline-flex items-center gap-2.5 group shrink-0">
            <img
              src="/images/logo.png"
              alt="Logo Yow Gifter"
              className="h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            />
            <span className="font-bold text-emerald-700 text-xl tracking-tight">
              Yow Gifter
            </span>
          </Link>

          {/* Navigation Desktop (inline) */}
          <nav className="hidden md:flex items-center gap-1 flex-1 justify-center">
            <Link
              href="/"
              className="px-3 py-1.5 bg-emerald-600 text-white text-sm font-semibold rounded-full whitespace-nowrap"
            >
              Accueil
            </Link>
            <Link
              href="#dons-disponibles"
              className="px-3 py-1.5 text-sm font-semibold text-slate-600 hover:bg-emerald-50 rounded-full whitespace-nowrap"
            >
              Dons disponibles
            </Link>
            <Link
              href="#comment-ca-marche"
              className="px-3 py-1.5 text-sm font-semibold text-slate-600 hover:bg-emerald-50 rounded-full whitespace-nowrap"
            >
              Comment ça marche
            </Link>
          </nav>

          {/* Bouton Menu Mobile */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 cursor-pointer"
            aria-label="Menu"
          >
            {isOpen ? (
              <span className="text-2xl font-light">×</span>
            ) : (
              <span className="text-xl">☰</span>
            )}
          </button>

          {/* Actions Desktop */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <Link
              href="/auth"
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-4 py-2.5 rounded-lg font-semibold transition-all shadow-xs whitespace-nowrap"
            >
              Donner un objet
            </Link>
            <Link
              href="/auth"
              className="text-emerald-800 hover:bg-emerald-50 text-sm px-3 py-2 rounded-lg transition-colors font-medium whitespace-nowrap"
            >
              Se connecter
            </Link>
          </div>
        </div>
      </div>

      {/* ===== MENU MOBILE ===== */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100">
          <div className="px-4 py-4 flex flex-col gap-1">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="px-4 py-3 rounded-lg text-sm font-semibold bg-emerald-50 text-emerald-700"
            >
              Accueil
            </Link>
            <Link
              href="#dons-disponibles"
              onClick={() => setIsOpen(false)}
              className="px-4 py-3 rounded-lg text-sm text-slate-700 hover:bg-slate-50"
            >
              Dons disponibles
            </Link>
            <Link
              href="#comment-ca-marche"
              onClick={() => setIsOpen(false)}
              className="px-4 py-3 rounded-lg text-sm text-slate-700 hover:bg-slate-50"
            >
              Comment ça marche
            </Link>

            <div className="border-t border-slate-100 my-3"></div>

            <Link
              href="/auth"
              onClick={() => setIsOpen(false)}
              className="block text-center bg-emerald-600 text-white text-sm font-semibold px-4 py-3 rounded-lg"
            >
              Donner un objet
            </Link>
            <Link
              href="/auth"
              onClick={() => setIsOpen(false)}
              className="block text-center text-emerald-800 text-sm font-medium px-4 py-3 rounded-lg hover:bg-emerald-50"
            >
              Se connecter
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}