"use client";

import { ShieldCheck, Flag } from "lucide-react";
import { formatImageUrl } from "@/services/donation.service";
import { useUiPreferences } from "@/providers";

interface DonorCardProps {
  username: string;
  avatarUrl?: string | null;
  neighborhood: string;
  campusBadge?: string;
  onReport?: () => void;
}

export default function DonorCard({
  username,
  avatarUrl,
  neighborhood,
  campusBadge,
  onReport,
}: DonorCardProps) {
  const { lang } = useUiPreferences();

  return (
    <div className="space-y-4 pt-5 border-t border-[#E5E7E6] dark:border-[#262F2B]">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-full bg-[#EFF5F1] dark:bg-[#0F1915] text-[#0A5C46] dark:text-[#10B981] font-semibold flex items-center justify-center text-xs shrink-0 overflow-hidden">
            {avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={formatImageUrl(avatarUrl)} alt={username} className="w-full h-full object-cover" />
            ) : (
              username.slice(0, 2).toUpperCase()
            )}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-sm font-semibold text-[#111312] dark:text-[#F1F4F2] truncate">
                {username}
              </span>
              {campusBadge && (
                <span className="text-xs font-medium text-[#0A5C46] dark:text-[#10B981]">
                  · {lang === "fr" ? "Vérifié" : "Verified"}
                </span>
              )}
            </div>
            <p className="text-xs text-[#5A615E] dark:text-[#A1ABA6] truncate">{neighborhood}</p>
          </div>
        </div>

        {onReport && (
          <button
            type="button"
            onClick={onReport}
            aria-label={lang === "fr" ? "Signaler" : "Report"}
            title={lang === "fr" ? "Signaler" : "Report"}
            className="w-8 h-8 rounded-[10px] flex items-center justify-center text-[#5A615E] dark:text-[#A1ABA6] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F] hover:text-red-500 transition-colors cursor-pointer shrink-0"
          >
            <Flag className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex items-center gap-2 text-xs text-[#5A615E] dark:text-[#A1ABA6]">
        <ShieldCheck className="w-4 h-4 text-[#5A615E] dark:text-[#A1ABA6] shrink-0" />
        <span>
          {lang === "fr"
            ? "Votre numéro reste privé jusqu'au rendez-vous."
            : "Your phone number stays private until the meeting."}
        </span>
      </div>
    </div>
  );
}
