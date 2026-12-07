"use client";

import Link from "next/link";
import { Loader2, CheckCircle2, Image as ImageIcon, Database } from "lucide-react";

interface DonationStatusModalProps {
  isOpen: boolean;
  status: "loading" | "success";
  onClose: () => void;
}

export default function DonationStatusModal({ isOpen, status, onClose }: DonationStatusModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-sm overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        
        {status === "loading" ? (
          <div className="flex flex-col items-center p-8 text-center">
            <div className="relative mb-6 flex h-20 w-20 items-center justify-center">
              <div className="absolute inset-0 rounded-full border-4 border-slate-100"></div>
              <Loader2 className="h-10 w-10 animate-spin text-[#004e3e]" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Publication en cours...
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Nous optimisons vos photos et enregistrons votre don. Veuillez patienter quelques instants.
            </p>
            
            <div className="mt-6 w-full space-y-3 rounded-2xl bg-slate-50 p-4 text-xs font-medium text-slate-600">
              <div className="flex items-center gap-2">
                <ImageIcon className="h-4 w-4 text-emerald-600" />
                <span>Compression des images...</span>
              </div>
              <div className="flex items-center gap-2">
                <Database className="h-4 w-4 text-emerald-600" />
                <span>Sauvegarde sur le serveur...</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center p-8 text-center animate-in slide-in-from-bottom-4 duration-300">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Don publié avec succès !
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Votre objet est maintenant visible dans le catalogue. Les bénéficiaires peuvent désormais le demander.
            </p>
            
            <div className="mt-8 flex w-full flex-col gap-2">
              <Link
                href="/explorer"
                className="flex h-12 w-full items-center justify-center rounded-full bg-[#004e3e] text-sm font-semibold text-white transition-colors hover:bg-[#0d6854]"
              >
                Voir dans l'explorateur
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="flex h-12 w-full items-center justify-center rounded-full bg-slate-100 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-200"
              >
                Publier un autre don
              </button>
            </div>
          </div>
        )}
        
      </div>
    </div>
  );
}