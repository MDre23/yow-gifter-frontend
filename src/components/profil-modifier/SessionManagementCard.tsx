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
      <section className="pt-6 border-t border-[#E5E7E6] dark:border-[#262F2B] space-y-1">
        <button
          type="button"
          onClick={() => setShowLogoutModal(true)}
          className="w-full flex items-center gap-3 h-11 px-3.5 rounded-[12px] text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Se déconnecter
        </button>
        <button
          type="button"
          onClick={() => setShowDeleteModal(true)}
          className="w-full flex items-center gap-3 h-10 px-3.5 rounded-[12px] text-sm text-[#5A615E] dark:text-[#A1ABA6] hover:text-red-600 dark:hover:text-red-400 hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F] transition-colors cursor-pointer"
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