"use client";

import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Copy, Check, Loader2, X } from "lucide-react";
import {
  appointmentService,
  QR_PREFIX,
  type AppointmentItem,
} from "@/services/appointment.service";

interface QrCodeDisplayProps {
  appointment: AppointmentItem;
  onClose: () => void;
}

export default function QrCodeDisplay({
  appointment,
  onClose,
}: QrCodeDisplayProps) {
  const [code, setCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    appointmentService
      .getHandoverCode(appointment.id)
      .then((c) => {
        if (active) setCode(c);
      })
      .catch((err: unknown) => {
        if (active)
          setError(err instanceof Error ? err.message : "Erreur inconnue.");
      });
    return () => {
      active = false;
    };
  }, [appointment.id]);

  const handleCopy = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // silencieux
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-sm overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h3 className="text-base font-semibold text-slate-900">
            Code de remise
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 text-center">
          {error && (
            <div
              role="alert"
              className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700"
            >
              {error}
            </div>
          )}

          {!code && !error && (
            <div className="flex h-64 items-center justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-slate-400" />
            </div>
          )}

          {code && (
            <>
              <div className="mx-auto inline-block rounded-2xl border border-slate-200 bg-white p-4">
                <QRCodeSVG
                  value={`${QR_PREFIX}${code}`}
                  size={200}
                  level="M"
                  bgColor="#ffffff"
                  fgColor="#0A4533"
                />
              </div>

              <p className="mt-4 text-xs text-slate-500">
                Faites scanner ce code par le beneficiaire pour confirmer la
                remise.
              </p>

              <button
                type="button"
                onClick={handleCopy}
                className="mt-3 inline-flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-200"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    <span className="font-mono tracking-wider">{code}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span className="font-mono tracking-wider">{code}</span>
                  </>
                )}
              </button>

              <p className="mt-4 text-[11px] text-slate-400">
                Ce code est confidentiel. Ne le partagez pas en dehors de la
                remise.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}