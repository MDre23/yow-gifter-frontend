"use client";

import { ImagePlus, X } from "lucide-react";
import { useUiPreferences } from "@/providers";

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
  const { lang } = useUiPreferences();

  return (
    <section className="pb-6 border-b border-[#E5E7E6] dark:border-[#262F2B]">
      <div className="flex items-baseline justify-between mb-3">
        <h2 className="text-xs font-medium text-[#111312] dark:text-[#F1F4F2]">Photos</h2>
        <span className="text-xs text-[#5A615E] dark:text-[#A1ABA6]">
          {images.length}/{MAX_PHOTOS}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {Array.from({ length: MAX_PHOTOS }, (_, i) =>
          images[i] ? (
            <div
              key={i}
              className="relative aspect-[4/3] rounded-[16px] overflow-hidden bg-[#F2F3F2] dark:bg-[#1B221F]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={images[i]} alt={`Photo ${i + 1}`} className="w-full h-full object-cover" />
              {i === 0 && (
                <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-[10px] bg-[#111312]/75 text-white text-[11px] font-medium">
                  {lang === "fr" ? "Principale" : "Main"}
                </span>
              )}
              <button
                type="button"
                onClick={() => onRemoveImage(i)}
                aria-label={`Supprimer la photo ${i + 1}`}
                className="absolute top-2 right-2 w-7 h-7 rounded-[10px] bg-[#111312]/70 hover:bg-[#111312] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : i === images.length ? (
            <label
              key={i}
              className="aspect-[4/3] rounded-[16px] bg-[#FFFFFF] dark:bg-[#141917] border border-dashed border-[#E5E7E6] dark:border-[#262F2B] hover:border-[#0A5C46] dark:hover:border-[#10B981] flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-colors text-[#5A615E] dark:text-[#A1ABA6]"
            >
              <ImagePlus className="w-5 h-5" />
              <span className="text-xs font-medium">
                {lang === "fr" ? "Ajouter" : "Add"}
              </span>
              <input type="file" accept="image/*" className="hidden" onChange={onAddImage} />
            </label>
          ) : (
            <div
              key={i}
              className="aspect-[4/3] rounded-[16px] bg-[#F2F3F2]/50 dark:bg-[#141917]/60 border border-dashed border-[#E5E7E6] dark:border-[#262F2B]"
            />
          )
        )}
      </div>

      {showQuotaAlert && (
        <div
          role="alert"
          className="mt-3 flex items-start gap-2 rounded-[12px] bg-amber-500/10 border border-amber-500/20 px-4 py-3 text-xs text-amber-700 dark:text-amber-300"
        >
          <p className="flex-1">{quotaAttemptMessage}</p>
          <button type="button" onClick={onDismissAlert} aria-label="Fermer" className="cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
}
