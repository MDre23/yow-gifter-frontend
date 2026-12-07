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

export default function HomePage() {
  const router = useRouter();
  // "loading" = on vérifie l'état, "pwa_splash" = on affiche le splash, "vitrine" = on affiche la page
  const [status, setStatus] = useState<"loading" | "pwa_splash" | "vitrine">("loading");

  useEffect(() => {
    const checkAppMode = () => {
      const token = localStorage.getItem("yg_jwt");
      
      // Détection si l'app tourne en mode PWA (installée sur mobile/PC)
      const isStandalone = 
        window.matchMedia('(display-mode: standalone)').matches || 
        (window.navigator as any).standalone === true;

      if (isStandalone) {
        // SI C'EST UNE PWA INSTALLÉE : On affiche le Splash Screen pendant 15 secondes
        setStatus("pwa_splash");
        setTimeout(() => {
          if (token) {
            router.replace("/explorer");
          } else {
            router.replace("/auth");
          }
        }, 15000); // 15 secondes
      } else {
        // SI C'EST UN NAVIGATEUR WEB CLASSIQUE : On affiche la vitrine normalement
        setStatus("vitrine");
        
        // Si l'utilisateur est déjà connecté et va sur "/", on l'envoie sur l'explorateur
        if (token) {
          router.replace("/explorer");
        }
      }
    };

    checkAppMode();
  }, [router]);

  // 1. Pendant la vérification initiale (très rapide)
  if (status === "loading") {
    return <div className="min-h-screen bg-[#0A4533]" />;
  }

  // 2. Si on est en mode PWA, on affiche le gros Splash Screen
  if (status === "pwa_splash") {
    return <SplashScreen />;
  }

  // 3. Sinon, on affiche la vitrine (et le Header permet de revenir ici depuis /auth)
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