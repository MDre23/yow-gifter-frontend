import { Suspense } from "react";
import AppHeader from "@/components/layout/AppHeader";
import Footer from "@/components/layout/Footer";
import { donationService } from "@/services/donation.service";
import { Donation, CategoryType, ConditionType, DonationStatus } from "@/types";
import ExplorerClient from "@/app/explorer/ExplorerClient";

const PAGE_SIZE = 20;

async function ExplorerData({ page }: { page: number }) {
  let initialDonations: Donation[] = [];
  let loadError: string | null = null;
  let totalPages = 1;
  let totalElements = 0;

  try {
    const response = await donationService.getDonations({ page: page - 1, size: PAGE_SIZE });
    if (response && response.content) {
      totalPages = response.totalPages || 1;
      totalElements = response.totalElements ?? response.content.length;
      initialDonations = response.content.map((item) => ({
        id: String(item.id),
        title: item.title,
        description: item.description,
        category: item.categoryName as CategoryType,
        condition: item.condition as ConditionType,
        status: item.status as DonationStatus,
        city: item.city,
        neighborhood: item.neighborhood,
        quantity: item.quantity,
        images: item.imageUrls && item.imageUrls.length > 0 ? item.imageUrls : ["/images/imgf_objets.png"],
        createdAt: item.createdAt,
        donor: {
          id: String(item.donor.id),
          username: item.donor.firstName || item.donor.username,
          city: item.donor.city,
          neighborhood: item.donor.neighborhood,
          avatarUrl: item.donor.avatarUrl, // <-- AJOUT ICI
        },
        queueCount: item.waitingRequestsCount,
      }));
    }
  } catch (error) {
    loadError = error instanceof Error ? error.message : "Impossible de charger les dons.";
  }

  return (
    <ExplorerClient
      initialDonations={initialDonations}
      initialError={loadError}
      currentPage={page}
      totalPages={totalPages}
      totalElements={totalElements}
    />
  );
}

export default async function ExplorerPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page: pageParam } = await searchParams;
  const page = Math.max(1, Number.parseInt(pageParam ?? "1", 10) || 1);

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0B0E0D] text-[#111312] dark:text-[#F1F4F2] flex flex-col">
      <AppHeader />
      <main className="flex-1 pt-20 sm:pt-24 pb-10 sm:pb-16">
        <Suspense key={page} fallback={<div className="max-w-7xl mx-auto px-4 text-sm text-[#5A615E] dark:text-[#A1ABA6]">Chargement...</div>}>
          <ExplorerData page={page} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}