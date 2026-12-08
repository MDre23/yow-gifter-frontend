"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, Compass } from "lucide-react";
import { useUiPreferences } from "@/providers";

export default function CTA() {
  const { lang } = useUiPreferences();

  return (
    <section
      className="relative overflow-hidden bg-[#EFF5F1] dark:bg-[#083024] text-[#111312] dark:text-[#F1F4F2] border-t border-[#E5E7E6] dark:border-white/10"
      id="donner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5 relative z-10">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold leading-tight">
            {lang === "fr" ? (
              <>
                Un objet dort chez vous ?{" "}
                <span className="text-[#0A5C46] dark:text-[#10B981]">Offrez un sourire.</span>
              </>
            ) : (
              <>
                An unused item at home?{" "}
                <span className="text-[#0A5C46] dark:text-[#10B981]">Share a smile.</span>
              </>
            )}
          </h2>
          <p className="text-sm sm:text-base text-[#5A615E] dark:text-[#A1ABA6] max-w-md leading-relaxed">
            {lang === "fr"
              ? "Rejoignez des centaines d'habitants qui choisissent le partage local et durable."
              : "Join hundreds of neighbors choosing local, sustainable sharing."}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/auth"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[12px] bg-[#0A5C46] hover:bg-[#084B39] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07241B] text-sm font-semibold transition-colors"
            >
              <Heart className="w-4 h-4" />
              <span>{lang === "fr" ? "Publier un don" : "Post a gift"}</span>
            </Link>
            <Link
              href="/explorer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[12px] bg-[#FFFFFF] dark:bg-[#141917] border border-[#E5E7E6] dark:border-[#262F2B] hover:border-[#0A5C46] dark:hover:border-[#10B981] text-[#111312] dark:text-[#F1F4F2] text-sm font-medium transition-colors"
            >
              <Compass className="w-4 h-4" />
              <span>{lang === "fr" ? "Explorer les dons" : "Explore items"}</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[16/10] w-full rounded-[20px] overflow-hidden">
            <Image
              src="/images/img_chaine.png"
              alt="Chaîne de solidarité Yow Gifter"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
