import Link from "next/link";
import { MapPin, Pencil } from "lucide-react";

interface ProfileCardProps {
  username: string;
  city: string;
  neighborhood: string;
  donationsCount: number;
  receivedCount: number;
}

export default function ProfileCard({
  username,
  city,
  neighborhood,
  donationsCount,
  receivedCount,
}: ProfileCardProps) {
  return (
    <section className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/70 mb-6">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-full bg-[#004e3e] text-white font-semibold text-xl sm:text-2xl flex items-center justify-center">
          {username.slice(0, 2).toUpperCase()}
        </div>

        <div className="flex-1 min-w-0">
          <h1 className="text-lg sm:text-xl font-semibold text-slate-900 truncate">{username}</h1>
          <p className="flex items-center gap-1 text-sm text-slate-500 mt-0.5 truncate">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            {neighborhood}, {city}
          </p>
        </div>

        <Link
          href="/profil/modifier"
          aria-label="Modifier le profil"
          className="shrink-0 inline-flex items-center gap-2 h-10 px-4 rounded-full border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
        >
          <Pencil className="w-4 h-4" />
          <span className="hidden sm:inline">Modifier</span>
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-5">
        <div className="rounded-2xl bg-slate-50 px-4 py-3">
          <span className="block text-xl font-semibold text-slate-900">{donationsCount}</span>
          <span className="text-xs text-slate-500">Dons publiés</span>
        </div>
        <div className="rounded-2xl bg-slate-50 px-4 py-3">
          <span className="block text-xl font-semibold text-slate-900">{receivedCount}</span>
          <span className="text-xs text-slate-500">Objets reçus</span>
        </div>
      </div>
    </section>
  );
}
