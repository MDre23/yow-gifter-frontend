import Link from "next/link";
import Image from "next/image";
import { Donation } from "@/types";
import { DonationStatusLabels, ConditionLabels } from "@/lib/translations";

interface DonationCardProps {
  item: Donation;
  priority?: boolean;
}

function formatRelativeDate(dateString: string) {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "";
  const diffMin = Math.max(0, Math.floor((Date.now() - date.getTime()) / 60000));
  const diffH = Math.floor(diffMin / 60);
  const diffD = Math.floor(diffH / 24);
  if (diffMin < 60) return `il y a ${diffMin} min`;
  if (diffH < 24) return `il y a ${diffH}h`;
  if (diffD < 7) return `il y a ${diffD}j`;
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short" }).format(date);
}

export default function DonationCard({ item, priority = false }: DonationCardProps) {
  const isAvailable = item.status === "AVAILABLE";
  const statusClass =
    item.status === "GIVEN"
      ? "bg-slate-900 text-white"
      : item.status === "RESERVED"
      ? "bg-amber-500 text-white"
      : "bg-white text-emerald-800";

  return (
    <Link href={`/dons/${item.id}`} className="group flex flex-col min-w-0">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-slate-100">
        <Image
          src={item.images[0] || "/images/imgf_objets.png"}
          alt={item.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 240px"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className={`object-cover transition-transform duration-300 group-hover:scale-[1.03] ${isAvailable ? "" : "opacity-80"}`}
        />
        {!isAvailable && (
          <span className={`absolute top-2.5 left-2.5 ${statusClass} text-[11px] font-medium px-2.5 py-1 rounded-full shadow-sm`}>
            {DonationStatusLabels[item.status] || item.status}
            {item.status === "RESERVED" && item.queueCount ? ` · ${item.queueCount}` : ""}
          </span>
        )}
        <span className="absolute bottom-2.5 left-2.5 bg-white/90 backdrop-blur-sm text-slate-800 text-[11px] font-medium px-2.5 py-1 rounded-full">
          {ConditionLabels[item.condition] || item.condition}
        </span>
      </div>

      <div className="pt-2.5 px-0.5 space-y-0.5">
        <h3 className="text-sm font-semibold text-slate-900 leading-snug truncate">{item.title}</h3>
        <p className="text-xs text-slate-500 truncate">{item.category}</p>
        <p className="text-xs text-slate-500 truncate">
          {item.neighborhood}
          {item.createdAt ? ` · ${formatRelativeDate(item.createdAt)}` : ""}
        </p>
      </div>
    </Link>
  );
}
