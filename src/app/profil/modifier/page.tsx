import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AppHeader from "@/components/layout/AppHeader";
import Footer from "@/components/layout/Footer";
import {
  AvatarIdentityCard,
  PersonalInfoForm,
  SessionManagementCard,
} from "@/components/profil-modifier";

export default function ModifierProfilPage() {
  return (
    <div className="min-h-screen bg-[#f4f6f5] text-slate-900 flex flex-col">
      <AppHeader />

      <main className="flex-1 pt-20 sm:pt-24 pb-10">
        <div className="max-w-2xl w-full mx-auto px-4 sm:px-6 space-y-5">
          <div className="flex items-center gap-3">
            <Link
              href="/profil"
              aria-label="Retour"
              className="w-11 h-11 shrink-0 rounded-full bg-white shadow-[0_4px_16px_rgba(15,23,42,0.08)] flex items-center justify-center text-slate-800 hover:bg-[#e6f0ee] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-2xl font-bold tracking-tight">Modifier le profil</h1>
          </div>
          <AvatarIdentityCard />
          <PersonalInfoForm />
          <SessionManagementCard />
        </div>
      </main>

      <Footer />
    </div>
  );
}
