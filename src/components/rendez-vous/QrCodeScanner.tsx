"use client";

import { useEffect, useRef, useState } from "react";
import jsQR from "jsqr";
import { Camera, Loader2, X, AlertTriangle } from "lucide-react";
import { QR_PREFIX } from "@/services/appointment.service";

interface QrCodeScannerProps {
  onDetected: (code: string) => Promise<void>;
  onClose: () => void;
}

const SCAN_INTERVAL_MS = 250;

export default function QrCodeScanner({
  onDetected,
  onClose,
}: QrCodeScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [status, setStatus] = useState<
    "starting" | "scanning" | "processing" | "error"
  >("starting");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let rafId: number | null = null;
    let lastScanAt = 0;
    let detected = false;

    const stop = () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
    };

    const tick = (time: number) => {
      if (cancelled || detected) return;

      if (time - lastScanAt < SCAN_INTERVAL_MS) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      lastScanAt = time;

      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (video && canvas && video.readyState === video.HAVE_ENOUGH_DATA) {
        const width = video.videoWidth;
        const height = video.videoHeight;
        if (width && height) {
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d", { willReadFrequently: true });
          if (ctx) {
            ctx.drawImage(video, 0, 0, width, height);
            const imageData = ctx.getImageData(0, 0, width, height);
            const result = jsQR(imageData.data, width, height, {
              inversionAttempts: "dontInvert",
            });

            if (result?.data?.startsWith(QR_PREFIX)) {
              const raw = result.data.slice(QR_PREFIX.length).trim();
              if (raw) {
                detected = true;
                setStatus("processing");
                stop();
                void handleDetected(raw);
                return;
              }
            }
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    const handleDetected = async (code: string) => {
      try {
        await onDetected(code);
        if (!cancelled) onClose();
      } catch (err: unknown) {
        detected = false;
        setError(
          err instanceof Error ? err.message : "Code invalide ou expire."
        );
        setStatus("scanning");
        // relancer une animation frame si l'utilisateur veut reessayer
        if (videoRef.current?.srcObject) {
          lastScanAt = 0;
          rafId = requestAnimationFrame(tick);
        }
      }
    };

    const start = async () => {
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error(
            "Votre navigateur ne supporte pas l'acces camera. Utilisez HTTPS."
          );
        }
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
          setStatus("scanning");
          rafId = requestAnimationFrame(tick);
        }
      } catch (err: unknown) {
        if (cancelled) return;
        setStatus("error");
        setError(
          err instanceof Error
            ? err.message
            : "Impossible d'acceder a la camera."
        );
      }
    };

    start();

    return () => {
      cancelled = true;
      stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="w-full max-w-sm overflow-hidden rounded-[20px] border border-[#E5E7E6] dark:border-[#262F2B] bg-[#FFFFFF] dark:bg-[#141917] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E5E7E6] dark:border-[#262F2B] px-5 py-4">
          <h3 className="font-heading text-base font-semibold text-[#111312] dark:text-[#F1F4F2]">
            Scanner le code de remise
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] text-[#5A615E] dark:text-[#A1ABA6] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative aspect-square w-full overflow-hidden bg-[#0B0E0D]">
          <video
            ref={videoRef}
            playsInline
            muted
            className="h-full w-full object-cover"
          />
          <canvas ref={canvasRef} className="hidden" />

          {status === "starting" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white/80">
              <Loader2 className="h-6 w-6 animate-spin" />
              <span className="text-xs">Démarrage de la caméra...</span>
            </div>
          )}

          {status === "processing" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#07241B]/80 text-white">
              <Loader2 className="h-6 w-6 animate-spin" />
              <span className="text-xs">Validation en cours...</span>
            </div>
          )}

          {status === "scanning" && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="h-48 w-48 rounded-[16px] border-2 border-[#10B981] shadow-[0_0_0_9999px_rgba(0,0,0,0.45)]" />
            </div>
          )}

          {status === "error" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center text-white">
              <AlertTriangle className="h-6 w-6 text-amber-400" />
              <span className="text-xs">{error}</span>
            </div>
          )}
        </div>

        <div className="space-y-3 p-5">
          {error && status === "scanning" && (
            <div
              role="alert"
              className="rounded-[12px] border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-600 dark:text-red-400"
            >
              {error}
            </div>
          )}
          <p className="flex items-center gap-2 text-xs text-[#5A615E] dark:text-[#A1ABA6]">
            <Camera className="h-3.5 w-3.5 shrink-0" />
            Positionnez le QR code du donateur dans le cadre.
          </p>
        </div>
      </div>
    </div>
  );
}