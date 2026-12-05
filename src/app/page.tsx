"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import ProductGrid from "@/components/home/ProductGrid";
import HowItWorks from "@/components/home/HowItWorks";
import Manifesto from "@/components/home/Manifesto";
import CTA from "@/components/home/CTA";
import SplashScreen from "@/components/ui/SplashScreen";
import { donationService, DEFAULT_DONATION_IMAGE } from "@/services/donation.service";
import { Product } from "@/types";

// --- Composant pour la grille de produits (inchangé) ---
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
    console.error("Erreur lors du chargement des dons", error);
  }
  return <ProductGrid products={mappedProducts} />;
}

// --- Composant Principal avec logique de redirection ---
export default function HomePage() {
  const router = useRouter();
  const [status, setStatus] = useState<"loading" | "show_vitrine">("loading");

  useEffect(() => {
    // Cette logique s'exécute uniquement côté client
    const token = localStorage.getItem("yg_jwt");
    const hasVisited = localStorage.getItem("yg_has_visited");

    if (token) {
      // Déjà connecté -> Directement sur Explorer
      router.replace("/explorer");
    } else if (hasVisited) {
      // Ancien utilisateur mais déconnecté -> Directement sur Auth
      router.replace("/auth");
    } else {
      // Nouvel utilisateur -> On affiche la vitrine et on mémorise sa visite
      localStorage.setItem("yg_has_visited", "true");
      setStatus("show_vitrine");
    }
  }, [router]);

  // Pendant la vérification, on affiche le logo
  if (status === "loading") {
    return <SplashScreen />;
  }

  // Si c'est un nouvel utilisateur, on affiche la vitrine normale
  return (
    <div className="min-h-dvh flex flex-col bg-white text-slate-900 font-sans">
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