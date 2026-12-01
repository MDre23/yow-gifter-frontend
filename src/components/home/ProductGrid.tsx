"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ProductCard from '@/components/ui/ProductCard';
import { Product } from '@/types';
import { donationService, DEFAULT_DONATION_IMAGE } from "@/services/donation.service";

export default function ProductGrid({ initialProducts }: { initialProducts?: Product[] }) {
  const [products, setProducts] = useState<Product[]>(initialProducts ?? []);
  const [loading, setLoading] = useState(!initialProducts || initialProducts.length === 0);

  useEffect(() => {
    async function loadRecent() {
      try {
        const res = await donationService.getDonations({ size: 4 });
        if (res && res.content) {
          const mapped: Product[] = res.content.map((d) => ({
            id: String(d.id),
            title: d.title,
            description: d.description,
            category: d.categoryName,
            location: `${d.city} - ${d.neighborhood}`,
            image:
              d.imageUrls && d.imageUrls.length > 0
                ? d.imageUrls[0]
                : DEFAULT_DONATION_IMAGE,
            status: d.status,
          }));
          setProducts(mapped);
        }
      } catch {
        // Garde l'état actuel si hors ligne
      } finally {
        setLoading(false);
      }
    }
    loadRecent();
  }, []);

  return (
    <section className="py-16 bg-slate-50/70 border-y border-slate-100" id="dons-disponibles">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1 text-emerald-700 text-xs mb-1 font-semibold">
              
            </div>
            <h2 className="text-2xl lg:text-3xl text-slate-900 font-bold">Dons récents disponibles immédiatement</h2>
          </div>
          
        </div>

        {loading ? (
          <div className="text-center py-10 text-sm text-slate-400">
            Chargement des dons récents...
          </div>
        ) : products.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-slate-200/80">
            <p className="text-sm font-semibold text-slate-700">
              Aucun don publié pour le moment.
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Soyez le premier à partager un objet utile gratuitement !
            </p>
            <Link
              href="/donner"
              className="inline-block mt-4 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors"
            >
              Donner un objet
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}