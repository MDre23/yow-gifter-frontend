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

  return (
    <Link href={`/dons/${item.id}`} className="group flex flex-col min-w-0">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] bg-[#F2F3F2] dark:bg-[#1B221F]">
        <Image
          src={item.images[0] || "/images/imgf_objets.png"}
          alt={item.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className={`object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
            isAvailable ? "" : "opacity-85"
          }`}
        />
        {!isAvailable && (
          <span className="absolute top-2.5 left-2.5 bg-[#111312]/80 backdrop-blur-sm text-white text-[11px] font-medium px-2.5 py-1 rounded-[10px]">
            {DonationStatusLabels[item.status] || item.status}
            {item.status === "RESERVED" && item.queueCount ? ` · ${item.queueCount}` : ""}
          </span>
        )}
      </div>

      <div className="pt-2.5 space-y-0.5">
        <p className="text-xs text-[#5A615E] dark:text-[#A1ABA6] truncate">
          {item.category} · {ConditionLabels[item.condition] || item.condition}
        </p>
        <h3 className="font-heading text-[15px] font-semibold text-[#111312] dark:text-[#F1F4F2] leading-snug truncate group-hover:text-[#0A5C46] dark:group-hover:text-[#10B981] transition-colors">
          {item.title}
        </h3>
        <p className="text-xs text-[#5A615E] dark:text-[#A1ABA6] truncate">
          {item.neighborhood}
          {item.city ? `, ${item.city}` : ""}
          {item.createdAt ? ` · ${formatRelativeDate(item.createdAt)}` : ""}
        </p>
      </div>
    </Link>
  );
}
