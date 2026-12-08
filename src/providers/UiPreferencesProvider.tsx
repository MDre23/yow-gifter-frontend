"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

export type ThemeMode = "light" | "dark";
export type AppLang = "fr" | "en";
export type FontScale = "93.75%" | "100%" | "112.5%" | "122%";

export const FONT_SCALE_OPTIONS: { value: FontScale; labelFr: string; labelEn: string }[] = [
  { value: "93.75%", labelFr: "Petit (94%)", labelEn: "Small (94%)" },
  { value: "100%", labelFr: "Normal (100%)", labelEn: "Normal (100%)" },
  { value: "112.5%", labelFr: "Grand (112%)", labelEn: "Large (112%)" },
  { value: "122%", labelFr: "Très grand (122%)", labelEn: "Extra large (122%)" },
];

interface UiPreferencesContextValue {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  lang: AppLang;
  setLang: (lang: AppLang) => void;
  toggleLang: () => void;
  fontScale: FontScale;
  setFontScale: (scale: FontScale) => void;
}

const UiPreferencesContext = createContext<UiPreferencesContextValue | undefined>(undefined);

const VALID_SCALES: FontScale[] = ["93.75%", "100%", "112.5%", "122%"];

export function UiPreferencesProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("light");
  const [lang, setLangState] = useState<AppLang>("fr");
  const [fontScale, setFontScaleState] = useState<FontScale>("100%");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const storedTheme = localStorage.getItem("yg_theme");
    const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
    const initialTheme: ThemeMode =
      storedTheme === "dark" || storedTheme === "light"
        ? storedTheme
        : prefersDark
          ? "dark"
          : "light";

    setThemeState(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");

    const storedLang = localStorage.getItem("yg_lang");
    if (storedLang === "fr" || storedLang === "en") {
      setLangState(storedLang);
      document.documentElement.lang = storedLang;
    }

    const storedScale = localStorage.getItem("yg_font_scale") as FontScale | null;
    if (storedScale && VALID_SCALES.includes(storedScale)) {
      setFontScaleState(storedScale);
      document.documentElement.style.fontSize = storedScale;
    } else {
      document.documentElement.style.fontSize = "100%";
    }
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
    if (typeof window !== "undefined") {
      localStorage.setItem("yg_theme", next);
      document.documentElement.classList.toggle("dark", next === "dark");
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  const setLang = useCallback((next: AppLang) => {
    setLangState(next);
    if (typeof window !== "undefined") {
      localStorage.setItem("yg_lang", next);
      document.documentElement.lang = next;
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "fr" ? "en" : "fr");
  }, [lang, setLang]);

  const setFontScale = useCallback((next: FontScale) => {
    setFontScaleState(next);
    if (typeof window !== "undefined") {
      localStorage.setItem("yg_font_scale", next);
      document.documentElement.style.fontSize = next;
    }
  }, []);

  return (
    <UiPreferencesContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        lang,
        setLang,
        toggleLang,
        fontScale,
        setFontScale,
      }}
    >
      {children}
    </UiPreferencesContext.Provider>
  );
}

export function useUiPreferences() {
  const ctx = useContext(UiPreferencesContext);
  if (!ctx) {
    throw new Error("useUiPreferences must be used within UiPreferencesProvider");
  }
  return ctx;
}
