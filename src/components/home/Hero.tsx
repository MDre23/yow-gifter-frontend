"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { Heart, Compass } from "lucide-react";
import ChristmasDecorations from "./ChristmasDecorations";
import { useUiPreferences } from "@/providers";

export default function Hero() {
  const { lang, theme } = useUiPreferences();

  // --- LOGIQUE DE PROXIMITÉ ---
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

  // 🎨 APPLICATION DE TES COULEURS (Bouton principal rendu plus opaque)
  const isDark = theme === "dark";
  const primaryBaseColor = isDark ? "16, 185, 129" : "10, 92, 70"; 
  
  // On passe de 0.85 à 0.95 pour rendre le bouton beaucoup plus visible au repos
  const primaryOpacity = primaryActive ? 1 : 0.95 + primaryProximity * 0.05;
  const primaryGlow = primaryActive 
    ? `0 0 40px rgba(${primaryBaseColor}, 0.8)` 
    : `0 10px 30px rgba(${primaryBaseColor}, ${0.25 + primaryProximity * 0.3})`;

  const secondaryOpacity = secondaryActive ? 1 : 0.9 + secondaryProximity * 0.1;
  const secondaryGlow = secondaryActive 
    ? "0 0 28px rgba(255, 255, 255, 0.5)" 
    : `0 8px 24px rgba(255, 255, 255, ${secondaryProximity * 0.2})`;

  const t =
    lang === "fr"
      ? {
          titleStart: "Vos placards débordent ?",
          titleAccent: "Faites un heureux à côté de chez vous",
          subtitle: "Ce téléphone, ce livre ou ces vêtements qui dorment chez vous peuvent dépanner un étudiant ou servir à une famille de votre quartier dès aujourd'hui.",
          ctaGive: "Donner un objet",
          ctaExplore: "Explorer les dons",
        }
      : {
          titleStart: "Closets overflowing?",
          titleAccent: "Make a neighbor's day",
          subtitle: "That phone, book, or those clothes gathering dust at home can help a student or serve a family in your neighborhood today.",
          ctaGive: "Give an item",
          ctaExplore: "Explore items",
        };

  return (
    <div className="relative">
      <section 
        onMouseMove={handleMouseMove} 
        onMouseLeave={handleMouseLeave} 
        className="relative overflow-hidden bg-[#07241B] text-[#F1F4F2] pt-24 pb-20 sm:pt-32 sm:pb-32"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/imgHero.png"
            alt="Objets à partager"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#104e3bcc] via-[#104e3bb2] to-[#6EC484]/30" />
        </div>

        <ChristmasDecorations />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-11 space-y-6">
              
              {/* Titre sans le kicker */}
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08] text-white">
                {t.titleStart}{" "}
                <span className="text-[#9BE564] block sm:inline mt-2 sm:mt-0">
                  {t.titleAccent}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#f1F4f2]/85 max-w-xl leading-relaxed">
                {t.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-6">
                {/* BOUTON PRIMAIRE PLUS VISIBLE */}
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
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-[14px] text-white dark:text-[#07241B] text-base sm:text-lg font-bold transition-[transform,filter] duration-150 backdrop-blur-md border-2 border-white/20 ring-2 ring-black/5"
                >
                  <Heart className="w-5 h-5" />
                  <span>{t.ctaGive}</span>
                </Link>

                {/* BOUTON SECONDAIRE */}
                <Link
                  ref={secondaryBtnRef}
                  href="/explorer"
                  onMouseDown={() => setSecondaryActive(true)}
                  onMouseUp={() => setSecondaryActive(false)}
                  onMouseLeave={() => setSecondaryActive(false)}
                  style={{
                    backgroundColor: `rgba(255, 255, 255, ${secondaryOpacity})`,
                    boxShadow: secondaryGlow,
                    transform: secondaryActive ? "scale(0.98)" : `translateY(${-secondaryProximity * 3}px) scale(${1 + secondaryProximity * 0.03})`,
                  }}
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-[14px] text-[#111312] text-sm sm:text-base font-semibold transition-[transform,filter] duration-150 backdrop-blur-md border border-transparent"
                >
                  <Compass className="w-4 h-4" />
                  <span>{t.ctaExplore}</span>
                </Link>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}