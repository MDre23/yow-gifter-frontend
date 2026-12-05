"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import AppHeader from "@/components/layout/AppHeader";
import Footer from "@/components/layout/Footer";
import { authService, UserProfile } from "@/services/auth.service";
import { donationService, DEFAULT_DONATION_IMAGE } from "@/services/donation.service";
import { requestService, RequestItem as ApiRequestItem } from "@/services/request.service";
import { CategoryType, ConditionType, Donation, DonationStatus } from "@/types";
import {
  ProfileCard,
  ProfileTabs,
  UserDonationsList,
  UserRequestsList,
} from "@/components/profil";
import { RequestItem } from "@/components/profil/UserRequestsList";

export default function ProfilPage() {
  const [activeTab, setActiveTab] = useState<"donations" | "requests">("donations");
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [myDonations, setMyDonations] = useState<Donation[]>([]);
  const [myRequests, setMyRequests] = useState<RequestItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfileData() {
      const [meResult, reqsResult, donsResult] = await Promise.allSettled([
        authService.getMe(),
        requestService.getMyRequests(),
        donationService.getMyDonations(),
      ]);

      if (meResult.status === "fulfilled" && meResult.value) {
        setProfile(meResult.value);
      } else {
        if (typeof window !== "undefined") {
          const storedName = localStorage.getItem("yg_username") || "Mon Compte";
          const storedEmail = localStorage.getItem("yg_user_email") || "";
          setProfile({
            id: 1,
            email: storedEmail,
            username: storedName,
            firstName: storedName.split(" ")[0] || "Citoyen",
            lastName: "",
            city: "Yaoundé",
            neighborhood: "Melen / Campus UY1",
            isVerified: true,
            createdAt: new Date().toISOString(),
          });
        }
      }

      if (reqsResult.status === "fulfilled") {
        const reqs = reqsResult.value;
        if (reqs && reqs.length > 0) {
          const mapped: RequestItem[] = reqs.map((r: ApiRequestItem) => ({
            id: String(r.id),
            donationId: String(r.donationId),
            title: r.donationTitle,
            image: DEFAULT_DONATION_IMAGE,
            donorName: "Donateur",
            status: r.status,
            position: r.positionInQueue,
            requestedAt: new Date(r.requestedAt).toLocaleDateString("fr-FR"),
            expiresAt: r.expiresAt ? new Date(r.expiresAt).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }) : undefined,
          }));
          setMyRequests(mapped);
        }
      }

      if (donsResult.status === "fulfilled") {
        const dons = donsResult.value;
        if (dons && Array.isArray(dons)) {
          const mappedDons: Donation[] = dons.map((item) => ({
            id: String(item.id),
            title: item.title,
            description: item.description,
            category: item.categoryName as CategoryType,
            condition: item.condition as ConditionType,
            status: item.status as DonationStatus,
            city: item.city,
            neighborhood: item.neighborhood,
            quantity: item.quantity,
            images: item.imageUrls && item.imageUrls.length > 0 ? item.imageUrls : [DEFAULT_DONATION_IMAGE],
            createdAt: item.createdAt,
            donor: {
              id: String(item.donor.id),
              username: item.donor.firstName || item.donor.username,
              city: item.donor.city,
              neighborhood: item.donor.neighborhood,
            },
            queueCount: item.waitingRequestsCount,
          }));
          setMyDonations(mappedDons);
        }
      }

      setLoading(false);
    }

    loadProfileData();
  }, []);

  const displayName = profile
    ? (profile.firstName ? `${profile.firstName} ${profile.lastName || ""}`.trim() : profile.username)
    : "Mon profil";

  const empty = (text: string, href: string, cta: string) => (
    <div className="bg-white rounded-[28px] shadow-[0_6px_24px_rgba(15,23,42,0.05)] p-10 text-center">
      <p className="text-sm text-slate-500">{text}</p>
      <Link
        href={href}
        className="inline-flex items-center h-10 px-5 mt-4 rounded-full bg-[#004e3e] hover:bg-[#0d6854] text-white text-sm font-medium transition-colors"
      >
        {cta}
      </Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f4f6f5] flex flex-col">
      <AppHeader />

      <main className="flex-1 pt-20 sm:pt-24 pb-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <ProfileCard
            username={displayName || "Mon profil"}
            city={profile?.city || "Yaoundé"}
            neighborhood={profile?.neighborhood || "Melen"}
            donationsCount={myDonations.length}
            receivedCount={myRequests.filter((r) => r.status === "COMPLETED").length}
          />

          <ProfileTabs
            activeTab={activeTab}
            donationsCount={myDonations.length}
            requestsCount={myRequests.length}
            onSelectTab={setActiveTab}
          />

          {loading ? (
            <div className="space-y-3" aria-busy="true">
              {[0, 1, 2].map((i) => (
                <div key={i} className="bg-white rounded-[24px] shadow-[0_6px_24px_rgba(15,23,42,0.05)] flex items-center gap-4 p-3 animate-pulse">
                  <div className="w-16 h-16 rounded-[18px] bg-slate-100" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-1/2 rounded-full bg-slate-100" />
                    <div className="h-3 w-1/3 rounded-full bg-slate-100" />
                  </div>
                </div>
              ))}
            </div>
          ) : activeTab === "donations" ? (
            myDonations.length > 0 ? (
              <UserDonationsList donations={myDonations} />
            ) : (
              empty("Vous n'avez publié aucun don.", "/donner", "Donner un objet")
            )
          ) : myRequests.length > 0 ? (
            <UserRequestsList requests={myRequests} />
          ) : (
            empty("Aucune demande en cours.", "/explorer", "Explorer les dons")
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}