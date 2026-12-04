import Link from "next/link";
import Image from "next/image"; // AJOUT ICI
import { MapPin } from "lucide-react";
import { Donation } from "@/types";
import { DonationStatusLabels, ConditionLabels } from "@/lib/translations";

interface DonationCardProps {
  item: Donation;
}

export default function DonationCard({ item }: DonationCardProps) {
  const isGiven = item.status === "GIVEN";
  const isReserved = item.status === "RESERVED";

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    try {
      const date = new Date(dateString);
      return new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short' }).format(date);
    } catch {
      return dateString;
    }
  };

  return (
    <Link
      href={`/dons/${item.id}`}
      className="group bg-white rounded-2xl overflow-hidden border border-slate-200/70 hover:border-emerald-300 hover:shadow-md transition-all flex flex-col"
    >
      <div className="relative aspect-4/3 bg-slate-100 overflow-hidden">
        {/* REMPLACEMENT DE LA BALISE IMG ICI */}
        <Image
          src={item.images[0] || "/images/imgf_objets.png"}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {isGiven ? (
          <span className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-xs text-white text-[11px] font-medium px-2.5 py-1 rounded-full shadow-sm z-10">
            {DonationStatusLabels[item.status] || item.status}
          </span>
        ) : isReserved ? (
          <span className="absolute top-3 right-3 bg-amber-500 text-white text-[11px] font-medium px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1 z-10">
            <span>{DonationStatusLabels[item.status] || item.status}</span>
            {item.queueCount ? `(${item.queueCount} en attente)` : ""}
          </span>
        ) : (
          <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs text-emerald-800 text-[11px] font-medium px-2.5 py-1 rounded-full shadow-sm z-10">
            {DonationStatusLabels[item.status] || item.status}
          </span>
        )}
        
        <span className="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded-md font-medium backdrop-blur-xs z-10">
          {item.images.length}/2 photo{item.images.length > 1 ? "s" : ""}
        </span>
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span className="font-medium text-slate-700 truncate max-w-[130px]">{item.donor.username}</span>
            <span className="text-[10px] text-slate-500 font-medium">{item.category}</span>
          </div>

          <h3 className="font-semibold text-slate-900 text-sm leading-snug line-clamp-2 group-hover:text-emerald-700 transition-colors">
            {item.title}
          </h3>

          <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-1 text-slate-600">
            <MapPin className="w-3 h-3 text-slate-400" />
            <span className="font-medium truncate max-w-[150px]">{item.neighborhood}</span>
          </div>
          <div className="flex flex-col items-end gap-1">
             <span className="px-2 py-0.5 rounded-md bg-slate-100 font-medium text-[11px]">
              {ConditionLabels[item.condition] || item.condition}
            </span>
            <span className="text-[10px] text-slate-400 font-medium">{formatDate(item.createdAt)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}