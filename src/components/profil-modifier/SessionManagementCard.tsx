"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Trash2 } from "lucide-react";
import { authService } from "@/services/auth.service";
import { useToast } from "@/providers";
import ConfirmModal from "@/components/ui/ConfirmModal";

export default function SessionManagementCard() {
  const router = useRouter();
  const toast = useToast();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleLogout = () => {
    authService.logout();
    router.push("/auth");
  };

  const handleDelete = () => {
    // Logique de suppression de compte à implémenter plus tard
    toast.info("La suppression de compte sera bientôt disponible.");
    setShowDeleteModal(false);
  };

  return (
    <>
      <section className="bg-white rounded-[28px] shadow-[0_6px_24px_rgba(15,23,42,0.05)] p-2">
        <button
          type="button"
          onClick={() => setShowLogoutModal(true)}
          className="w-full flex items-center gap-3 h-12 px-4 rounded-2xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Se déconnecter
        </button>
        <button
          type="button"
          onClick={() => setShowDeleteModal(true)}
          className="w-full flex items-center gap-3 h-11 px-4 rounded-2xl text-sm text-slate-400 hover:text-red-600 hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
          Supprimer mon compte
        </button>
      </section>

      <ConfirmModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleLogout}
        title="Se déconnecter ?"
        description="Vous devrez vous reconnecter pour accéder à nouveau à votre compte."
        confirmLabel="Oui, me déconnecter"
      />

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        title="Supprimer le compte ?"
        description="Cette action est irréversible. Toutes vos données seront perdues."
        confirmLabel="Oui, supprimer"
      />
    </>
  );
}