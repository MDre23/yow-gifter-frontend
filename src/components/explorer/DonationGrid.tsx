"use client";

import { SearchX } from "lucide-react";
import DonationCard from "./DonationCard";
import { Donation } from "@/types";
import { useUiPreferences } from "@/providers";

interface DonationGridProps {
  items: Donation[];
  onResetFilters: () => void;
}

export default function DonationGrid({ items, onResetFilters }: DonationGridProps) {
  const { lang } = useUiPreferences();

  if (items.length === 0) {
    return (
      <div className="bg-[#FFFFFF] dark:bg-[#141917] rounded-[16px] p-12 text-center border border-[#E5E7E6] dark:border-[#262F2B] my-8">
        <div className="w-12 h-12 bg-[#F2F3F2] dark:bg-[#1B221F] rounded-[12px] flex items-center justify-center mx-auto mb-3">
          <SearchX className="w-6 h-6 text-[#5A615E] dark:text-[#A1ABA6]" />
        </div>
        <h3 className="font-heading text-base font-semibold text-[#111312] dark:text-[#F1F4F2]">
          {lang === "fr"
            ? "Aucun objet ne correspond à vos critères"
            : "No items match your criteria"}
        </h3>
        <p className="text-xs text-[#5A615E] dark:text-[#A1ABA6] mt-1 max-w-sm mx-auto">
          {lang === "fr"
            ? "Modifiez vos filtres ou effectuez une recherche plus large pour voir d'autres propositions."
            : "Adjust your filters or try a broader search to see more items."}
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-4 px-4 py-2 bg-[#EFF5F1] dark:bg-[#0F1915] text-[#0A5C46] dark:text-[#10B981] rounded-[12px] text-xs font-semibold transition-colors cursor-pointer"
        >
          {lang === "fr" ? "Réinitialiser les filtres" : "Reset filters"}
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-7 sm:gap-x-6 sm:gap-y-8">
      {items.map((item, index) => (
        <DonationCard key={item.id} item={item} priority={index < 4} />
      ))}
    </div>
  );
}
