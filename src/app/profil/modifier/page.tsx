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
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0B0E0D] text-[#111312] dark:text-[#F1F4F2] flex flex-col">
      <AppHeader />

      <main className="flex-1 pt-24 pb-12">
        <div className="max-w-xl w-full mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex items-center gap-3">
            <Link
              href="/profil"
              aria-label="Retour"
              className="w-9 h-9 shrink-0 rounded-[10px] flex items-center justify-center text-[#5A615E] dark:text-[#A1ABA6] hover:text-[#111312] dark:hover:text-[#F1F4F2] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="font-heading text-2xl font-bold tracking-tight">Modifier le profil</h1>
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
