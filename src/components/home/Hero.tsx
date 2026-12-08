"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Heart,
  Compass,
  Search,
  MapPin,
  ArrowRight,
  Snowflake,
} from "lucide-react";
import ChristmasDecorations from "./ChristmasDecorations";
import { isChristmasSeason } from "@/lib/season";
import { useUiPreferences } from "@/providers";

const CITIES = ["Yaoundé", "Douala", "Buea", "Bafoussam"];

export default function Hero() {
  const router = useRouter();
  const { lang, theme } = useUiPreferences(); // 👈 Ajout de 'theme' pour adapter les couleurs
  const [searchMode, setSearchMode] = useState<"find" | "give">("find");
  const [searchCategory, setSearchCategory] = useState("all");
  const [searchCity, setSearchCity] = useState("all");
  const christmas = isChristmasSeason();

  // --- LOGIQUE DE PROXIMITÉ (RESTAURÉE) ---
  const primaryBtnRef = useRef<HTMLAnchorElement>(null);
  const secondaryBtnRef = useRef<HTMLAnchorElement>(null);

  const [primaryProximity, setPrimaryProximity] = useState(0);
  const [secondaryProximity, setSecondaryProximity] = useState(0);
  const [primaryActive, setPrimaryActive] = useState(false);
  const [secondaryActive, setSecondaryActive] = useState(false);

  const calculateProximity = (e: React.MouseEvent<HTMLElement>, element: HTMLElement | null) => {
    if (!element) return 0;
    const rect = element.getBoundingClientRect();
    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;
    const distance = Math.hypot(e.clientX - btnCenterX, e.clientY - btnCenterY);
    const maxDistance = 260;
    return Math.max(0, Math.min(1, 1 - distance / maxDistance));
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    setPrimaryProximity(calculateProximity(e, primaryBtnRef.current));
    setSecondaryProximity(calculateProximity(e, secondaryBtnRef.current));
  };

  const handleMouseLeave = () => {
    setPrimaryProximity(0);
    setSecondaryProximity(0);
    setPrimaryActive(false);
    setSecondaryActive(false);
  };

  // 🎨 APPLICATION DE TES NOUVELLES COULEURS DANS L'EFFET DE PROXIMITÉ
  const isDark = theme === "dark";
  
  // Bouton Primaire : #0A5C46 (light) / #10B981 (dark)
  const primaryBaseColor = isDark ? "16, 185, 129" : "10, 92, 70"; 
  const primaryOpacity = primaryActive ? 1 : 0.85 + primaryProximity * 0.15;
  const primaryGlow = primaryActive 
    ? `0 0 32px rgba(${primaryBaseColor}, 0.5)` 
    : `0 8px 25px rgba(${primaryBaseColor}, ${0.1 + primaryProximity * 0.3})`;

  // Bouton Secondaire : #FFFFFF (blanc dans les deux modes selon ton code)
  const secondaryOpacity = secondaryActive ? 1 : 0.9 + secondaryProximity * 0.1;
  const secondaryGlow = secondaryActive 
    ? "0 0 28px rgba(255, 255, 255, 0.5)" 
    : `0 8px 24px rgba(255, 255, 255, ${secondaryProximity * 0.2})`;
  // -----------------------------------------

  const t =
    lang === "fr"
      ? {
          season: "Joyeuses fêtes · Entraide locale",
          normalKicker: "Entraide locale · 100% gratuit",
          titleStart: "Ensemble, donnons une",
          titleAccent: "seconde vie",
          subtitle: "Chaque objet oublié chez vous peut illuminer le quotidien d'un voisin, d'un étudiant ou d'une famille près de chez vous.",
          ctaGive: "Donner un objet",
          ctaExplore: "Explorer les dons",
          community: "Rejoignez +850 voisins solidaires au Cameroun",
          tabFind: "Trouver un don",
          tabGive: "Offrir un objet",
          catLabel: "Catégorie",
          allCats: "Tous",
          cityLabel: "Ville",
          allCities: "Toutes les villes",
          exploreBtn: "Explorer",
          giveNowBtn: "Publier un don",
          searchHint: "Des échanges respectueux, attribués par ordre d'arrivée.",
        }
      : {
          season: "Happy holidays · Share near you",
          normalKicker: "Local mutual aid · 100% free",
          titleStart: "Together, give objects a",
          titleAccent: "second life",
          subtitle: "Every unused item at home can brighten the day of a neighbor, student, or family right in your community.",
          ctaGive: "Give an item",
          ctaExplore: "Explore items",
          community: "Join 850+ caring neighbors across Cameroon",
          tabFind: "Find an item",
          tabGive: "Give an item",
          catLabel: "Category",
          allCats: "All",
          cityLabel: "City",
          allCities: "All cities",
          exploreBtn: "Explore",
          giveNowBtn: "Post an item",
          searchHint: "Respectful exchanges, assigned first come, first served.",
        };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchMode === "give") {
      router.push("/auth");
      return;
    }
    const params = new URLSearchParams();
    if (searchCategory !== "all") params.set("category", searchCategory);
    if (searchCity !== "all") params.set("city", searchCity);
    const qs = params.toString();
    router.push(qs ? `/explorer?${qs}` : "/explorer");
  };

  return (
    <div className="relative">
      <section 
        onMouseMove={handleMouseMove} 
        onMouseLeave={handleMouseLeave} 
        className="relative overflow-hidden bg-[#07241B] text-[#F1F4F2] pt-24 pb-20 sm:pt-28 sm:pb-24"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/imgHero.png"
            alt="Objets à partager"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#256D56] via-[#2D7D63]/75 to-[#3A9450]/45

" />
        </div>

        <ChristmasDecorations />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-11 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#9BE564]">
                {christmas && <Snowflake className="w-3.5 h-3.5 shrink-0" />}
                <span>{christmas ? t.season : t.normalKicker}</span>
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight leading-[1.08] text-white">
                {t.titleStart}{" "}
                <span className="text-[#9BE564]">{t.titleAccent}</span>
              </h1>

              <p className="text-base sm:text-lg text-[#F1F4F2]/85 max-w-xl leading-relaxed">
                {t.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {/* BOUTON PRIMAIRE : Effet + Tes couleurs */}
                <Link
                  ref={primaryBtnRef}
                  href="/auth"
                  onMouseDown={() => setPrimaryActive(true)}
                  onMouseUp={() => setPrimaryActive(false)}
                  onMouseLeave={() => setPrimaryActive(false)}
                  style={{
                    backgroundColor: `rgba(${primaryBaseColor}, ${primaryOpacity})`,
                    boxShadow: primaryGlow,
                    transform: primaryActive ? "scale(0.98)" : `translateY(${-primaryProximity * 3}px) scale(${1 + primaryProximity * 0.03})`,
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[12px] text-white dark:text-[#07241B] text-sm font-semibold transition-[transform,filter] duration-150 backdrop-blur-md border border-white/10"
                >
                  <Heart className="w-4 h-4" />
                  <span>{t.ctaGive}</span>
                </Link>

                {/* BOUTON SECONDAIRE : Effet + Tes couleurs */}
                <Link
                  ref={secondaryBtnRef}
                  href="#dons-disponibles"
                  onMouseDown={() => setSecondaryActive(true)}
                  onMouseUp={() => setSecondaryActive(false)}
                  onMouseLeave={() => setSecondaryActive(false)}
                  style={{
                    backgroundColor: `rgba(255, 255, 255, ${secondaryOpacity})`,
                    boxShadow: secondaryGlow,
                    transform: secondaryActive ? "scale(0.98)" : `translateY(${-secondaryProximity * 3}px) scale(${1 + secondaryProximity * 0.03})`,
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[12px] text-[#111312] text-sm font-semibold transition-[transform,filter] duration-150 backdrop-blur-md border border-transparent"
                >
                  <Compass className="w-4 h-4" />
                  <span>{t.ctaExplore}</span>
                </Link>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <div className="flex -space-x-2">
                  {[
                    { init: "MK", cls: "bg-[#EFF5F1] text-[#0A5C46]" },
                    { init: "SF", cls: "bg-amber-100 text-amber-900" },
                    { init: "AN", cls: "bg-sky-100 text-sky-900" },
                    { init: "PB", cls: "bg-violet-100 text-violet-900" },
                  ].map((u) => (
                    <span
                      key={u.init}
                      className={`w-8 h-8 rounded-full border-2 border-[#07241B] flex items-center justify-center text-[11px] font-bold ${u.cls}`}
                    >
                      {u.init}
                    </span>
                  ))}
                </div>
                <span className="text-xs sm:text-sm text-[#F1F4F2]/80">{t.community}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Barre de recherche flottante (inchangée) */}
      <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 -mt-10">
        <form
          onSubmit={handleSearchSubmit}
          className="rounded-[20px] bg-[#FFFFFF] dark:bg-[#141917] border border-[#E5E7E6] dark:border-[#262F2B] p-4 sm:p-5 shadow-lg"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <button
              type="button"
              onClick={() => setSearchMode("find")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] text-xs font-semibold transition-colors cursor-pointer ${
                searchMode === "find"
                  ? "bg-[#EFF5F1] dark:bg-[#0F1915] text-[#0A5C46] dark:text-[#10B981]"
                  : "text-[#5A615E] dark:text-[#A1ABA6] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F]"
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span>{t.tabFind}</span>
            </button>
            <button
              type="button"
              onClick={() => setSearchMode("give")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] text-xs font-semibold transition-colors cursor-pointer ${
                searchMode === "give"
                  ? "bg-[#EFF5F1] dark:bg-[#0F1915] text-[#0A5C46] dark:text-[#10B981]"
                  : "text-[#5A615E] dark:text-[#A1ABA6] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F]"
              }`}
            >
              <Heart className="w-3.5 h-3.5" />
              <span>{t.tabGive}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
            <div className="sm:col-span-4">
              <label htmlFor="hero-category" className="block text-[11px] font-medium text-[#5A615E] dark:text-[#A1ABA6] mb-1">
                {t.catLabel}
              </label>
              <select
                id="hero-category"
                value={searchCategory}
                onChange={(e) => setSearchCategory(e.target.value)}
                className="w-full h-11 px-3 rounded-[12px] bg-[#FAFAFA] dark:bg-[#1B221F] border border-[#E5E7E6] dark:border-[#262F2B] text-sm text-[#111312] dark:text-[#F1F4F2] outline-none focus:border-[#0A5C46] dark:focus:border-[#10B981]"
              >
                <option value="all">{t.allCats}</option>
                <option value="Livres">Livres</option>
                <option value="Vêtements">Vêtements</option>
                <option value="Mobilier">Mobilier</option>
                <option value="Informatique">Informatique</option>
                <option value="Maison">Maison</option>
              </select>
            </div>

            <div className="sm:col-span-5">
              <label htmlFor="hero-city" className="block text-[11px] font-medium text-[#5A615E] dark:text-[#A1ABA6] mb-1">
                {t.cityLabel}
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-[#5A615E] dark:text-[#A1ABA6] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  id="hero-city"
                  value={searchCity}
                  onChange={(e) => setSearchCity(e.target.value)}
                  className="w-full h-11 pl-9 pr-3 rounded-[12px] bg-[#FAFAFA] dark:bg-[#1B221F] border border-[#E5E7E6] dark:border-[#262F2B] text-sm text-[#111312] dark:text-[#F1F4F2] outline-none focus:border-[#0A5C46] dark:focus:border-[#10B981]"
                >
                  <option value="all">{t.allCities}</option>
                  {CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="sm:col-span-3">
              <button
                type="submit"
                className="w-full h-11 px-4 rounded-[12px] bg-[#0A5C46] hover:bg-[#084B39] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07241B] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>{searchMode === "give" ? t.giveNowBtn : t.exploreBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <p className="mt-3 text-center text-xs text-[#5A615E] dark:text-[#A1ABA6]">
            {t.searchHint}
          </p>
        </form>
      </div>
    </div>
  );
}