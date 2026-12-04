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
  PRIORITY: "bg-emerald-50 text-emerald-700",
  WAITING: "bg-amber-50 text-amber-700",
  COMPLETED: "bg-slate-100 text-slate-600",
};

export default function UserRequestsList({ requests }: UserRequestsListProps) {
  return (
    <ul className="bg-white rounded-3xl border border-slate-200/70 divide-y divide-slate-100 overflow-hidden">
      {requests.map((req) => (
        <li key={req.id} className="flex items-center gap-4 p-4">
          <Link href={`/dons/${req.donationId}`} className="flex flex-1 min-w-0 items-center gap-4">
            <Image
              src={req.image || "/images/imgf_objets.png"}
              alt={req.title}
              width={56}
              height={56}
              className="w-14 h-14 shrink-0 rounded-2xl object-cover bg-slate-100"
            />
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-slate-900 truncate">{req.title}</h3>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${STATUS_CLASS[req.status] ?? "bg-slate-100 text-slate-600"}`}>
                  {RequestStatusLabels[req.status] || req.status}
                  {req.status === "WAITING" && ` · n°${req.position}`}
                </span>
                {req.expiresAt && <span className="text-xs text-amber-700">Avant {req.expiresAt}</span>}
                <span className="text-xs text-slate-400">{req.requestedAt}</span>
              </div>
            </div>
          </Link>

          {req.status === "PRIORITY" && (
            <Link
              href="/messages"
              aria-label="Fixer le rendez-vous"
              className="shrink-0 inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-[#004e3e] hover:bg-[#0d6854] text-white text-xs font-medium transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Rendez-vous</span>
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
