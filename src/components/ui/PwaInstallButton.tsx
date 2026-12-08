"use client";

import { useEffect, useState } from "react";
import { Download, Check } from "lucide-react";
import { useToast, useUiPreferences } from "@/providers";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function PwaInstallButton({
  variant = "primary",
  className = "",
}: {
  variant?: "primary" | "ghost";
  className?: string;
}) {
  const { lang } = useUiPreferences();
  const { showToast } = useToast();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Vérification si déjà installé (mode standalone)
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (standalone) {
      setIsInstalled(true);
      return;
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleAppInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleInstall = async () => {
    // 1. Si le prompt natif est disponible (Android / Desktop)
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setIsInstalled(true);
      }
      setDeferredPrompt(null);
      return;
    }

    // 2. Fallback : Si le navigateur ne supporte pas l'installation automatique (ex: iOS, Firefox)
    showToast(
      lang === "fr"
        ? "Pour installer l'application, ouvrez le menu de votre navigateur et sélectionnez « Ajouter à l'écran d'accueil »."
        : "To install the app, open your browser menu and select \"Add to Home Screen\".",
      "info"
    );
  };

  if (isInstalled) {
    return (
      <span
        className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[12px] text-sm font-medium bg-[#EFF5F1] dark:bg-[#0F1915] text-[#0A5C46] dark:text-[#10B981] ${className}`}
      >
        <Check className="w-4 h-4" />
        <span>{lang === "fr" ? "Application installée" : "App installed"}</span>
      </span>
    );
  }

  const baseStyles =
    variant === "ghost"
      ? "bg-white/10 hover:bg-white/15 text-white border border-white/20"
      : "bg-[#0A5C46] hover:bg-[#084B39] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07241B]";

  return (
    <button
      type="button"
      onClick={handleInstall}
      className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[12px] text-sm font-semibold transition-colors cursor-pointer ${baseStyles} ${className}`}
    >
      <Download className="w-4 h-4" />
      <span>{lang === "fr" ? "Installer l'app" : "Install app"}</span>
    </button>
  );
}