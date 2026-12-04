"use client";

import Icon from "@/components/ui/Icon";
import TextField from "@/components/ui/TextField";

interface AppointmentBarProps {
  isEditing: boolean;
  appointment?: {
    date: string;
    time: string;
    location: string;
    confirmed: boolean;
  };
  editDate: string;
  editTime: string;
  editLocation: string;
  onToggleEdit: () => void;
  onChangeDate: (val: string) => void;
  onChangeTime: (val: string) => void;
  onChangeLocation: (val: string) => void;
  onSaveAppointment: (e: React.FormEvent) => void;
}

export default function AppointmentBar({
  isEditing,
  appointment,
  editDate,
  editTime,
  editLocation,
  onToggleEdit,
  onChangeDate,
  onChangeTime,
  onChangeLocation,
  onSaveAppointment,
}: AppointmentBarProps) {
  return (
    <div className="border-t border-slate-100 bg-white px-3 sm:px-4 py-2.5 shrink-0">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-slate-500">
          Rendez-vous
        </span>
        <button
          type="button"
          onClick={onToggleEdit}
          className="text-xs text-[#004e3e] font-medium hover:underline cursor-pointer"
        >
          {isEditing ? "Fermer" : "Modifier"}
        </button>
      </div>

      {isEditing ? (
        <form onSubmit={onSaveAppointment} className="mt-2 max-h-40 overflow-y-auto space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <TextField
              label="Date"
              value={editDate}
              onChange={onChangeDate}
              placeholder="Ex : Mardi 10 Novembre 2026"
            />
            <TextField
              label="Heure"
              value={editTime}
              onChange={onChangeTime}
              placeholder="Ex : 12h30"
            />
            <TextField
              label="Lieu"
              value={editLocation}
              onChange={onChangeLocation}
              placeholder="Ex : Devant la poste de Melen"
            />
          </div>
          <button
            type="submit"
            className="w-full h-10 bg-[#004e3e] hover:bg-[#0d6854] text-white font-medium rounded-full text-sm transition-colors cursor-pointer"
          >
            Enregistrer le rendez-vous
          </button>
        </form>
      ) : (
        <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-700">
          <span className="flex items-center gap-1.5">
            <Icon name="calendar-alt-solid" className="w-3.5 h-3.5 opacity-60" />
            <span className="font-medium">{appointment?.date || "—"}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <Icon name="clock-solid" className="w-3.5 h-3.5 opacity-60" />
            <span className="font-medium">{appointment?.time || "—"}</span>
          </span>
          <span className="flex items-center gap-1.5 min-w-0">
            <Icon name="map-marker-alt-solid" className="w-3.5 h-3.5 opacity-60" />
            <span className="font-medium text-slate-900 truncate">
              {appointment?.location || "Lieu à définir"}
            </span>
          </span>
        </div>
      )}
    </div>
  );
}