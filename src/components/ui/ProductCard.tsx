"use client";

import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types";
import { useUiPreferences } from "@/providers";

export default function ProductCard({ product }: { product: Product }) {
  const { lang } = useUiPreferences();

  const statusBadge =
    product.status === "RESERVED"
      ? lang === "fr"
        ? "Réservé"
        : "Reserved"
      : product.status === "GIVEN"
        ? lang === "fr"
          ? "Donné"
          : "Given"
        : null;

  return (
    <Link href={`/dons/${product.id}`} className="group block">
      <article className="flex flex-col">
        <div className="relative w-full aspect-[4/3] rounded-[16px] bg-[#F2F3F2] dark:bg-[#1B221F] overflow-hidden">
          <Image
            src={product.image || "/images/imgf_objets.png"}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
          {statusBadge && (
            <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-[10px] bg-[#111312]/80 backdrop-blur-sm text-white text-xs font-medium">
              {statusBadge}
            </span>
          )}
        </div>

        <div className="pt-3 space-y-1">
          <p className="text-xs text-[#5A615E] dark:text-[#A1ABA6] truncate">
            {product.category}
          </p>
          <h3 className="font-heading text-[15px] font-semibold text-[#111312] dark:text-[#F1F4F2] line-clamp-1 group-hover:text-[#0A5C46] dark:group-hover:text-[#10B981] transition-colors">
            {product.title}
          </h3>
          <p className="text-xs text-[#5A615E] dark:text-[#A1ABA6] truncate">
            {product.location}
          </p>
        </div>
      </article>
    </Link>
  );
}
