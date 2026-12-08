import { Suspense } from "react";
import { donationService, DEFAULT_DONATION_IMAGE } from "@/services/donation.service";
import { Donation, CategoryType, ConditionType, DonationStatus } from "@/types";
import DonationDetailClient from "./DonationDetailClient";

async function DonationDetailContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let initialDonation: Donation | null = null;
  let initialError = false;

  try {
    const live = await donationService.getDonationById(id);
    if (live) {
      initialDonation = {
        id: String(live.id),
        title: live.title,
        description: live.description,
        category: live.categoryName as CategoryType,
        condition: live.condition as ConditionType,
        status: live.status as DonationStatus,
        city: live.city,
        neighborhood: live.neighborhood,
        quantity: live.quantity,
        images: live.imageUrls && live.imageUrls.length > 0 ? live.imageUrls : [DEFAULT_DONATION_IMAGE],
        createdAt: live.createdAt,
        donor: {
          id: String(live.donor.id),
          username: live.donor.firstName || live.donor.username,
          city: live.donor.city,
          neighborhood: live.donor.neighborhood,
          campusBadge: live.donor.isVerified ? "Membre vérifié" : undefined,
          avatarUrl: live.donor.avatarUrl, // <-- AJOUT ICI
        },
        queueCount: live.waitingRequestsCount,
      };
    }
  } catch {
    initialError = true;
  }

  return <DonationDetailClient id={id} initialDonation={initialDonation} initialError={initialError} />;
}

export default function DonationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0B0E0D] flex flex-col justify-between">
        <div className="text-center py-32 text-sm text-[#5A615E] dark:text-[#A1ABA6]">Chargement du don...</div>
      </div>
    }>
      <DonationDetailContent params={params} />
    </Suspense>
  );
}