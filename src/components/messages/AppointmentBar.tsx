"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Clock, MapPin, Pencil } from "lucide-react";
import type { AppointmentItem } from "@/services/appointment.service";

interface AppointmentBarProps {
  appointment?: AppointmentItem | null;
  isEditing: boolean;
  onToggleEdit: () => void;
  onSave: (scheduledAtIso: string, location: string) => Promise<void>;
}

export default function AppointmentBar({
  appointment,
  isEditing,
  onToggleEdit,
  onSave,
}: AppointmentBarProps) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!appointment) return;
    const d = new Date(appointment.scheduledAt);
    if (Number.isNaN(d.getTime())) return;
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    const hh = String(d.getHours()).padStart(2, "0");
    const mi = String(d.getMinutes()).padStart(2, "0");
    setDate(`${yyyy}-${mm}-${dd}`);
    setTime(`${hh}:${mi}`);
    setLocation(appointment.location);
  }, [appointment]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!date || !time) {
      setError("Selectionnez une date et une heure.");
      return;
    }
    if (!location.trim()) {
      setError("Indiquez un lieu de rencontre.");
      return;
    }

    const combined = new Date(`${date}T${time}`);
    if (Number.isNaN(combined.getTime())) {
      setError("Date ou heure invalide.");
      return;
    }
    if (combined.getTime() <= Date.now()) {
      setError("Le rendez-vous doit etre dans le futur.");
      return;
    }

    setSaving(true);
    try {
      await onSave(combined.toISOString(), location.trim());
      onToggleEdit();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'enregistrement.");
    } finally {
      setSaving(false);
    }
  };

  const hasAppointment = Boolean(appointment);

  return (
    <div className="border-t border-slate-100 bg-white px-3 sm:px-4 py-2.5 shrink-0">
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <CalendarDays className="h-3.5 w-3.5" />
          Rendez-vous de remise
        </span>
        <button
          type="button"
          onClick={onToggleEdit}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#004e3e] hover:underline cursor-pointer"
        >
          <Pencil className="h-3 w-3" />
          {isEditing ? "Fermer" : hasAppointment ? "Modifier" : "Planifier"}
        </button>
      </div>

      {isEditing ? (
        <form onSubmit={handleSubmit} className="mt-2 space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div>
              <label htmlFor="rdv-date" className="mb-1 block text-[11px] font-medium text-slate-600">
                Date
              </label>
              <input
                id="rdv-date"
                type="date"
                required
                min={new Date().toISOString().slice(0, 10)}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                style={{ colorScheme: "light" }}
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:border-[#004e3e] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#004e3e]/15"
              />
            </div>
            <div>
              <label htmlFor="rdv-time" className="mb-1 block text-[11px] font-medium text-slate-600">
                Heure
              </label>
              <input
                id="rdv-time"
                type="time"
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                style={{ colorScheme: "light" }}
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:border-[#004e3e] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#004e3e]/15"
              />
            </div>
            <div>
              <label htmlFor="rdv-location" className="mb-1 block text-[11px] font-medium text-slate-600">
                Lieu
              </label>
              <input
                id="rdv-location"
                type="text"
                required
                maxLength={200}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ex : Devant la poste de Melen"
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#004e3e] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#004e3e]/15"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="text-xs text-red-600 font-medium">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="h-10 w-full rounded-full bg-[#004e3e] text-sm font-medium text-white transition-colors hover:bg-[#0d6854] disabled:opacity-60 cursor-pointer"
          >
            {saving ? "Enregistrement..." : "Enregistrer le rendez-vous"}
          </button>
        </form>
      ) : hasAppointment && appointment ? (
        <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-700">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5 text-slate-400" />
            <span className="font-medium">{formatDate(appointment.scheduledAt)}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-slate-400" />
            <span className="font-medium">{formatTime(appointment.scheduledAt)}</span>
          </span>
          <span className="flex min-w-0 items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span className="truncate font-medium text-slate-900">{appointment.location}</span>
          </span>
        </div>
      ) : (
        <p className="mt-1.5 text-xs text-slate-400">
          Aucun rendez-vous planifie. Cliquez sur "Planifier" pour fixer une date.
        </p>
      )}
    </div>
  );
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(d);
}

function formatTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}