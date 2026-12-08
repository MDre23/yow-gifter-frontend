"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AccessibilityControls from "@/components/layout/AccessibilityControls";
import { useUiPreferences } from "@/providers";

export default function AuthHeader() {
  const { lang } = useUiPreferences();

  return (
    <header className="w-full h-14 px-4 sm:px-8 flex items-center justify-between max-w-6xl mx-auto">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5A615E] dark:text-[#A1ABA6] hover:text-[#111312] dark:hover:text-[#F1F4F2] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{lang === "fr" ? "Accueil" : "Home"}</span>
      </Link>

      <AccessibilityControls />
    </header>
  );
}
