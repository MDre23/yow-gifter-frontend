"use client";

import { useUiPreferences } from "@/providers";

type AuthTabsProps = {
  mode: "login" | "register";
  onChange: (mode: "login" | "register") => void;
};

export default function AuthTabs({ mode, onChange }: AuthTabsProps) {
  const { lang } = useUiPreferences();

  return (
    <div className="flex items-center p-1 bg-[#F2F3F2] dark:bg-[#141917] border border-[#E5E7E6] dark:border-[#262F2B] rounded-[12px] mb-4">
      <button
        type="button"
        onClick={() => onChange("login")}
        className={`flex-1 py-2 px-3 rounded-[10px] text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
          mode === "login"
            ? "bg-[#FFFFFF] dark:bg-[#1B221F] text-[#111312] dark:text-[#F1F4F2] shadow-xs"
            : "text-[#5A615E] dark:text-[#A1ABA6] hover:text-[#111312] dark:hover:text-[#F1F4F2]"
        }`}
      >
        {lang === "fr" ? "Connexion" : "Sign in"}
      </button>
      <button
        type="button"
        onClick={() => onChange("register")}
        className={`flex-1 py-2 px-3 rounded-[10px] text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
          mode === "register"
            ? "bg-[#FFFFFF] dark:bg-[#1B221F] text-[#111312] dark:text-[#F1F4F2] shadow-xs"
            : "text-[#5A615E] dark:text-[#A1ABA6] hover:text-[#111312] dark:hover:text-[#F1F4F2]"
        }`}
      >
        {lang === "fr" ? "Inscription" : "Sign up"}
      </button>
    </div>
  );
}
