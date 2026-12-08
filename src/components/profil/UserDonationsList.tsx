import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Donation } from "@/types";

interface UserDonationsListProps {
  donations: Donation[];
}

const STATUS = {
  AVAILABLE: { label: "Disponible", className: "text-[#0A5C46] dark:text-[#10B981]" },
  RESERVED: { label: "Réservé", className: "text-amber-600 dark:text-amber-400" },
  GIVEN: { label: "Donné", className: "text-[#5A615E] dark:text-[#A1ABA6]" },
} as const;

export default function UserDonationsList({ donations }: UserDonationsListProps) {
  return (
    <ul className="divide-y divide-[#E5E7E6] dark:divide-[#262F2B]">
      {donations.map((item) => {
        const status = STATUS[item.status as keyof typeof STATUS] ?? STATUS.GIVEN;
        return (
          <li key={item.id}>
            <Link
              href={`/dons/${item.id}`}
              className="flex items-center gap-3.5 py-3.5 hover:opacity-90 transition-opacity"
            >
              <Image
                src={item.images[0] || "/images/imgf_objets.png"}
                alt={item.title}
                width={48}
                height={48}
                className="w-12 h-12 shrink-0 rounded-[12px] object-cover bg-[#F2F3F2] dark:bg-[#1B221F]"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-heading text-sm sm:text-[15px] font-semibold text-[#111312] dark:text-[#F1F4F2] truncate">
                  {item.title}
                </h3>
                <p className="text-xs text-[#5A615E] dark:text-[#A1ABA6] mt-0.5 truncate">
                  <span className={`font-medium ${status.className}`}>{status.label}</span>
                  {" · "}
                  {item.category} · {item.neighborhood}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 shrink-0 text-[#5A615E] dark:text-[#A1ABA6]" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
