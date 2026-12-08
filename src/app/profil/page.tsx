"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import AppHeader from "@/components/layout/AppHeader";
import Footer from "@/components/layout/Footer";
import { authService, UserProfile } from "@/services/auth.service";
import { donationService, DEFAULT_DONATION_IMAGE } from "@/services/donation.service";
import { requestService, RequestItem as ApiRequestItem } from "@/services/request.service";
import { CategoryType, ConditionType, Donation, DonationStatus } from "@/types";
import { ProfileCard, ProfileTabs, UserDonationsList, UserRequestsList } from "@/components/profil";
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
            id: 1, email: storedEmail, username: storedName, firstName: storedName.split(" ")[0] || "Citoyen",
            lastName: "", city: "Yaoundé", neighborhood: "Melen / Campus UY1", isVerified: true, createdAt: new Date().toISOString(),
          });
        }
      }

      if (reqsResult.status === "fulfilled") {
        const reqs = reqsResult.value;
        if (reqs && reqs.length > 0) {
          setMyRequests(reqs.map((r: ApiRequestItem) => ({
            id: String(r.id), donationId: String(r.donationId), title: r.donationTitle, image: DEFAULT_DONATION_IMAGE,
            donorName: "Donateur", status: r.status, position: r.positionInQueue,
            requestedAt: new Date(r.requestedAt).toLocaleDateString("fr-FR"),
            expiresAt: r.expiresAt ? new Date(r.expiresAt).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }) : undefined,
          })));
        }
      }

      if (donsResult.status === "fulfilled") {
        const dons = donsResult.value;
        if (dons && Array.isArray(dons)) {
          setMyDonations(dons.map((item) => ({
            id: String(item.id), title: item.title, description: item.description,
            category: item.categoryName as CategoryType, condition: item.condition as ConditionType,
            status: item.status as DonationStatus, city: item.city, neighborhood: item.neighborhood,
            quantity: item.quantity, images: item.imageUrls && item.imageUrls.length > 0 ? item.imageUrls : [DEFAULT_DONATION_IMAGE],
            createdAt: item.createdAt,
            donor: { id: String(item.donor.id), username: item.donor.firstName || item.donor.username, city: item.donor.city, neighborhood: item.donor.neighborhood, avatarUrl: item.donor.avatarUrl },
            queueCount: item.waitingRequestsCount,
          })));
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
    <div className="py-12 text-center">
      <p className="text-sm text-[#5A615E] dark:text-[#A1ABA6]">{text}</p>
      <Link
        href={href}
        className="inline-flex items-center h-10 px-5 mt-4 rounded-[12px] bg-[#0A5C46] hover:bg-[#084B39] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07241B] text-sm font-semibold transition-colors"
      >
        {cta}
      </Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0B0E0D] text-[#111312] dark:text-[#F1F4F2] flex flex-col">
      <AppHeader />
      <main className="flex-1 pt-24 pb-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <ProfileCard
            username={displayName || "Mon profil"}
            avatarUrl={profile?.avatarUrl}
            city={profile?.city || "Yaoundé"}
            neighborhood={profile?.neighborhood || "Melen"}
            bio={profile?.bio}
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
            <div className="divide-y divide-[#E5E7E6] dark:divide-[#262F2B]" aria-busy="true">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center gap-4 py-4 animate-pulse">
                  <div className="w-12 h-12 rounded-[12px] bg-[#F2F3F2] dark:bg-[#1B221F]" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3.5 w-1/2 rounded-[10px] bg-[#F2F3F2] dark:bg-[#1B221F]" />
                    <div className="h-3 w-1/3 rounded-[10px] bg-[#F2F3F2] dark:bg-[#1B221F]" />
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