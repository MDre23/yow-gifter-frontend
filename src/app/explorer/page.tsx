import AppHeader from "@/components/layout/AppHeader";
import Footer from "@/components/layout/Footer";
import { donationService } from "@/services/donation.service";
import { Donation, CategoryType, ConditionType, DonationStatus } from "@/types";
import ExplorerClient from "@/app/explorer/ExplorerClient";

export default async function ExplorerPage() {
  let initialDonations: Donation[] = [];
  let loadError: string | null = null;

  try {
    // LE SERVEUR FETCH ICI
    const response = await donationService.getDonations({ size: 50 });
    if (response && response.content) {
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
        },
        queueCount: item.waitingRequestsCount,
      }));
    }
  } catch (error) {
    loadError = error instanceof Error ? error.message : "Impossible de charger les dons.";
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <AppHeader />
      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          {/* On passe les données déjà téléchargées au composant client */}
          <ExplorerClient initialDonations={initialDonations} initialError={loadError} />
        </div>
      </main>
      <Footer />
    </div>
  );
}