"use client";

import type { AppointmentItem } from "@/services/appointment.service";
import AppointmentCard from "./AppointmentCard";

interface AppointmentListProps {
  items: AppointmentItem[];
  onUpdated: (updated: AppointmentItem) => void;
}

export default function AppointmentList({ items, onUpdated }: AppointmentListProps) {
  if (items.length === 0) return null;
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.id}>
          <AppointmentCard appointment={item} onUpdated={onUpdated} />
        </li>
      ))}
    </ul>
  );
}

export function AppointmentListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <ul className="space-y-3" aria-busy="true">
      {Array.from({ length: count }).map((_, i) => (
        <li
          key={i}
          className="flex items-center gap-4 rounded-[24px] bg-white p-3 pr-4 shadow-[0_6px_24px_rgba(15,23,42,0.05)] animate-pulse"
        >
          <div className="h-16 w-16 shrink-0 rounded-[18px] bg-slate-100" />
          <div className="flex-1 space-y-2">
            <div className="h-3 w-1/2 rounded-full bg-slate-100" />
            <div className="h-3 w-1/3 rounded-full bg-slate-100" />
            <div className="h-3 w-2/3 rounded-full bg-slate-100" />
          </div>
        </li>
      ))}
    </ul>
  );
}