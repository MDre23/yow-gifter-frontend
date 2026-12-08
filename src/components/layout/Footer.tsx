"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Heart, MapPin } from "lucide-react";
import { useUiPreferences } from "@/providers";

export default function Footer() {
  const pathname = usePathname();
  const { lang } = useUiPreferences();

  const isLanding = pathname === "/";

  if (!isLanding) {
    return (
      <footer className="hidden md:block w-full bg-[#FAFAFA] dark:bg-[#0B0E0D] border-t border-[#E5E7E6] dark:border-[#262F2B] mt-12 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs text-[#5A615E] dark:text-[#A1ABA6]">
          <p>
            © 2026 Yow Gifter ·{" "}
            {lang === "fr" ? "Don libre & réemploi · 0 FCFA" : "Free giving & reuse · 0 FCFA"}
          </p>
        </div>
      </footer>
    );
  }

  const copy =
    lang === "fr"
      ? {
          tagline:
            "Plateforme citoyenne de don d'objets et d'entraide locale, 100% gratuite et respectueuse de la vie privée.",
          navTitle: "NAVIGATION",
          explore: "Explorer",
          available: "Dons disponibles",
          howItWorks: "Comment ça marche",
          login: "Se connecter",
          catTitle: "CATÉGORIES",
          categories: ["Livres", "Vêtements", "Mobilier", "Informatique", "Maison"],
          communityTitle: "COMMUNAUTÉ",
          communityText: "Partagez un objet utile avec un voisin dès aujourd'hui.",
          cta: "Donner un objet",
          copyright: "© 2026 Yow Gifter · Don libre & réemploi · 0 FCFA",
        }
      : {
          tagline:
            "Community platform for free item sharing and local mutual aid, 100% free and privacy-respecting.",
          navTitle: "NAVIGATION",
          explore: "Explore",
          available: "Available items",
          howItWorks: "How it works",
          login: "Sign in",
          catTitle: "CATEGORIES",
          categories: ["Livres", "Vêtements", "Mobilier", "Informatique", "Maison"],
          communityTitle: "COMMUNITY",
          communityText: "Share a useful item with a neighbor today.",
          cta: "Give an item",
          copyright: "© 2026 Yow Gifter · Free giving & reuse · 0 FCFA",
        };

  return (
    <footer className="w-full bg-[#07241B] text-[#F1F4F2] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Marque */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-[10px] bg-white p-1 flex items-center justify-center shrink-0">
                <Image
                  src="/images/logo.png"
                  alt="Logo Yow Gifter"
                  width={28}
                  height={28}
                  className="w-full h-full object-contain"
                />
              </span>
              <span className="font-heading font-bold text-base tracking-tight text-white">
                Yow Gifter
              </span>
            </Link>
            <p className="text-sm text-[#A1ABA6] leading-relaxed max-w-xs">{copy.tagline}</p>
            <div className="flex items-center gap-2 text-xs text-[#9BE564]">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>Yaoundé · Douala · Buea · Bafoussam</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wider text-white/90">{copy.navTitle}</p>
            <ul className="space-y-2 text-sm text-[#A1ABA6]">
              <li>
                <Link href="/explorer" className="hover:text-white transition-colors">
                  {copy.explore}
                </Link>
              </li>
              <li>
                <Link href="#dons-disponibles" className="hover:text-white transition-colors">
                  {copy.available}
                </Link>
              </li>
              <li>
                <Link href="#comment-ca-marche" className="hover:text-white transition-colors">
                  {copy.howItWorks}
                </Link>
              </li>
              <li>
                <Link href="/auth" className="hover:text-white transition-colors">
                  {copy.login}
                </Link>
              </li>
            </ul>
          </div>

          {/* Catégories */}
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wider text-white/90">{copy.catTitle}</p>
            <ul className="space-y-2 text-sm text-[#A1ABA6]">
              {copy.categories.map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/explorer?category=${encodeURIComponent(cat)}`}
                    className="hover:text-white transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Communauté */}
          <div className="space-y-4">
            <p className="text-xs font-semibold tracking-wider text-white/90">
              {copy.communityTitle}
            </p>
            <p className="text-sm text-[#A1ABA6] leading-relaxed">{copy.communityText}</p>
            <Link
              href="/auth"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[12px] bg-[#0A5C46] hover:bg-[#084B39] text-white text-sm font-medium transition-colors"
            >
              <Heart className="w-4 h-4" />
              <span>{copy.cta}</span>
            </Link>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#A1ABA6]">
          <p>{copy.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
