"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, MapPin, MessageSquare, QrCode, ScanLine, CheckCircle2 } from "lucide-react";
import { formatImageUrl } from "@/services/donation.service";
import { appointmentService, type AppointmentItem } from "@/services/appointment.service";
import QrCodeDisplay from "./QrCodeDisplay";
import QrCodeScanner from "./QrCodeScanner";

interface AppointmentCardProps {
  appointment: AppointmentItem;
  onUpdated: (updated: AppointmentItem) => void;
}

export default function AppointmentCard({ appointment, onUpdated }: AppointmentCardProps) {
  const [showQr, setShowQr] = useState(false);
  const [showScanner, setShowScanner] = useState(false);

  const isScheduled = appointment.status === "SCHEDULED";
  const isCompleted = appointment.status === "COMPLETED";
  const isDonor = appointment.role === "DONOR";
  const otherName = appointment.counterpart.firstName || appointment.counterpart.username;

  const handleConfirm = async (code: string) => {
    const updated = await appointmentService.confirmHandover(appointment.id, code);
    onUpdated(updated);
  };

  return (
    <>
      <div className="flex items-center gap-4 rounded-[24px] bg-white p-3 pr-4 shadow-[0_6px_24px_rgba(15,23,42,0.05)]">
        <Link
          href={`/dons/${appointment.donationId}`}
          className="flex min-w-0 flex-1 items-center gap-3"
        >
          <img
            src={formatImageUrl(appointment.donationImageUrl)}
            alt={appointment.donationTitle}
            className="h-16 w-16 shrink-0 rounded-[18px] bg-[#f4f6f5] object-cover"
          />
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-[15px] font-semibold text-slate-900">
              {appointment.donationTitle}
            </h3>
            <p className="mt-0.5 truncate text-xs text-slate-500">
              {isDonor ? "Avec" : "Chez"} {otherName}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-slate-600">
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3 shrink-0 text-slate-400" />
                <span className="font-medium">{formatDateShort(appointment.scheduledAt)}</span>
              </span>
              <span className="flex min-w-0 items-center gap-1">
                <MapPin className="h-3 w-3 shrink-0 text-slate-400" />
                <span className="truncate">{appointment.location}</span>
              </span>
            </div>
          </div>
        </Link>

        {isCompleted && (
          <span className="hidden shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700 sm:inline-flex">
            <CheckCircle2 className="h-3 w-3" />
            Remis
          </span>
        )}

        {isScheduled && (
          <div className="flex shrink-0 items-center gap-1.5">
            {isDonor ? (
              <button
                type="button"
                onClick={() => setShowQr(true)}
                aria-label="Afficher le QR code"
                title="Afficher le QR code"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#004e3e] text-white transition-colors hover:bg-[#0d6854]"
              >
                <QrCode className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowScanner(true)}
                aria-label="Scanner le QR code"
                title="Scanner le QR code"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#004e3e] text-white transition-colors hover:bg-[#0d6854]"
              >
                <ScanLine className="h-4 w-4" />
              </button>
            )}
            <Link
              href="/messages"
              aria-label="Ouvrir la conversation"
              title="Ouvrir la conversation"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100"
            >
              <MessageSquare className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>

      {showQr && <QrCodeDisplay appointment={appointment} onClose={() => setShowQr(false)} />}
      {showScanner && <QrCodeScanner onDetected={handleConfirm} onClose={() => setShowScanner(false)} />}
    </>
  );
}

function formatDateShort(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}