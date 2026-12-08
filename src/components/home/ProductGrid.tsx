"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/ui/ProductCard";
import { Product } from "@/types";
import { useUiPreferences } from "@/providers";

export default function ProductGrid({ products }: { products: Product[] }) {
  const { lang } = useUiPreferences();

  return (
    <section
      className="py-16 bg-[#FAFAFA] dark:bg-[#0B0E0D] border-t border-[#E5E7E6] dark:border-[#262F2B]"
      id="dons-disponibles"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8 gap-4">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#111312] dark:text-[#F1F4F2]">
            {lang === "fr" ? "Dons disponibles près de vous" : "Available items near you"}
          </h2>
          <Link
            href="/explorer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A5C46] dark:text-[#10B981] hover:underline shrink-0"
          >
            <span>{lang === "fr" ? "Tout voir" : "View all"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="rounded-[16px] bg-[#FFFFFF] dark:bg-[#141917] border border-[#E5E7E6] dark:border-[#262F2B] p-10 text-center">
            <p className="text-sm font-semibold text-[#111312] dark:text-[#F1F4F2]">
              {lang === "fr" ? "Aucun don publié pour le moment." : "No items posted yet."}
            </p>
            <p className="text-xs text-[#5A615E] dark:text-[#A1ABA6] mt-1">
              {lang === "fr"
                ? "Soyez le premier à partager un objet utile gratuitement !"
                : "Be the first to share a useful item for free!"}
            </p>
            <Link
              href="/donner"
              className="inline-flex items-center justify-center mt-4 px-5 py-2.5 rounded-[12px] bg-[#0A5C46] hover:bg-[#084B39] dark:bg-[#10B981] text-white dark:text-[#07241B] text-xs font-semibold transition-colors"
            >
              {lang === "fr" ? "Donner un objet" : "Give an item"}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
