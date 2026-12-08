import Link from "next/link";
import Image from "next/image";
import { MessageSquare } from "lucide-react";
import { RequestStatusLabels } from "@/lib/translations";

export interface RequestItem {
  id: string;
  donationId: string;
  title: string;
  image: string;
  donorName: string;
  status: string;
  position: number;
  requestedAt: string;
  expiresAt?: string;
}

interface UserRequestsListProps {
  requests: RequestItem[];
}

const STATUS_CLASS: Record<string, string> = {
  PRIORITY: "text-[#0A5C46] dark:text-[#10B981]",
  WAITING: "text-amber-600 dark:text-amber-400",
  COMPLETED: "text-[#5A615E] dark:text-[#A1ABA6]",
};

export default function UserRequestsList({ requests }: UserRequestsListProps) {
  return (
    <ul className="divide-y divide-[#E5E7E6] dark:divide-[#262F2B]">
      {requests.map((req) => (
        <li key={req.id} className="flex items-center gap-3.5 py-3.5">
          <Link href={`/dons/${req.donationId}`} className="flex flex-1 min-w-0 items-center gap-3.5">
            <Image
              src={req.image || "/images/imgf_objets.png"}
              alt={req.title}
              width={48}
              height={48}
              className="w-12 h-12 shrink-0 rounded-[12px] object-cover bg-[#F2F3F2] dark:bg-[#1B221F]"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-heading text-sm sm:text-[15px] font-semibold text-[#111312] dark:text-[#F1F4F2] truncate">
                {req.title}
              </h3>
              <p className="text-xs text-[#5A615E] dark:text-[#A1ABA6] mt-0.5 truncate">
                <span className={`font-medium ${STATUS_CLASS[req.status] ?? ""}`}>
                  {RequestStatusLabels[req.status] || req.status}
                  {req.status === "WAITING" && ` · #${req.position}`}
                </span>
                {req.expiresAt && ` · Avant ${req.expiresAt}`}
                {req.requestedAt && ` · ${req.requestedAt}`}
              </p>
            </div>
          </Link>

          {req.status === "PRIORITY" && (
            <Link
              href={`/messages?donation=${req.donationId}`}
              aria-label="Messages"
              className="shrink-0 inline-flex items-center gap-1.5 h-9 px-3.5 rounded-[12px] bg-[#0A5C46] hover:bg-[#084B39] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07241B] text-xs font-semibold transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Messages</span>
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
