"use client";

import Image from "next/image";
import { useState } from "react";
import {
  AuthHeader,
  AuthTabs,
  SocialButtons,
  LoginForm,
  RegisterForm,
  AuthSidePanel,
} from "@/components/auth";
import SantaHat from "@/components/ui/SantaHat";
import PwaInstallButton from "@/components/ui/PwaInstallButton";
import { useUiPreferences } from "@/providers";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const { lang } = useUiPreferences();

  return (
    <div className="min-h-dvh bg-[#FAFAFA] dark:bg-[#0B0E0D] text-[#111312] dark:text-[#F1F4F2] flex flex-col">
      <AuthHeader />

      <main className="flex-1 flex items-center py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <AuthSidePanel />

          <div className="lg:col-span-6 w-full max-w-md mx-auto">
            {/* Logo mobile */}
            <div className="flex lg:hidden items-center gap-2.5 mb-5">
              <span className="w-8 h-8 rounded-[10px] bg-[#EFF5F1] dark:bg-white p-1 flex items-center justify-center shrink-0">
                <Image
                  src="/images/logo.png"
                  alt="Logo Yow Gifter"
                  width={28}
                  height={28}
                  className="w-full h-full object-contain"
                />
              </span>
              <span className="relative font-heading font-bold text-base tracking-tight">
                Yow Gifter
                <SantaHat />
              </span>
            </div>

            <div className="mb-5">
              <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">
                {mode === "login"
                  ? lang === "fr"
                    ? "Bon retour"
                    : "Welcome back"
                  : lang === "fr"
                    ? "Créer un compte"
                    : "Create an account"}
              </h1>
              <p className="text-sm text-[#5A615E] dark:text-[#A1ABA6] mt-1">
                {mode === "login"
                  ? lang === "fr"
                    ? "Accédez à vos dons et messages."
                    : "Access your items and messages."
                  : lang === "fr"
                    ? "Donnez et recevez gratuitement près de chez vous."
                    : "Give and receive for free near you."}
              </p>
            </div>

            <AuthTabs mode={mode} onChange={setMode} />
            <SocialButtons />

            <div className="relative flex items-center justify-center my-4">
              <div className="w-full h-px bg-[#E5E7E6] dark:bg-[#262F2B]" />
              <span className="absolute bg-[#FAFAFA] dark:bg-[#0B0E0D] px-3 text-xs text-[#5A615E] dark:text-[#A1ABA6]">
                {lang === "fr" ? "ou par e-mail" : "or by email"}
              </span>
            </div>

            {mode === "login" ? <LoginForm /> : <RegisterForm />}

            {/* PWA sur mobile (Auth uniquement) */}
            <div className="mt-6 pt-5 border-t border-[#E5E7E6] dark:border-[#262F2B] lg:hidden flex flex-col items-center gap-2.5">
              <span className="text-xs text-[#5A615E] dark:text-[#A1ABA6]">
                {lang === "fr" ? "Préférez l'application mobile ?" : "Prefer the mobile app?"}
              </span>
              <PwaInstallButton variant="primary" className="w-full" />
            </div>

            <p className="mt-5 text-center text-xs text-[#5A615E] dark:text-[#A1ABA6]">
              {lang === "fr" ? "Échanges gratuits · Données privées" : "Free sharing · Private data"}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
