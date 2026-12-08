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
    <div className="border-t border-[#E5E7E6] dark:border-[#262F2B] bg-[#FAFAFA] dark:bg-[#0B0E0D] px-3 sm:px-4 py-2.5 shrink-0">
      <div className="flex items-center justify-between gap-3">
        {!isEditing && hasAppointment && appointment ? (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5A615E] dark:text-[#A1ABA6] min-w-0">
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5 shrink-0" />
              <span className="font-medium text-[#111312] dark:text-[#F1F4F2]">
                {formatDate(appointment.scheduledAt)}, {formatTime(appointment.scheduledAt)}
              </span>
            </span>
            <span className="flex min-w-0 items-center gap-1">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{appointment.location}</span>
            </span>
          </div>
        ) : (
          <span className="flex items-center gap-1.5 text-xs font-medium text-[#5A615E] dark:text-[#A1ABA6]">
            <CalendarDays className="h-3.5 w-3.5" />
            {hasAppointment ? "Rendez-vous de remise" : "Aucun rendez-vous planifié"}
          </span>
        )}
        <button
          type="button"
          onClick={onToggleEdit}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A5C46] dark:text-[#10B981] hover:underline cursor-pointer shrink-0"
        >
          <Pencil className="h-3 w-3" />
          {isEditing ? "Fermer" : hasAppointment ? "Modifier" : "Planifier"}
        </button>
      </div>

      {isEditing && (
        <form onSubmit={handleSubmit} className="mt-3 space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div>
              <label htmlFor="rdv-date" className="mb-1 block text-[11px] font-medium text-[#5A615E] dark:text-[#A1ABA6]">
                Date
              </label>
              <input
                id="rdv-date"
                type="date"
                required
                min={new Date().toISOString().slice(0, 10)}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="h-10 w-full rounded-[12px] border border-[#E5E7E6] dark:border-[#262F2B] bg-[#FFFFFF] dark:bg-[#141917] px-3 text-sm text-[#111312] dark:text-[#F1F4F2] focus:border-[#0A5C46] dark:focus:border-[#10B981] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="rdv-time" className="mb-1 block text-[11px] font-medium text-[#5A615E] dark:text-[#A1ABA6]">
                Heure
              </label>
              <input
                id="rdv-time"
                type="time"
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="h-10 w-full rounded-[12px] border border-[#E5E7E6] dark:border-[#262F2B] bg-[#FFFFFF] dark:bg-[#141917] px-3 text-sm text-[#111312] dark:text-[#F1F4F2] focus:border-[#0A5C46] dark:focus:border-[#10B981] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="rdv-location" className="mb-1 block text-[11px] font-medium text-[#5A615E] dark:text-[#A1ABA6]">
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
                className="h-10 w-full rounded-[12px] border border-[#E5E7E6] dark:border-[#262F2B] bg-[#FFFFFF] dark:bg-[#141917] px-3 text-sm text-[#111312] dark:text-[#F1F4F2] placeholder:text-[#5A615E] dark:placeholder:text-[#A1ABA6] focus:border-[#0A5C46] dark:focus:border-[#10B981] focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="text-xs text-red-600 dark:text-red-400 font-medium">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="h-10 w-full rounded-[12px] bg-[#0A5C46] hover:bg-[#084B39] dark:bg-[#10B981] dark:hover:bg-[#059669] text-sm font-semibold text-white dark:text-[#07241B] transition-colors disabled:opacity-60 cursor-pointer"
          >
            {saving ? "Enregistrement..." : "Enregistrer le rendez-vous"}
          </button>
        </form>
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