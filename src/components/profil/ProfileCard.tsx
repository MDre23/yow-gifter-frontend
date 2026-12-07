"use client";

import Link from "next/link";
import { MapPin, Pencil, Gift, PackageCheck } from "lucide-react";
import { parseLocation } from "@/services/auth.service";
import { formatImageUrl } from "@/services/donation.service";

interface ProfileCardProps {
  username: string;
  avatarUrl?: string | null;
  city: string;
  neighborhood: string;
  donationsCount: number;
  receivedCount: number;
}

export default function ProfileCard({
  username,
  avatarUrl,
  city,
  neighborhood,
  donationsCount,
  receivedCount,
}: ProfileCardProps) {
  const location = parseLocation(city, neighborhood);

  return (
    <section className="bg-white rounded-[28px] shadow-[0_6px_24px_rgba(15,23,42,0.05)] p-5 sm:p-6 mb-6">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-full bg-[#004e3e] text-white font-semibold text-xl sm:text-2xl flex items-center justify-center overflow-hidden">
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={formatImageUrl(avatarUrl)} alt={username} className="w-full h-full object-cover" />
          ) : (
            username.slice(0, 2).toUpperCase()
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold text-slate-900 truncate">{username}</h1>
          <p className="flex items-center gap-1 text-sm text-slate-500 mt-0.5 truncate">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            {location.neighborhood}, {location.city}
          </p>
        </div>

        <Link
          href="/profil/modifier"
          aria-label="Modifier le profil"
          className="shrink-0 inline-flex items-center gap-2 h-11 min-w-11 justify-center px-3 sm:px-4 rounded-full bg-[#f4f6f5] text-sm font-medium text-slate-700 hover:bg-[#e6f0ee] transition-colors"
        >
          <Pencil className="w-4 h-4" />
          <span className="hidden sm:inline">Modifier</span>
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-5">
        {[
          { icon: Gift, value: donationsCount, label: "Dons publiés" },
          { icon: PackageCheck, value: receivedCount, label: "Objets reçus" },
        ].map(({ icon: Icon, value, label }) => (
          <div key={label} className="flex items-center gap-2.5 rounded-[22px] bg-[#e6f0ee] p-2.5 pr-3">
            <span className="w-10 h-10 shrink-0 rounded-full bg-white text-[#004e3e] flex items-center justify-center">
              <Icon className="w-[18px] h-[18px]" />
            </span>
            <span className="min-w-0">
              <span className="block text-lg font-bold leading-tight text-slate-900">{value}</span>
              <span className="block text-[11px] leading-tight text-slate-600">{label}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}