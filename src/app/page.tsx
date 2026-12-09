import { Suspense } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import ProductGrid from "@/components/home/ProductGrid";
import ImpactMetrics from "@/components/home/ImpactMetrics";
import Manifesto from "@/components/home/Manifesto";
import HowItWorks from "@/components/home/HowItWorks";
import PwaShowcase from "@/components/home/PwaShowcase";
import CTA from "@/components/home/CTA";
import HomeClientWrapper from "@/components/home/HomeClientWrapper";
import { donationService, DEFAULT_DONATION_IMAGE } from "@/services/donation.service";
import { Product } from "@/types";

// 👇 AJOUTE CETTE LIGNE ICI 👇
export const dynamic = "force-dynamic";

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
    <div className="min-h-dvh flex flex-col bg-[#FAFAFA] dark:bg-[#0B0E0D] text-[#111312] dark:text-[#F1F4F2] font-sans relative">
      <HomeClientWrapper />

      <Header />
      <main className="flex-1">
        <Hero />
        <Categories />
        <Suspense
          fallback={
            <div className="py-12 text-center text-sm text-[#5A615E] dark:text-[#A1ABA6]">
              Chargement des dons...
            </div>
          }
        >
          <HomeProductGrid />
        </Suspense>
        <ImpactMetrics />
        <Manifesto />
        <HowItWorks />
        <PwaShowcase />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}