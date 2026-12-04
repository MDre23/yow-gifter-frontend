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
    <ul className="bg-white rounded-3xl border border-slate-200/70 divide-y divide-slate-100 overflow-hidden">
      {donations.map((item) => {
        const status = STATUS[item.status as keyof typeof STATUS] ?? STATUS.GIVEN;
        return (
          <li key={item.id}>
            <Link href={`/dons/${item.id}`} className="flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors">
              <Image
                src={item.images[0] || "/images/imgf_objets.png"}
                alt={item.title}
                width={56}
                height={56}
                className="w-14 h-14 shrink-0 rounded-2xl object-cover bg-slate-100"
              />
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-slate-900 truncate">{item.title}</h3>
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
