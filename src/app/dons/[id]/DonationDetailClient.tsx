"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MapPin, MessageSquare } from "lucide-react";
import AppHeader from "@/components/layout/AppHeader";
import Footer from "@/components/layout/Footer";
import { authService } from "@/services/auth.service";
import { requestService } from "@/services/request.service";
import { Donation } from "@/types";
import { DonationGallery, DonationSpecs, FifoQueueSection, DonorCard } from "@/components/dons";
import ConfirmModal from "@/components/ui/ConfirmModal";

function computeRemainingSeconds(expiresAt?: string): number {
  if (!expiresAt) return 48 * 3600;
  const diffMs = new Date(expiresAt).getTime() - Date.now();
  return Math.max(0, Math.floor(diffMs / 1000));
}

interface DonationDetailClientProps {
  id: string;
  initialDonation: Donation | null;
  initialError: boolean;
}

export default function DonationDetailClient({ id, initialDonation, initialError }: DonationDetailClientProps) {
  const router = useRouter();
  const [donation, setDonation] = useState<Donation | null>(initialDonation);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [userQueueStatus, setUserQueueStatus] = useState<"NONE" | "PRIORITY" | "WAITING">("NONE");
  const [queuePosition, setQueuePosition] = useState<number>(0);
  const [totalQueue, setTotalQueue] = useState<number>(initialDonation?.queueCount || 0);
  const [timeLeft, setTimeLeft] = useState<number>(48 * 3600);
  const [currentRequestId, setCurrentRequestId] = useState<number | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  
  // État pour la pop-up personnalisée
  const [showCancelModal, setShowCancelModal] = useState(false);

  // On vérifie uniquement le statut de l'utilisateur côté client
  useEffect(() => {
    let isMounted = true;

    async function checkUserStatus() {
      if (typeof window === "undefined" || !localStorage.getItem("yg_jwt")) return;
      
      try {
        const [me, myRequests] = await Promise.all([
          authService.getMe(),
          requestService.getMyRequests(),
        ]);
        
        if (me && isMounted) setCurrentUserId(String(me.id));
        
        const myReq = myRequests.find((r) => String(r.donationId) === String(id));
        if (myReq && isMounted) {
          setCurrentRequestId(myReq.id);
          if (myReq.status === "PRIORITY") {
            setUserQueueStatus("PRIORITY");
            setQueuePosition(1);
            setTimeLeft(computeRemainingSeconds(myReq.expiresAt));
          } else if (myReq.status === "WAITING") {
            setUserQueueStatus("WAITING");
            setQueuePosition(myReq.positionInQueue || 1);
          }
        }
      } catch {
        // L'utilisateur n'est peut-être pas connecté ou erreur réseau silencieuse
      }
    }

    checkUserStatus();
    return () => { isMounted = false; };
  }, [id]);

  useEffect(() => {
    if (userQueueStatus !== "PRIORITY") return;
    const interval = setInterval(() => { setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0)); }, 1000);
    return () => clearInterval(interval);
  }, [userQueueStatus]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hrs > 0) return `${hrs}h ${mins.toString().padStart(2, "0")}m`;
    return `${mins.toString().padStart(2, "0")}m ${secs.toString().padStart(2, "0")}s`;
  };

  const handleJoinQueue = async () => {
    if (!donation) return;
    setActionError(null);

    if (typeof window !== "undefined" && !localStorage.getItem("yg_jwt")) {
      router.push("/auth");
      return;
    }

    try {
      const req = await requestService.joinQueue(id);
      setCurrentRequestId(req.id);
      if (req.status === "PRIORITY") {
        setUserQueueStatus("PRIORITY");
        setQueuePosition(1);
        setTotalQueue((prev) => prev + 1);
        setTimeLeft(computeRemainingSeconds(req.expiresAt));
        setDonation((prev) => (prev ? { ...prev, status: "RESERVED" } : prev));
      } else {
        setUserQueueStatus("WAITING");
        setQueuePosition(req.positionInQueue || totalQueue + 1);
        setTotalQueue((prev) => prev + 1);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Erreur lors de la demande";
      setActionError(msg);
    }
  };

  const confirmCancelRequest = async () => {
    setShowCancelModal(false);
    setActionError(null);
    if (currentRequestId) {
      try {
        await requestService.cancelRequest(currentRequestId);
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Erreur lors du désistement";
        setActionError(msg);
        return;
      }
    }
    setUserQueueStatus("NONE");
    setQueuePosition(0);
    setCurrentRequestId(null);
    setTotalQueue((prev) => Math.max(0, prev - 1));
  };

  if (initialError || !donation) return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      <AppHeader />
      <div className="text-center py-32 text-slate-500">Don introuvable ou erreur réseau.</div>
      <Footer />
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <AppHeader />
      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          
          {/* FIL D'ARIANE CORRIGÉ (Plus de retour vers /) */}
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-6">
            <Link href="/explorer" className="hover:text-emerald-700 transition-colors">Explorer les dons</Link>
            <span>/</span>
            <span className="text-emerald-700 truncate max-w-xs">{donation.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <DonationGallery title={donation.title} images={donation.images} status={donation.status} activeImageIndex={activeImageIndex} onSelectImage={setActiveImageIndex} />
              <DonationSpecs description={donation.description} category={donation.category} condition={donation.condition} quantity={donation.quantity} />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800">{donation.category}</span>
                    <span className="text-xs text-slate-400">• {donation.createdAt}</span>
                  </div>
                  <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">{donation.title}</h1>
                  <div className="flex items-center gap-2 text-xs text-slate-600 mt-3">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span className="font-semibold">{donation.city}</span>
                    <span>—</span>
                    <span>{donation.neighborhood}</span>
                  </div>
                </div>
                {actionError && (
                  <div role="alert" className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                    {actionError}
                  </div>
                )}

                {currentUserId && currentUserId === donation.donor.id ? (
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 space-y-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                      Vous êtes le donateur de cet objet
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {donation.status === "RESERVED"
                        ? "Un bénéficiaire prioritaire attend votre réponse dans la messagerie pour fixer le rendez-vous."
                        : totalQueue === 0
                        ? "Votre annonce est visible dans le catalogue. Dès qu'une personne la demandera, une conversation privée sera créée automatiquement."
                        : `${totalQueue} personne(s) dans la file d'attente.`}
                    </p>
                    {donation.status === "RESERVED" && (
                      <Link
                        href={`/messages?donation=${id}`}
                        className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm text-center flex items-center justify-center gap-2 transition-all"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Ouvrir la conversation avec le bénéficiaire</span>
                      </Link>
                    )}
                  </div>
                ) : (
                  <FifoQueueSection
                    userQueueStatus={userQueueStatus}
                    queuePosition={queuePosition}
                    totalQueue={totalQueue}
                    timeLeft={timeLeft}
                    formatTime={formatTime}
                    onJoinQueue={handleJoinQueue}
                    onCancelRequest={() => setShowCancelModal(true)} // On ouvre la pop-up
                    donationId={id}
                  />
                )}
                <DonorCard username={donation.donor.username} neighborhood={donation.donor.neighborhood} campusBadge={donation.donor.campusBadge} />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />

      {/* POP-UP DE CONFIRMATION PERSONNALISÉE */}
      <ConfirmModal
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        onConfirm={confirmCancelRequest}
        title="Se désister ?"
        description="Êtes-vous sûr de vouloir abandonner votre place dans la file d'attente ? Un autre bénéficiaire prendra votre place."
        confirmLabel="Oui, me désister"
      />
    </div>
  );
}