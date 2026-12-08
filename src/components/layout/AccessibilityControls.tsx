"use client";

import { useEffect, useRef, useState } from "react";
import { Moon, Sun, Type } from "lucide-react";
import { FontScale, useUiPreferences } from "@/providers";

const SCALE_BUTTONS: { value: FontScale; label: string }[] = [
  { value: "93.75%", label: "A-" },
  { value: "100%", label: "A" },
  { value: "112.5%", label: "A+" },
  { value: "122%", label: "A++" },
];

export default function AccessibilityControls() {
  const { theme, toggleTheme, lang, toggleLang, fontScale, setFontScale } = useUiPreferences();
  const [fontMenuOpen, setFontMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!fontMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setFontMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFontMenuOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [fontMenuOpen]);

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={toggleLang}
        aria-label={lang === "fr" ? "Switch to English" : "Passer en français"}
        title={lang === "fr" ? "Switch to English" : "Passer en français"}
        className="h-8 px-2 rounded-[10px] text-xs font-semibold tracking-wide text-[#5A615E] dark:text-[#A1ABA6] hover:text-[#111312] dark:hover:text-[#F1F4F2] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F] transition-colors cursor-pointer"
      >
        {lang === "fr" ? "EN" : "FR"}
      </button>

      <div className="relative" ref={menuRef}>
        <button
          type="button"
          onClick={() => setFontMenuOpen((v) => !v)}
          aria-expanded={fontMenuOpen}
          aria-label={lang === "fr" ? "Taille du texte (Aa)" : "Text size (Aa)"}
          title={lang === "fr" ? "Taille du texte" : "Text size"}
          className={`h-8 w-8 flex items-center justify-center rounded-[10px] transition-colors cursor-pointer ${
            fontMenuOpen
              ? "bg-[#EFF5F1] dark:bg-[#1B221F] text-[#0A5C46] dark:text-[#10B981]"
              : "text-[#5A615E] dark:text-[#A1ABA6] hover:text-[#111312] dark:hover:text-[#F1F4F2] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F]"
          }`}
        >
          <Type className="w-4 h-4" />
        </button>

        {fontMenuOpen && (
          <div
            role="menu"
            className="absolute right-0 mt-2 w-48 rounded-[16px] bg-white dark:bg-[#141917] border border-[#E5E7E6] dark:border-[#262F2B] shadow-xl p-3 z-50"
          >
            <div className="text-[11px] font-medium text-[#5A615E] dark:text-[#A1ABA6] mb-2">
              {lang === "fr" ? "Taille du texte" : "Text size"}
            </div>
            <div className="grid grid-cols-4 gap-1">
              {SCALE_BUTTONS.map((opt) => {
                const active = fontScale === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="menuitemradio"
                    aria-checked={active}
                    onClick={() => {
                      setFontScale(opt.value);
                      setFontMenuOpen(false);
                    }}
                    className={`h-8 rounded-[10px] text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#0A5C46] dark:bg-[#1B221F] text-white dark:text-[#F1F4F2] border border-transparent dark:border-[#262F2B]"
                        : "text-[#5A615E] dark:text-[#A1ABA6] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F] hover:text-[#111312] dark:hover:text-[#F1F4F2]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={toggleTheme}
        aria-label={
          theme === "dark"
            ? lang === "fr"
              ? "Passer en mode jour"
              : "Switch to light mode"
            : lang === "fr"
              ? "Passer en mode nuit"
              : "Switch to dark mode"
        }
        title={
          theme === "dark"
            ? lang === "fr"
              ? "Mode jour"
              : "Light mode"
            : lang === "fr"
              ? "Mode nuit"
              : "Dark mode"
        }
        className="h-8 w-8 flex items-center justify-center rounded-[10px] text-[#5A615E] dark:text-[#A1ABA6] hover:text-[#111312] dark:hover:text-[#F1F4F2] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F] transition-colors cursor-pointer"
      >
        {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </button>
    </div>
  );
}
