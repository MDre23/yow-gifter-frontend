"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useUiPreferences } from "@/providers";

export default function DonnerHeader() {
  const { lang } = useUiPreferences();

  return (
    <div className="flex items-center gap-3 mb-6">
      <Link
        href="/explorer"
        aria-label={lang === "fr" ? "Retour" : "Back"}
        className="w-9 h-9 shrink-0 rounded-[10px] flex items-center justify-center text-[#5A615E] dark:text-[#A1ABA6] hover:text-[#111312] dark:hover:text-[#F1F4F2] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F] transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
      </Link>
      <h1 className="font-heading text-2xl font-bold tracking-tight text-[#111312] dark:text-[#F1F4F2]">
        {lang === "fr" ? "Donner un objet" : "Give an item"}
      </h1>
    </div>
  );
}
