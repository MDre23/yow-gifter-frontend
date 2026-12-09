"use client";

import Image from "next/image";
import Link from "next/link";
import { Handshake, ShieldAlert, Lock, ArrowRight, CalendarClock } from "lucide-react";
import { useUiPreferences } from "@/providers";

export default function Manifesto() {
  const { lang } = useUiPreferences();

  const t =
    lang === "fr"
      ? {
          kicker: "NOTRE CHARTE",
          title: "Entraide, respect et sécurité",
          subtitle: "Chez Yow Gifter, tout repose sur la confiance entre membres. Pour que l'expérience reste simple, saine et agréable pour tout le monde, voici nos règles d'or.",
          rule1Title: "Le respect avant tout",
          rule1Desc: "Ici, tout le monde est logé à la même enseigne : pas de jugement, pas de discrimination. Donner est un geste solidaire et spontané, qui se fait toujours avec bienveillance et sans rien attendre en retour.",
          rule2Title: "Zéro tolérance face aux arnaques",
          rule2Desc: "Sur Yow Gifter, tout est 100 % gratuit. Ne sortez jamais votre portefeuille : si quelqu'un vous réclame de l'argent (frais de livraison, réservation, caution...), bloquez et signalez le compte immédiatement. Pour vos remises en main propre, donnez-vous toujours rendez-vous dans un lieu public et fréquenté.",
          rule3Title: "Ponctualité et transparence",
          rule3Desc: "Un rendez-vous pris est un engagement. Si vous ne pouvez plus venir, prévenez rapidement pour ne pas laisser l'autre personne dans l'attente. Côté objets, soyez transparents sur l'état réel du don : ce qui est évident pour vous ne l'est pas forcément pour les autres.",
          privacyLink: "Votre vie privée est entre de bonnes mains",
          privacyBtn: "Lire notre Politique de confidentialité",
        }
      : {
          kicker: "OUR CHARTER",
          title: "Mutual aid, respect and security",
          subtitle: "At Yow Gifter, everything relies on trust between members. To keep the experience simple, healthy and enjoyable for everyone, here are our golden rules.",
          rule1Title: "Respect above all",
          rule1Desc: "Here, everyone is on the same level: no judgment, no discrimination. Giving is a supportive and spontaneous gesture, always done with kindness and without expecting anything in return.",
          rule2Title: "Zero tolerance for scams",
          rule2Desc: "On Yow Gifter, everything is 100% free. Never take out your wallet: if someone asks you for money (delivery fees, reservation, deposit...), block and report the account immediately. For your handovers, always meet in a public and busy place.",
          rule3Title: "Punctuality and transparency",
          rule3Desc: "A scheduled meeting is a commitment. If you can no longer come, let the other person know quickly so they aren't left waiting. Regarding items, be transparent about the real condition of the donation: what is obvious to you may not be to others.",
          privacyLink: "Your privacy is in good hands",
          privacyBtn: "Read our Privacy Policy",
        };

  return (
    <section className="relative overflow-hidden py-16 lg:py-24 bg-[#07241B] text-[#F1F4F2]">
      {/* 🎨 Texture de fond (Image superposée au vert sombre) */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20 mix-blend-overlay">
        <Image
          src="/images/imgfontManifesto--.png"
          alt="Texture de fond"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête de la section */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#9BE564] mb-3">
            {t.kicker}
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white leading-tight">
            {t.title}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#A1ABA6] leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Carte principale avec effet Glassmorphism */}
        <div className="rounded-[24px] bg-white/5 backdrop-blur-md border border-white/10 p-6 sm:p-10 shadow-2xl space-y-8">
          
          {/* Règle 1 : Solidarité et Respect */}
          <div className="flex flex-col sm:flex-row gap-5 items-start">
            <div className="w-12 h-12 rounded-2xl bg-[#10B981]/20 text-[#10B981] flex items-center justify-center shrink-0">
              <Handshake className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">{t.rule1Title}</h3>
              <p className="text-sm text-[#A1ABA6] leading-relaxed">
                {t.rule1Desc}
              </p>
            </div>
          </div>

          <div className="h-px w-full bg-white/10" />

          {/* Règle 2 : Anti-Arnaque */}
          <div className="flex flex-col sm:flex-row gap-5 items-start">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-500 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">{t.rule2Title}</h3>
              <p className="text-sm text-[#A1ABA6] leading-relaxed">
                {t.rule2Desc}
              </p>
            </div>
          </div>

          <div className="h-px w-full bg-white/10" />

          {/* Règle 3 : Ponctualité et Transparence */}
          <div className="flex flex-col sm:flex-row gap-5 items-start">
            <div className="w-12 h-12 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
              <CalendarClock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">{t.rule3Title}</h3>
              <p className="text-sm text-[#A1ABA6] leading-relaxed">
                {t.rule3Desc}
              </p>
            </div>
          </div>

          <div className="h-px w-full bg-white/10" />

          {/* Lien vers la Politique de Confidentialité */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-2 text-sm font-medium text-white">
              <Lock className="w-5 h-5 text-[#10B981]" />
              <span>{t.privacyLink}</span>
            </div>
            
            <Link
              href="/politique-de-confidentialite"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[12px] bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors border border-white/10"
            >
              <span>{t.privacyBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}