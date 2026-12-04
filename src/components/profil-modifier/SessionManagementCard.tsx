"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { authService } from "@/services/auth.service";

export default function SessionManagementCard() {
  const router = useRouter();

  const handleLogout = () => {
    if (confirm("Se déconnecter de cet appareil ?")) {
      authService.logout();
      router.push("/auth");
    }
  };

  const handleDelete = () => {
    if (confirm("Supprimer votre compte ? Cette action est irréversible.")) {
      authService.logout();
      router.push("/");
    }
  };

  return (
    <section className="bg-white rounded-[28px] shadow-[0_6px_24px_rgba(15,23,42,0.05)] p-2">
      <button
        type="button"
        onClick={handleLogout}
        className="w-full flex items-center gap-3 h-12 px-4 rounded-2xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
      >
        <LogOut className="w-4 h-4" />
        Se déconnecter
      </button>
      <button
        type="button"
        onClick={handleDelete}
        className="w-full flex items-center h-11 px-4 rounded-2xl text-sm text-slate-400 hover:text-red-600 hover:bg-slate-50 transition-colors cursor-pointer"
      >
        Supprimer mon compte
      </button>
    </section>
  );
}
