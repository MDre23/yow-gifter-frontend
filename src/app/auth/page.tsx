"use client";

import { useState } from "react";
import {
  AuthHeader,
  AuthTabs,
  SocialButtons,
  LoginForm,
  RegisterForm,
  AuthSidePanel,
} from "@/components/auth";
import { Shield, Lock } from "lucide-react";
import ChristmasDecorations from "@/components/home/ChristmasDecorations"; // ⬅️ AJOUT DE L'IMPORT

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("login");

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-[#11634A] via-[#0A4533] to-[#062B20] flex flex-col">
      {/* Cercles géométriques en arrière-plan */}
      <div className="pointer-events-none select-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -right-24 w-[500px] h-[500px] sm:w-[740px] sm:h-[740px] rounded-full bg-[#062B20]/55" />
        <div className="absolute top-12 -left-40 w-[440px] h-[440px] sm:w-[660px] sm:h-[660px] rounded-full bg-[#1A8766]/30" />
        <div className="absolute -bottom-44 left-1/4 w-[480px] h-[480px] sm:w-[700px] sm:h-[700px] rounded-full bg-[#11634A]/40" />
      </div>

      {/* 🎄 Décorations de Noël (neige + boules de lumière) */}
      <ChristmasDecorations /> {/* ⬅️ AJOUT DU COMPOSANT ICI */}

      {/* Header simple */}
      <AuthHeader />

      {/* Contenu principal */}
      <main className="relative z-10 flex-1 pt-20 pb-10 flex items-center">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Texte libre à gauche (sans boîte) */}
            <AuthSidePanel />

            {/* Formulaire compact à droite */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="bg-white rounded-3xl shadow-2xl p-5 sm:p-6 max-w-md w-full mx-auto border border-white/60">
                <AuthTabs mode={mode} onChange={setMode} />

                <div className="mb-4">
                  <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                    Bienvenue sur Yow Gifter
                  </h1>
                  <p className="text-slate-600 mt-0.5 text-xs sm:text-sm">
                    {mode === "login"
                      ? "Connectez-vous pour continuer vos échanges et retrouver vos voisins."
                      : "Rejoignez vos voisins et participez au cercle vertueux du don libre."}
                  </p>
                </div>

                <SocialButtons />

                {/* CORRECTIF : text-slate-600 au lieu de text-slate-400 */}
                <div className="relative flex items-center justify-center mb-4">
                  <div className="w-full h-px bg-slate-200" />
                  <span className="absolute bg-white px-3 text-[11px] text-slate-600">
                    ou avec votre adresse e-mail
                  </span>
                </div>

                {mode === "login" ? <LoginForm /> : <RegisterForm />}

                <div className="mt-4 pt-3 text-center">
                  <p className="text-xs sm:text-sm text-slate-600">
                    {mode === "login" ? (
                      <>
                        Pas encore de compte ?{" "}
                        <button onClick={() => setMode("register")} className="text-[#0A4533] font-semibold hover:underline">
                          S&apos;inscrire gratuitement
                        </button>
                      </>
                    ) : (
                      <>
                        Déjà membre ?{" "}
                        <button onClick={() => setMode("login")} className="text-[#0A4533] font-semibold hover:underline">
                          Se connecter
                        </button>
                      </>
                    )}
                  </p>
                </div>

                {/* CORRECTIF : text-slate-600 au lieu de text-slate-400 */}
                <div className="mt-3 flex items-center justify-center gap-3 text-[11px] text-slate-600">
                  <span className="flex items-center gap-1">
                    <Shield className="w-3 h-3 opacity-70" />
                    Protection SSL 256-bit
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Lock className="w-3 h-3 opacity-70" />
                    Vie privée respectée
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}