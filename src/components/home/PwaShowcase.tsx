"use client";

import Image from "next/image";
import { Check, Compass, CalendarCheck, Plus, MessageSquare, User } from "lucide-react";
import PwaInstallButton from "@/components/ui/PwaInstallButton";
import { useUiPreferences } from "@/providers";

export default function PwaShowcase() {
  const { lang } = useUiPreferences();

  const bullets =
    lang === "fr"
      ? [
          "Léger et rapide sur mobile",
          "Accès hors ligne intégré",
          "Aucune boutique requise",
        ]
      : [
          "Light and fast on mobile",
          "Built-in offline access",
          "No app store required",
        ];

  return (
    <section className="py-16 lg:py-20 bg-[#FAFAFA] dark:bg-[#0B0E0D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Mockup téléphone fidèle à la capture */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-[290px] rounded-[28px] border-[6px] border-[#1B221F] bg-[#FFFFFF] dark:bg-[#141917] shadow-2xl overflow-hidden">
              {/* Notch + barre */}
              <div className="pt-2.5 pb-2 px-4 flex items-center justify-between border-b border-[#E5E7E6] dark:border-[#262F2B]">
                <div className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-[6px] bg-[#EFF5F1] dark:bg-white p-0.5 flex items-center justify-center">
                    <Image
                      src="/images/logo.png"
                      alt="Yow Gifter"
                      width={16}
                      height={16}
                      className="w-full h-full object-contain"
                    />
                  </span>
                  <span className="text-xs font-bold text-[#111312] dark:text-[#F1F4F2]">
                    Yow Gifter
                  </span>
                </div>
                <span className="text-[11px] text-[#5A615E] dark:text-[#A1ABA6]">Yaoundé</span>
              </div>

              {/* Aperçu cartes */}
              <div className="p-3 space-y-3">
                <div>
                  <div className="relative aspect-[16/10] rounded-[12px] overflow-hidden bg-[#F2F3F2] dark:bg-[#1B221F]">
                    <Image
                      src="/images/imgf_objets.png"
                      alt="Aperçu don"
                      fill
                      sizes="260px"
                      className="object-cover"
                    />
                  </div>
                  <p className="text-xs font-semibold text-[#111312] dark:text-[#F1F4F2] mt-1.5 truncate">
                    {lang === "fr" ? "Objets du quotidien" : "Everyday items"}
                  </p>
                  <p className="text-[11px] text-[#5A615E] dark:text-[#A1ABA6]">
                    Melen · {lang === "fr" ? "Disponible" : "Available"}
                  </p>
                </div>

                <div>
                  <div className="relative aspect-[16/10] rounded-[12px] overflow-hidden bg-[#F2F3F2] dark:bg-[#1B221F]">
                    <Image
                      src="/images/imgf.png"
                      alt="Aperçu partage"
                      fill
                      sizes="260px"
                      className="object-cover"
                    />
                  </div>
                  <p className="text-xs font-semibold text-[#111312] dark:text-[#F1F4F2] mt-1.5 truncate">
                    {lang === "fr" ? "Entraide de quartier" : "Neighborhood mutual aid"}
                  </p>
                  <p className="text-[11px] text-[#5A615E] dark:text-[#A1ABA6]">
                    Bastos · {lang === "fr" ? "Disponible" : "Available"}
                  </p>
                </div>
              </div>

              {/* Barre basse simulée */}
              <div className="px-4 py-2.5 border-t border-[#E5E7E6] dark:border-[#262F2B] flex items-center justify-between text-[#5A615E] dark:text-[#A1ABA6]">
                <Compass className="w-4 h-4 text-[#0A5C46] dark:text-[#10B981]" />
                <CalendarCheck className="w-4 h-4" />
                <span className="w-7 h-7 rounded-[10px] bg-[#0A5C46] dark:bg-[#10B981] text-white dark:text-[#07241B] flex items-center justify-center">
                  <Plus className="w-4 h-4" />
                </span>
                <MessageSquare className="w-4 h-4" />
                <User className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Texte + bouton PWA strictement ici */}
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#111312] dark:text-[#F1F4F2]">
              {lang === "fr" ? "Emportez Yow Gifter partout." : "Take Yow Gifter everywhere."}
            </h2>
            <p className="text-sm sm:text-base text-[#5A615E] dark:text-[#A1ABA6] max-w-lg leading-relaxed">
              {lang === "fr"
                ? "Installez l'application sur votre téléphone pour publier un don, recevoir vos alertes et consulter vos rendez-vous même hors ligne."
                : "Install the app on your phone to post items, get instant alerts, and check your meetings even offline."}
            </p>

            <ul className="space-y-2.5 pt-1">
              {bullets.map((b) => (
                <li
                  key={b}
                  className="flex items-center gap-2.5 text-sm text-[#111312] dark:text-[#F1F4F2]"
                >
                  <Check className="w-4 h-4 text-[#0A5C46] dark:text-[#10B981] shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <PwaInstallButton />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
