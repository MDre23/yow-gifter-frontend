"use client";

import Link from "next/link";
import { MapPin, Pencil } from "lucide-react";
import { parseLocation } from "@/services/auth.service";
import { formatImageUrl } from "@/services/donation.service";
import { useUiPreferences } from "@/providers";

interface ProfileCardProps {
  username: string;
  avatarUrl?: string | null;
  city: string;
  neighborhood: string;
  bio?: string;
  donationsCount: number;
  receivedCount: number;
}

export default function ProfileCard({
  username,
  avatarUrl,
  city,
  neighborhood,
  bio,
  donationsCount,
  receivedCount,
}: ProfileCardProps) {
  const { lang } = useUiPreferences();
  const location = parseLocation(city, neighborhood);

  return (
    <section className="mb-8 space-y-4">
      <div className="flex items-center gap-4 sm:gap-5">
        <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-full bg-[#EFF5F1] dark:bg-[#0F1915] text-[#0A5C46] dark:text-[#10B981] font-bold text-xl sm:text-2xl flex items-center justify-center overflow-hidden">
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={formatImageUrl(avatarUrl)}
              alt={username}
              className="w-full h-full object-cover"
            />
          ) : (
            username.slice(0, 2).toUpperCase()
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h1 className="font-heading text-xl sm:text-2xl font-bold text-[#111312] dark:text-[#F1F4F2] truncate">
            {username}
          </h1>
          <p className="flex items-center gap-1.5 text-xs sm:text-sm text-[#5A615E] dark:text-[#A1ABA6] mt-0.5 truncate">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>
              {location.neighborhood}, {location.city}
            </span>
          </p>
          <p className="text-xs text-[#5A615E] dark:text-[#A1ABA6] mt-1">
            <span className="font-semibold text-[#111312] dark:text-[#F1F4F2]">
              {donationsCount}
            </span>{" "}
            {lang === "fr" ? "Dons publiés" : "Items posted"} ·{" "}
            <span className="font-semibold text-[#111312] dark:text-[#F1F4F2]">
              {receivedCount}
            </span>{" "}
            {lang === "fr" ? "Reçus" : "Received"}
          </p>
        </div>

        <Link
          href="/profil/modifier"
          aria-label={lang === "fr" ? "Modifier le profil" : "Edit profile"}
          className="shrink-0 inline-flex items-center gap-1.5 h-9 px-3.5 rounded-[12px] bg-[#FFFFFF] dark:bg-[#141917] border border-[#E5E7E6] dark:border-[#262F2B] text-xs font-medium text-[#111312] dark:text-[#F1F4F2] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F] transition-colors"
        >
          <Pencil className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{lang === "fr" ? "Modifier" : "Edit"}</span>
        </Link>
      </div>

      {bio && (
        <p className="text-sm text-[#5A615E] dark:text-[#A1ABA6] leading-relaxed">{bio}</p>
      )}
    </section>
  );
}
