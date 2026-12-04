import Link from "next/link";
import Image from "next/image";
import { MapPin, Clock, Package } from "lucide-react";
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
      const diffMs = Date.now() - date.getTime();
      const diffMin = Math.floor(diffMs / 60000);
      const diffH = Math.floor(diffMin / 60);
      const diffD = Math.floor(diffH / 24);
      if (diffMin < 60) return `il y a ${diffMin} min`;
      if (diffH < 24) return `il y a ${diffH}h`;
      if (diffD < 7) return `il y a ${diffD}j`;
      return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short" }).format(date);
    } catch { return dateString; }
  };

  const statusConfig = isGiven
    ? { bg: "bg-slate-900/90", text: "text-white", icon: <Package className="w-3 h-3" /> }
    : isReserved
    ? { bg: "bg-amber-500/95", text: "text-white", icon: <Clock className="w-3 h-3" /> }
    : { bg: "bg-white/95", text: "text-emerald-800", icon: <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> };

  return (
    <Link
      href={`/dons/${item.id}`}
      className="group bg-white rounded-xl overflow-hidden border border-slate-200/60 hover:border-slate-300 hover:shadow-md transition-all duration-200 flex flex-col"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
        <Image
          src={item.images[0] || "/images/imgf_objets.png"}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/30 to-transparent" />
        
        <span className={`absolute top-2.5 right-2.5 ${statusConfig.bg} backdrop-blur-md ${statusConfig.text} text-[10px] font-semibold px-2 py-1 rounded-md shadow-sm flex items-center gap-1.5`}>
          {statusConfig.icon}
          {DonationStatusLabels[item.status] || item.status}
          {isReserved && item.queueCount ? ` (${item.queueCount})` : ""}
        </span>
        
        <span className="absolute bottom-2 right-2 bg-black/50 backdrop-blur-sm text-white text-[9px] px-1.5 py-0.5 rounded font-medium z-10">
          {item.images.length}/2
        </span>
        
        <span className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm text-slate-800 text-[10px] font-semibold px-2 py-0.5 rounded shadow-sm z-10">
          {item.category}
        </span>
      </div>

      {/* Contenu */}
      <div className="p-3.5 flex-1 flex flex-col">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 text-[9px] font-bold shrink-0">
            {item.donor.username.slice(0, 2).toUpperCase()}
          </div>
          <span className="text-[11px] font-medium text-slate-500 truncate">{item.donor.username}</span>
          <span className="text-[10px] text-slate-400 ml-auto">{formatDate(item.createdAt)}</span>
        </div>

        <h3 className="font-semibold text-slate-900 text-sm leading-tight line-clamp-2 group-hover:text-[#004e3e] transition-colors mb-1">
          {item.title}
        </h3>

        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-3 flex-1">
          {item.description}
        </p>

        <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2 mt-auto">
          <div className="flex items-center gap-1 text-slate-600 min-w-0">
            <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
            <span className="text-[10px] font-medium truncate">{item.neighborhood}</span>
          </div>
          <span className="text-[9px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded bg-slate-50 text-slate-500 border border-slate-100 shrink-0">
            {ConditionLabels[item.condition] || item.condition}
          </span>
        </div>
      </div>
    </Link>
  );
}