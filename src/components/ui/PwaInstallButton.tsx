"use client";

import { useEffect, useState } from "react";
import { Download, Check, Share, MoreVertical, X } from "lucide-react";
import { useToast, useUiPreferences } from "@/providers";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

// Type pour les instructions manuelles
type InstallGuide = "ios" | "android" | null;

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
  const [installGuide, setInstallGuide] = useState<InstallGuide>(null);

  // Détection de l'OS (à faire côté client uniquement)
  const [isIOS, setIsIOS] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);

  useEffect(() => {
    // Détection de l'appareil
    const userAgent = window.navigator.userAgent.toLowerCase();
    const ios = /iphone|ipad|ipod/.test(userAgent);
    const android = /android/.test(userAgent);
    setIsIOS(ios);
    setIsAndroid(android);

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
    // 1. Si le prompt natif est disponible (Desktop / Android)
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setIsInstalled(true);
      }
      setDeferredPrompt(null);
      return;
    }

    // 2. Si on est sur iOS ou que le prompt natif n'est pas dispo -> Afficher le guide
    if (isIOS) {
      setInstallGuide("ios");
    } else if (isAndroid) {
      setInstallGuide("android");
    } else {
      // Fallback desktop (si le navigateur ne supporte pas prompt())
      showToast(
        lang === "fr"
          ? "Ouvrez le menu de votre navigateur puis sélectionnez « Installer l'application »."
          : "Open your browser menu and choose \"Install app\".",
        "info"
      );
    }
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
    <>
      <button
        type="button"
        onClick={handleInstall}
        className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[12px] text-sm font-semibold transition-colors cursor-pointer ${baseStyles} ${className}`}
      >
        <Download className="w-4 h-4" />
        <span>{lang === "fr" ? "Installer l'app" : "Install app"}</span>
      </button>

      {/* 🪟 MODALE D'INSTRUCTIONS POUR iOS ET ANDROID */}
      {installGuide && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-card rounded-3xl p-6 shadow-2xl border border-border animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg text-card-foreground">
                {lang === "fr" ? "Installer l'application" : "Install app"}
              </h3>
              <button onClick={() => setInstallGuide(null)} className="p-1 rounded-full hover:bg-muted">
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            {installGuide === "ios" ? (
              <div className="space-y-4 text-sm text-muted-foreground">
                <p>{lang === "fr" ? "Sur Safari, l'installation se fait manuellement :" : "On Safari, installation is manual:"}</p>
                <div className="flex items-start gap-3 p-3 bg-muted rounded-xl">
                  <Share className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p>{lang === "fr" ? "1. Appuyez sur l'icône « Partager » en bas de l'écran." : "1. Tap the Share icon at the bottom of the screen."}</p>
                </div>
                <div className="flex items-start gap-3 p-3 bg-muted rounded-xl">
                  <MoreVertical className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p>{lang === "fr" ? "2. Faites défiler et sélectionnez « Sur l'écran d'accueil »." : "2. Scroll down and select \"Add to Home Screen\"."}</p>
                </div>
                <div className="flex items-start gap-3 p-3 bg-muted rounded-xl">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p>{lang === "fr" ? "3. Appuyez sur « Ajouter » en haut à droite." : "3. Tap \"Add\" in the top right corner."}</p>
                </div>
              </div>
            ) : (
              <div className="space-y-4 text-sm text-muted-foreground">
                <p>{lang === "fr" ? "Sur Chrome, l'installation se fait manuellement :" : "On Chrome, installation is manual:"}</p>
                <div className="flex items-start gap-3 p-3 bg-muted rounded-xl">
                  <MoreVertical className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p>{lang === "fr" ? "1. Appuyez sur les trois points en haut à droite." : "1. Tap the three dots in the top right."}</p>
                </div>
                <div className="flex items-start gap-3 p-3 bg-muted rounded-xl">
                  <Download className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p>{lang === "fr" ? "2. Sélectionnez « Installer l'application » ou « Ajouter à l'écran d'accueil »." : "2. Select \"Install app\" or \"Add to Home Screen\"."}</p>
                </div>
              </div>
            )}

            <button
              onClick={() => setInstallGuide(null)}
              className="w-full mt-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold"
            >
              {lang === "fr" ? "J'ai compris" : "Got it"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}