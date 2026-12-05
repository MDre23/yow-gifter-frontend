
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2">
            <Flag className="h-4 w-4 text-red-600" />
            <h3 className="text-base font-semibold text-slate-900">
              Signaler {username ? `@${username}` : "cet utilisateur"}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {success ? (
          <div className="p-6 text-center">
            <p className="text-sm font-medium text-emerald-700">
              Signalement transmis. Merci de contribuer a la securite de la
              communaute.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-5">
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700"
              >
                {error}
              </div>
            )}

            <div>
              <span className="mb-2 block text-sm font-medium text-slate-700">
                Motif du signalement
              </span>
              <div className="space-y-2">
                {REPORT_REASONS.map((r) => (
                  <label
                    key={r.value}
                    className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 p-2.5 transition-colors hover:bg-slate-50"
                  >
                    <input
                      type="radio"
                      name="reason"
                      value={r.value}
                      checked={reason === r.value}
                      onChange={() => setReason(r.value)}
                      className="h-4 w-4 accent-red-600"
                    />
                    <span className="text-sm text-slate-800">{r.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="report-details"
                className="mb-1.5 block text-sm font-medium text-slate-700"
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
                className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#004e3e] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#004e3e]/15"
              />
              <span className="mt-1 block text-right text-[11px] text-slate-400">
                {details.length}/1000
              </span>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="h-10 rounded-xl px-4 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !reason}
                className="h-10 rounded-xl bg-red-600 px-5 text-sm font-medium text-white transition-colors hover:bg-red-700 disabled:opacity-50"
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