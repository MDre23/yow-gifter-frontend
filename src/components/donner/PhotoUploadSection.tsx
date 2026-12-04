"use client";

import { ImagePlus, X } from "lucide-react";

interface PhotoUploadSectionProps {
  images: string[];
  showQuotaAlert: boolean;
  quotaAttemptMessage: string;
  onAddImage: (e?: React.ChangeEvent<HTMLInputElement>) => void;
  onRemoveImage: (index: number) => void;
  onDismissAlert: () => void;
}

const MAX_PHOTOS = 2;

export default function PhotoUploadSection({
  images,
  showQuotaAlert,
  quotaAttemptMessage,
  onAddImage,
  onRemoveImage,
  onDismissAlert,
}: PhotoUploadSectionProps) {
  return (
    <section className="bg-white rounded-[28px] shadow-[0_6px_24px_rgba(15,23,42,0.05)] p-5 sm:p-6">
      <div className="flex items-baseline justify-between mb-4">
        <h2 className="text-base font-semibold text-slate-900">Photos</h2>
        <span className="text-xs text-slate-400">{images.length}/{MAX_PHOTOS}</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {Array.from({ length: MAX_PHOTOS }, (_, i) =>
          images[i] ? (
            <div key={i} className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={images[i]} alt={`Photo ${i + 1}`} className="w-full h-full object-cover" />
              {i === 0 && (
                <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-white/90 text-slate-700 text-[11px] font-medium">
                  Principale
                </span>
              )}
              <button
                type="button"
                onClick={() => onRemoveImage(i)}
                aria-label={`Supprimer la photo ${i + 1}`}
                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-700 flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : i === images.length ? (
            <label
              key={i}
              className="aspect-square rounded-2xl bg-[#f4f6f5] border-2 border-dashed border-slate-300/70 hover:border-[#004e3e]/40 flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors text-slate-500"
            >
              <ImagePlus className="w-6 h-6" />
              <span className="text-sm font-medium">Ajouter</span>
              <input type="file" accept="image/*" className="hidden" onChange={onAddImage} />
            </label>
          ) : (
            <div key={i} className="aspect-square rounded-2xl bg-[#f8f9f9] border-2 border-dashed border-slate-200/60" />
          )
        )}
      </div>

      {showQuotaAlert && (
        <div role="alert" className="mt-3 flex items-start gap-2 rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
          <p className="flex-1">{quotaAttemptMessage}</p>
          <button type="button" onClick={onDismissAlert} aria-label="Fermer" className="cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
}
