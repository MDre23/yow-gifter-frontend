"use client";

import { useUiPreferences } from "@/providers";

export default function ImpactMetrics() {
  const { lang } = useUiPreferences();

  const metrics =
    lang === "fr"
      ? [
          { count: "1 420+", label: "Objets transmis" },
          { count: "0 FCFA", label: "Zéro frais ni commission" },
          { count: "890+", label: "Voisins inscrits" },
          { count: "4 villes", label: "Yaoundé, Douala, Buea, Bafoussam" },
        ]
      : [
          { count: "1,420+", label: "Items shared" },
          { count: "0 FCFA", label: "Zero fees or commission" },
          { count: "890+", label: "Registered neighbors" },
          { count: "4 cities", label: "Yaoundé, Douala, Buea, Bafoussam" },
        ];

  return (
    <section className="w-full bg-[#083024] text-white py-14 border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-xl sm:text-2xl font-bold text-center text-white mb-10">
          {lang === "fr" ? "Notre impact en chiffres" : "Our impact in numbers"}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {metrics.map((m) => (
            <div key={m.label} className="space-y-1">
              <div className="font-heading text-2xl sm:text-3xl font-bold text-[#9BE564]">
                {m.count}
              </div>
              <div className="text-xs sm:text-sm text-[#F1F4F2]/80">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
