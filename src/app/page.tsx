import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/home/Hero';
import Categories from '@/components/home/Categories';
import ProductGrid from '@/components/home/ProductGrid';
import HowItWorks from '@/components/home/HowItWorks';
import Manifesto from '@/components/home/Manifesto';
import CTA from '@/components/home/CTA';
import { donationService, DEFAULT_DONATION_IMAGE } from "@/services/donation.service";
import { Product } from '@/types';

export default async function HomePage() {
  // 1. On récupère les données DIRECTEMENT sur le serveur Vercel (ou en local)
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
    console.error("Erreur lors du chargement des dons", error);
  }

  return (
    <div className="min-h-dvh flex flex-col bg-white text-slate-900 font-sans">
      <Header />
      <main className="flex-1">
        <Hero />
        <Categories />
      
        <ProductGrid products={mappedProducts} />
        <HowItWorks />
        <Manifesto />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}