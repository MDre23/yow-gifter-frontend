import AppHeader from "@/components/layout/AppHeader";
import Footer from "@/components/layout/Footer";
import {
  AvatarIdentityCard,
  PersonalInfoForm,
  SessionManagementCard,
} from "@/components/profil-modifier";

export default function ModifierProfilPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <AppHeader />

      <main className="flex-1 pt-20 sm:pt-24 pb-10">
        <div className="max-w-2xl w-full mx-auto px-4 sm:px-6 space-y-5">
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">Modifier le profil</h1>
          <AvatarIdentityCard />
          <PersonalInfoForm />
          <SessionManagementCard />
        </div>
      </main>

      <Footer />
    </div>
  );
}
