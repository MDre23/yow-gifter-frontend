import { Suspense } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import ProductGrid from "@/components/home/ProductGrid";
import HowItWorks from "@/components/home/HowItWorks";
import Manifesto from "@/components/home/Manifesto";
import CTA from "@/components/home/CTA";
import HomeClientWrapper from "@/components/home/HomeClientWrapper"; // Nouveau composant
import { donationService, DEFAULT_DONATION_IMAGE } from "@/services/donation.service";
import { Product } from "@/types";

// Server Component : on fetch les données côté serveur
async function HomeProductGrid() {
  let mappedProducts: Product[] = [];
  try {
    const res = await donationService.getDonations({ size: 4 });
    if (res && res.content) {
      mappedProducts = res.content.map((d) => ({
        id: String(d.id),
        title: d.title,
        description: d.description,
        category: d.categoryName,
        location: `${d.city} - ${d.neighborhood}`,
        image: d.imageUrls && d.imageUrls.length > 0 ? d.imageUrls[0] : DEFAULT_DONATION_IMAGE,
        status: d.status,
      }));
    }
  } catch (error) {
    console.error("Erreur chargement dons:", error);
  }
  return <ProductGrid products={mappedProducts} />;
}

export default function HomePage() {
  return (
    <div className="min-h-dvh flex flex-col bg-white text-slate-900 font-sans relative">
      {/* Overlay Client qui gère le Splash Screen PWA */}
      <HomeClientWrapper />

      <Header />
      <main className="flex-1">
        <Hero />
        <Categories />
        <Suspense fallback={<div className="py-12 text-center text-sm text-slate-500">Chargement des dons...</div>}>
          <HomeProductGrid />
        </Suspense>
        <HowItWorks />
        <Manifesto />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}