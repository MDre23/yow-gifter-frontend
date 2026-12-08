"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarX2 } from "lucide-react";
import AppHeader from "@/components/layout/AppHeader";
import Footer from "@/components/layout/Footer";
import EmptyState from "@/components/ui/EmptyState";
import AppointmentList, { AppointmentListSkeleton } from "@/components/rendez-vous/AppointmentList";
import { appointmentService, type AppointmentItem } from "@/services/appointment.service";
import { notificationService } from "@/services/notification.service";
import { useUiPreferences } from "@/providers";

export default function RendezVousPage() {
  const { lang } = useUiPreferences();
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
        if (active) setError(err instanceof Error ? err.message : "Erreur inconnue.");
      } finally {
        if (active) setLoading(false);
      }
    })();

    notificationService.markReadByType(["APPOINTMENT_SCHEDULED", "APPOINTMENT_REMINDER"]).catch(() => {});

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
    <div className="flex min-h-screen flex-col bg-[#FAFAFA] dark:bg-[#0B0E0D] text-[#111312] dark:text-[#F1F4F2]">
      <AppHeader />
      <main className="flex-1 pb-12 pt-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight mb-6">
            {lang === "fr" ? "Rendez-vous" : "Appointments"}
          </h1>

          {loading && <AppointmentListSkeleton count={3} />}
          {!loading && error && (
            <div
              role="alert"
              className="rounded-[12px] border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-400"
            >
              {error}
            </div>
          )}
          {!loading && !error && appointments.length === 0 && (
            <div className="overflow-hidden rounded-[16px] border border-[#E5E7E6] dark:border-[#262F2B]">
              <EmptyState
                icon={<CalendarX2 className="h-6 w-6" />}
                title={lang === "fr" ? "Aucun rendez-vous" : "No appointments"}
                description={
                  lang === "fr"
                    ? "Fixez un rendez-vous depuis la messagerie pour qu'il apparaisse ici."
                    : "Schedule a pickup from messaging for it to appear here."
                }
                secondaryLabel={lang === "fr" ? "Voir mes messages" : "View messages"}
                secondaryHref="/messages"
              />
            </div>
          )}
          {!loading && !error && upcoming.length > 0 && (
            <section className="mb-8">
              <h2 className="pb-2 border-b border-[#E5E7E6] dark:border-[#262F2B] text-xs font-medium text-[#5A615E] dark:text-[#A1ABA6]">
                {lang === "fr" ? "À venir" : "Upcoming"} · {upcoming.length}
              </h2>
              <AppointmentList items={upcoming} onUpdated={handleUpdated} />
            </section>
          )}
          {!loading && !error && history.length > 0 && (
            <section>
              <h2 className="pb-2 border-b border-[#E5E7E6] dark:border-[#262F2B] text-xs font-medium text-[#5A615E] dark:text-[#A1ABA6]">
                {lang === "fr" ? "Historique" : "History"} · {history.length}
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
