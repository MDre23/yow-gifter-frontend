import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Donation } from "@/types";

interface UserDonationsListProps {
  donations: Donation[];
}

const STATUS = {
  AVAILABLE: { label: "Disponible", className: "bg-emerald-50 text-emerald-700" },
  RESERVED: { label: "Réservé", className: "bg-amber-50 text-amber-700" },
  GIVEN: { label: "Donné", className: "bg-slate-100 text-slate-600" },
} as const;

export default function UserDonationsList({ donations }: UserDonationsListProps) {
  return (
    <ul className="space-y-3">
      {donations.map((item) => {
        const status = STATUS[item.status as keyof typeof STATUS] ?? STATUS.GIVEN;
        return (
          <li key={item.id} className="bg-white rounded-[24px] shadow-[0_6px_24px_rgba(15,23,42,0.05)] overflow-hidden">
            <Link href={`/dons/${item.id}`} className="flex items-center gap-4 p-3 pr-4 hover:bg-[#fafbfb] transition-colors">
              <Image
                src={item.images[0] || "/images/imgf_objets.png"}
                alt={item.title}
                width={64}
                height={64}
                className="w-16 h-16 shrink-0 rounded-[18px] object-cover bg-[#f4f6f5]"
              />
              <div className="flex-1 min-w-0">
                <h3 className="text-[15px] font-semibold text-slate-900 truncate">{item.title}</h3>
                <p className="text-xs text-slate-500 mt-0.5 truncate">
                  {item.category} · {item.neighborhood}
                </p>
              </div>
              <span className={`shrink-0 text-xs font-medium px-2.5 py-1 rounded-full ${status.className}`}>
                {status.label}
              </span>
              <ChevronRight className="w-4 h-4 shrink-0 text-slate-300" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
