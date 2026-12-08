"use client";

import { Camera, Scale, MessageCircle, Handshake } from "lucide-react";
import { useUiPreferences } from "@/providers";

export default function HowItWorks() {
  const { lang } = useUiPreferences();

  const steps =
    lang === "fr"
      ? [
          {
            num: "01",
            icon: Camera,
            title: "Publiez",
            desc: "Une photo, un titre et votre quartier.",
          },
          {
            num: "02",
            icon: Scale,
            title: "File équitable",
            desc: "Premier demandeur, premier servi.",
          },
          {
            num: "03",
            icon: MessageCircle,
            title: "Échangez",
            desc: "Fixez un rendez-vous en messagerie privée.",
          },
          {
            num: "04",
            icon: Handshake,
            title: "Remettez",
            desc: "Validez la remise par QR code. 0 FCFA.",
          },
        ]
      : [
          {
            num: "01",
            icon: Camera,
            title: "Post",
            desc: "A photo, a title, and your neighborhood.",
          },
          {
            num: "02",
            icon: Scale,
            title: "Fair queue",
            desc: "First requester, first served.",
          },
          {
            num: "03",
            icon: MessageCircle,
            title: "Chat",
            desc: "Schedule a pickup in private messaging.",
          },
          {
            num: "04",
            icon: Handshake,
            title: "Hand over",
            desc: "Confirm the handoff via QR code. 0 FCFA.",
          },
        ];

  return (
    <section
      className="py-16 bg-[#FAFAFA] dark:bg-[#0B0E0D] border-b border-[#E5E7E6] dark:border-[#262F2B]"
      id="comment-ca-marche"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#111312] dark:text-[#F1F4F2] mb-10">
          {lang === "fr" ? "Comment ça marche" : "How it works"}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.num} className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[10px] bg-[#EFF5F1] dark:bg-[#0F1915] text-[#0A5C46] dark:text-[#10B981] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" strokeWidth={1.9} />
                  </div>
                  <span className="text-xs font-medium text-[#5A615E] dark:text-[#A1ABA6]">
                    {s.num}
                  </span>
                </div>
                <h3 className="font-heading text-base font-semibold text-[#111312] dark:text-[#F1F4F2]">
                  {s.title}
                </h3>
                <p className="text-sm text-[#5A615E] dark:text-[#A1ABA6] leading-relaxed">
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
