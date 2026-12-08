
"use client";

import { useState } from "react";
import { Flag, X } from "lucide-react";
import {
  reportService,
  REPORT_REASONS,
  type ReportReason,
} from "@/services/report.service";

interface ReportModalProps {
  userId: number | string;
  username?: string;
  donationId?: number | string;
  isOpen: boolean;
  onClose: () => void;
}

export default function ReportModal({
  userId,
  username,
  donationId,
  isOpen,
  onClose,
}: ReportModalProps) {
  const [reason, setReason] = useState<ReportReason | "">("");
  const [details, setDetails] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason) {
      setError("Veuillez selectionner un motif.");
      return;
    }
    setError(null);
    setIsSubmitting(true);
    try {
      await reportService.reportUser(userId, {
        reason,
        details: details.trim() || undefined,
        donationId: donationId ? Number(donationId) : undefined,
      });
      setSuccess(true);
      window.setTimeout(() => {
        onClose();
        setSuccess(false);
        setReason("");
        setDetails("");
      }, 1500);
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Erreur lors du signalement."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md overflow-hidden rounded-[20px] border border-[#E5E7E6] dark:border-[#262F2B] bg-[#FFFFFF] dark:bg-[#141917] shadow-xl">
        <div className="flex items-center justify-between border-b border-[#E5E7E6] dark:border-[#262F2B] px-5 py-4">
          <div className="flex items-center gap-2">
            <Flag className="h-4 w-4 text-red-500" />
            <h3 className="font-heading text-base font-semibold text-[#111312] dark:text-[#F1F4F2]">
              Signaler {username ? `@${username}` : "cet utilisateur"}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] text-[#5A615E] dark:text-[#A1ABA6] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {success ? (
          <div className="p-6 text-center">
            <p className="text-sm font-medium text-[#0A5C46] dark:text-[#10B981]">
              Signalement transmis. Merci de contribuer a la securite de la
              communaute.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-5">
            {error && (
              <div
                role="alert"
                className="rounded-[12px] border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-600 dark:text-red-400"
              >
                {error}
              </div>
            )}

            <div>
              <span className="mb-2 block text-xs font-medium text-[#111312] dark:text-[#F1F4F2]">
                Motif du signalement
              </span>
              <div className="space-y-2">
                {REPORT_REASONS.map((r) => (
                  <label
                    key={r.value}
                    className="flex cursor-pointer items-center gap-2.5 rounded-[12px] border border-[#E5E7E6] dark:border-[#262F2B] p-2.5 transition-colors hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F]"
                  >
                    <input
                      type="radio"
                      name="reason"
                      value={r.value}
                      checked={reason === r.value}
                      onChange={() => setReason(r.value)}
                      className="h-4 w-4 accent-red-600"
                    />
                    <span className="text-sm text-[#111312] dark:text-[#F1F4F2]">{r.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="report-details"
                className="mb-1.5 block text-xs font-medium text-[#111312] dark:text-[#F1F4F2]"
              >
                Details (optionnel)
              </label>
              <textarea
                id="report-details"
                rows={3}
                maxLength={1000}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Decrivez brievement la situation..."
                className="w-full resize-none rounded-[12px] border border-[#E5E7E6] dark:border-[#262F2B] bg-[#FAFAFA] dark:bg-[#1B221F] px-3 py-2 text-sm text-[#111312] dark:text-[#F1F4F2] placeholder:text-[#5A615E] dark:placeholder:text-[#A1ABA6] focus:border-[#0A5C46] dark:focus:border-[#10B981] focus:outline-none"
              />
              <span className="mt-1 block text-right text-[11px] text-[#5A615E] dark:text-[#A1ABA6]">
                {details.length}/1000
              </span>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="h-10 rounded-[12px] px-4 text-sm font-medium text-[#5A615E] dark:text-[#A1ABA6] transition-colors hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F] cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !reason}
                className="h-10 rounded-[12px] bg-red-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? "Envoi..." : "Signaler"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}