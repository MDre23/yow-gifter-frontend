"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import SantaHat from "@/components/ui/SantaHat";
import AccessibilityControls from "@/components/layout/AccessibilityControls";
import { useUiPreferences } from "@/providers";
import { Menu, X, Home, Gift, HelpCircle, PlusCircle, LogIn } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { lang } = useUiPreferences();

  const labels =
    lang === "fr"
      ? {
          home: "Accueil",
          available: "Dons disponibles",
          howItWorks: "Comment ça marche",
          login: "Se connecter",
          give: "Donner",
          giveItem: "Donner un objet",
        }
      : {
          home: "Home",
          available: "Available items",
          howItWorks: "How it works",
          login: "Sign in",
          give: "Give",
          giveItem: "Give an item",
        };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FFFFFF]/95 dark:bg-[#0B0E0D]/95 backdrop-blur-xl border-b border-[#E5E7E6] dark:border-[#262F2B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="inline-flex items-center gap-2.5 group shrink-0">
            <span className="w-9 h-9 rounded-[10px] bg-[#EFF5F1] dark:bg-white p-1 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
              <Image
                src="/images/logo.png"
                alt="Logo Yow Gifter"
                width={32}
                height={32}
                className="w-full h-full object-contain"
              />
            </span>
            <span className="relative font-heading font-bold text-[#111312] dark:text-[#F1F4F2] text-lg tracking-tight">
              Yow Gifter
              <SantaHat />
            </span>
          </Link>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center gap-6 h-full justify-center">
            <Link
              href="/"
              className="h-full inline-flex items-center gap-2 text-sm font-medium text-[#111312] dark:text-[#F1F4F2] border-b-2 border-[#0A5C46] dark:border-[#10B981] whitespace-nowrap"
            >
              <Home className="w-4 h-4 text-[#0A5C46] dark:text-[#10B981]" />
              <span>{labels.home}</span>
            </Link>
            <Link
              href="#dons-disponibles"
              className="h-full inline-flex items-center gap-2 text-sm font-medium text-[#5A615E] dark:text-[#A1ABA6] hover:text-[#111312] dark:hover:text-[#F1F4F2] border-b-2 border-transparent transition-colors whitespace-nowrap"
            >
              <Gift className="w-4 h-4" />
              <span>{labels.available}</span>
            </Link>
            <Link
              href="#comment-ca-marche"
              className="h-full inline-flex items-center gap-2 text-sm font-medium text-[#5A615E] dark:text-[#A1ABA6] hover:text-[#111312] dark:hover:text-[#F1F4F2] border-b-2 border-transparent transition-colors whitespace-nowrap"
            >
              <HelpCircle className="w-4 h-4" />
              <span>{labels.howItWorks}</span>
            </Link>
          </nav>

          {/* Actions Desktop */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <AccessibilityControls />
            <Link
              href="/auth"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-[12px] text-sm font-medium text-[#111312] dark:text-[#F1F4F2] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F] transition-colors whitespace-nowrap"
            >
              <LogIn className="w-4 h-4" />
              <span>{labels.login}</span>
            </Link>
            <Link
              href="/auth"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-[12px] text-sm font-semibold bg-[#0A5C46] hover:bg-[#084B39] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07241B] transition-colors whitespace-nowrap"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{labels.give}</span>
            </Link>
          </div>

          {/* Contrôles + Bouton Menu Mobile */}
          <div className="flex md:hidden items-center gap-1 shrink-0">
            <AccessibilityControls />
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="h-9 w-9 flex items-center justify-center rounded-[10px] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F] cursor-pointer text-[#111312] dark:text-[#F1F4F2]"
              aria-label="Menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu Mobile */}
      {isOpen && (
        <div className="md:hidden bg-[#FFFFFF] dark:bg-[#141917] border-t border-[#E5E7E6] dark:border-[#262F2B]">
          <div className="px-4 py-4 flex flex-col gap-1.5">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-[12px] text-sm font-medium bg-[#EFF5F1] dark:bg-[#0F1915] text-[#0A5C46] dark:text-[#10B981]"
            >
              <Home className="w-4 h-4" />
              <span>{labels.home}</span>
            </Link>
            <Link
              href="#dons-disponibles"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-[12px] text-sm font-medium text-[#5A615E] dark:text-[#A1ABA6] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F]"
            >
              <Gift className="w-4 h-4" />
              <span>{labels.available}</span>
            </Link>
            <Link
              href="#comment-ca-marche"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-[12px] text-sm font-medium text-[#5A615E] dark:text-[#A1ABA6] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F]"
            >
              <HelpCircle className="w-4 h-4" />
              <span>{labels.howItWorks}</span>
            </Link>

            <div className="border-t border-[#E5E7E6] dark:border-[#262F2B] my-2" />

            <Link
              href="/auth"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 bg-[#0A5C46] hover:bg-[#084B39] dark:bg-[#10B981] text-white dark:text-[#07241B] text-sm font-semibold px-4 py-2.5 rounded-[12px]"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{labels.giveItem}</span>
            </Link>
            <Link
              href="/auth"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 text-[#111312] dark:text-[#F1F4F2] text-sm font-medium px-4 py-2.5 rounded-[12px] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F]"
            >
              <LogIn className="w-4 h-4" />
              <span>{labels.login}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
