"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, Scale, MessageCircle, QrCode, ArrowRight } from "lucide-react";
import { useUiPreferences } from "@/providers";

export default function Manifesto() {
  const { lang } = useUiPreferences();

  const items =
    lang === "fr"
      ? [
          {
            icon: Heart,
            title: "100% gratuit",
            desc: "Aucun prix, aucune commission. Uniquement du don libre.",
          },
          {
            icon: Scale,
            title: "Équité totale",
            desc: "Attribution par ordre d'arrivée grâce à la file FIFO.",
          },
          {
            icon: MessageCircle,
            title: "Lien humain",
            desc: "Messagerie privée simple pour convenir du retrait.",
          },
          {
            icon: QrCode,
            title: "Remise sereine",
            desc: "Validation rapide par QR code lors de la rencontre.",
          },
        ]
      : [
          {
            icon: Heart,
            title: "100% free",
            desc: "No price tags, no fees. Pure community giving.",
          },
          {
            icon: Scale,
            title: "Fair queue",
            desc: "First come, first served through a transparent FIFO queue.",
          },
          {
            icon: MessageCircle,
            title: "Human connection",
            desc: "Simple private chat to arrange pickup safely.",
          },
          {
            icon: QrCode,
            title: "Verified handoff",
            desc: "Quick QR code confirmation when meeting in person.",
          },
        ];

  return (
    <section className="py-16 lg:py-20 bg-[#07241B] text-[#F1F4F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full rounded-[20px] overflow-hidden bg-[#083024]">
              <Image
                src="/images/imgf_objets.png"
                alt="Objets partagés entre voisins"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#9BE564]">
              {lang === "fr" ? "NOTRE MISSION" : "OUR MISSION"}
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white leading-tight">
              {lang === "fr" ? (
                <>
                  Agir avec cœur,{" "}
                  <span className="text-[#10B981]">partager près de chez soi</span>
                </>
              ) : (
                <>
                  Act with care,{" "}
                  <span className="text-[#10B981]">share right in your neighborhood</span>
                </>
              )}
            </h2>
            <p className="text-sm sm:text-base text-[#A1ABA6] leading-relaxed max-w-xl">
              {lang === "fr"
                ? "Yow Gifter rapproche les voisins autour d'un geste simple : transmettre ce qui ne sert plus plutôt que de le jeter, dans la dignité et la confiance."
                : "Yow Gifter brings neighbors together around a simple gesture: passing on what is no longer needed instead of throwing it away, with dignity and trust."}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-[10px] bg-white/5 border border-white/10 text-[#10B981] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                      <p className="text-xs text-[#A1ABA6] mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <Link
                href="#dons-disponibles"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[12px] bg-[#10B981] hover:bg-[#059669] text-[#07241B] text-sm font-semibold transition-colors"
              >
                <span>{lang === "fr" ? "Voir les dons disponibles" : "Browse available items"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
