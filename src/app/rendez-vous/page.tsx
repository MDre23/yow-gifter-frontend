"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarX2 } from "lucide-react";
import AppHeader from "@/components/layout/AppHeader";
import Footer from "@/components/layout/Footer";
import EmptyState from "@/components/ui/EmptyState";
import AppointmentList, {
  AppointmentListSkeleton,
} from "@/components/rendez-vous/AppointmentList";
import {
  appointmentService,
  type AppointmentItem,
} from "@/services/appointment.service";

export default function RendezVousPage() {
  const [appointments, setAppointments] = useState<AppointmentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const list = await appointmentService.getMine();
        if (active) setAppointments(list);
      } catch (err: unknown) {
        if (active)
          setError(err instanceof Error ? err.message : "Erreur inconnue.");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleUpdated = (updated: AppointmentItem) => {
    setAppointments((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
  };

  const { upcoming, history } = useMemo(
    () => ({
      upcoming: appointments.filter((a) => a.status === "SCHEDULED"),
      history: appointments.filter((a) => a.status !== "SCHEDULED"),
    }),
    [appointments]
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f6f5]">
      <AppHeader />

      <main className="flex-1 pb-10 pt-20 sm:pt-24">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="mb-5 flex items-center gap-3">
            <Link
              href="/messages"
              aria-label="Retour"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-slate-800 shadow-[0_4px_16px_rgba(15,23,42,0.08)] transition-colors hover:bg-[#e6f0ee]"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Mes rendez-vous
            </h1>
          </div>

          {loading && <AppointmentListSkeleton count={3} />}

          {!loading && error && (
            <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {!loading && !error && appointments.length === 0 && (
            <div className="overflow-hidden rounded-[24px] bg-white shadow-[0_6px_24px_rgba(15,23,42,0.05)]">
              <EmptyState
                icon={<CalendarX2 className="h-6 w-6 text-slate-500" />}
                title="Aucun rendez-vous"
                description="Fixez un rendez-vous depuis la messagerie pour qu'il apparaisse ici."
                secondaryLabel="Voir mes messages"
                secondaryHref="/messages"
              />
            </div>
          )}

          {!loading && !error && upcoming.length > 0 && (
            <section className="mb-6">
              <h2 className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                A venir ({upcoming.length})
              </h2>
              <AppointmentList items={upcoming} onUpdated={handleUpdated} />
            </section>
          )}

          {!loading && !error && history.length > 0 && (
            <section>
              <h2 className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Historique ({history.length})
              </h2>
              <AppointmentList items={history} onUpdated={handleUpdated} />
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}