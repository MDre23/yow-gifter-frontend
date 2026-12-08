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
    <ul className="divide-y divide-[#E5E7E6] dark:divide-[#262F2B]">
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
    <ul className="divide-y divide-[#E5E7E6] dark:divide-[#262F2B]" aria-busy="true">
      {Array.from({ length: count }).map((_, i) => (
        <li key={i} className="flex items-center gap-4 py-4 animate-pulse">
          <div className="h-12 w-12 shrink-0 rounded-[12px] bg-[#F2F3F2] dark:bg-[#1B221F]" />
          <div className="flex-1 space-y-2">
            <div className="h-3.5 w-1/2 rounded-[10px] bg-[#F2F3F2] dark:bg-[#1B221F]" />
            <div className="h-3 w-1/3 rounded-[10px] bg-[#F2F3F2] dark:bg-[#1B221F]" />
          </div>
        </li>
      ))}
    </ul>
  );
}
