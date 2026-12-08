"use client";

import Link from "next/link";
import { MessageSquare } from "lucide-react";
import { useUiPreferences } from "@/providers";

interface FifoQueueSectionProps {
  userQueueStatus: "NONE" | "PRIORITY" | "WAITING";
  queuePosition: number;
  totalQueue: number;
  timeLeft: number;
  formatTime: (seconds: number) => string;
  onJoinQueue: () => void;
  onCancelRequest: () => void;
  donationId?: string;
}

export default function FifoQueueSection({
  userQueueStatus,
  queuePosition,
  totalQueue,
  timeLeft,
  formatTime,
  onJoinQueue,
  onCancelRequest,
  donationId,
}: FifoQueueSectionProps) {
  const { lang } = useUiPreferences();
  const messagesLink = donationId ? `/messages?donation=${donationId}` : "/messages";

  return (
    <div className="pt-5 border-t border-[#E5E7E6] dark:border-[#262F2B]">
      {userQueueStatus === "PRIORITY" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded-[10px] bg-[#EFF5F1] dark:bg-[#0F1915] text-[#0A5C46] dark:text-[#10B981] text-xs font-semibold">
              {lang === "fr" ? "Prioritaire (#1)" : "Priority (#1)"}
            </span>
            <span className="text-xs font-mono font-semibold text-[#5A615E] dark:text-[#A1ABA6]">
              {lang === "fr" ? "Délai :" : "Time left:"} {formatTime(timeLeft)}
            </span>
          </div>

          <p className="text-xs text-[#5A615E] dark:text-[#A1ABA6] leading-relaxed">
            {lang === "fr"
              ? "Vous êtes le premier demandeur pour cet objet. Convenez du rendez-vous avec le donateur."
              : "You are first in line for this item. Schedule a pickup with the donor."}
          </p>

          <div className="flex flex-col gap-2.5">
            <Link
              href={messagesLink}
              className="w-full h-11 bg-[#0A5C46] hover:bg-[#084B39] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07241B] font-semibold text-sm rounded-[12px] flex items-center justify-center gap-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>
                {lang === "fr" ? "Contacter & fixer le RDV" : "Message & schedule pickup"}
              </span>
            </Link>

            <button
              type="button"
              onClick={onCancelRequest}
              className="w-full h-10 bg-[#FFFFFF] dark:bg-[#141917] hover:bg-red-500/10 text-red-600 dark:text-red-400 border border-[#E5E7E6] dark:border-[#262F2B] text-xs font-semibold rounded-[12px] transition-colors cursor-pointer"
            >
              {lang === "fr"
                ? "Se désister (céder au suivant)"
                : "Step aside (pass to next person)"}
            </button>
          </div>
        </div>
      )}

      {userQueueStatus === "WAITING" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded-[10px] bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-semibold">
              {lang === "fr" ? `Position #${queuePosition}` : `Position #${queuePosition}`}
            </span>
            <span className="text-xs text-[#5A615E] dark:text-[#A1ABA6]">
              {totalQueue} {lang === "fr" ? "en file" : "in queue"}
            </span>
          </div>

          <p className="text-xs text-[#5A615E] dark:text-[#A1ABA6] leading-relaxed">
            {lang === "fr"
              ? "Un autre bénéficiaire est en échange avec le donateur. S'il se désiste, vous passez au rang supérieur."
              : "Another neighbor is currently coordinating pickup. If they step aside, you move up automatically."}
          </p>

          <button
            type="button"
            onClick={onCancelRequest}
            className="w-full h-10 bg-[#FFFFFF] dark:bg-[#141917] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F] text-[#5A615E] dark:text-[#A1ABA6] border border-[#E5E7E6] dark:border-[#262F2B] text-xs font-semibold rounded-[12px] transition-colors cursor-pointer"
          >
            {lang === "fr" ? "Quitter la file d'attente" : "Leave queue"}
          </button>
        </div>
      )}

      {userQueueStatus === "NONE" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#5A615E] dark:text-[#A1ABA6]">
              {lang === "fr" ? "Attribution par ordre d'arrivée." : "Assigned first come, first served."}
            </span>
            <span className="text-[#5A615E] dark:text-[#A1ABA6]">
              {totalQueue === 0
                ? lang === "fr"
                  ? "Aucune demande"
                  : "No requests"
                : `${totalQueue} ${lang === "fr" ? "en file" : "in queue"}`}
            </span>
          </div>

          <button
            type="button"
            onClick={onJoinQueue}
            className="w-full h-12 bg-[#0A5C46] hover:bg-[#084B39] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07241B] font-semibold text-sm rounded-[12px] transition-colors flex items-center justify-center cursor-pointer"
          >
            {lang === "fr" ? "Demander cet objet" : "Request this item"}
          </button>
        </div>
      )}
    </div>
  );
}
