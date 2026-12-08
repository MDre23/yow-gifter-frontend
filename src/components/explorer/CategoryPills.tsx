"use client";

import { CATEGORIES } from "@/lib/data";
import { useUiPreferences } from "@/providers";

interface CategoryPillsProps {
  selectedCategory: string;
  totalCount: number;
  onSelectCategory: (cat: string) => void;
}

export default function CategoryPills({
  selectedCategory,
  onSelectCategory,
}: CategoryPillsProps) {
  const { lang } = useUiPreferences();

  return (
    <div className="flex items-center gap-6 overflow-x-auto border-b border-[#E5E7E6] dark:border-[#262F2B] custom-scrollbar">
      <button
        type="button"
        onClick={() => onSelectCategory("Tous")}
        className={`pb-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
          selectedCategory === "Tous"
            ? "border-[#0A5C46] dark:border-[#10B981] text-[#111312] dark:text-[#F1F4F2]"
            : "border-transparent text-[#5A615E] dark:text-[#A1ABA6] hover:text-[#111312] dark:hover:text-[#F1F4F2]"
        }`}
      >
        {lang === "fr" ? "Tous" : "All"}
      </button>
      {CATEGORIES.map((cat) => (
        <button
          key={cat.label}
          type="button"
          onClick={() => onSelectCategory(cat.label)}
          className={`pb-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
            selectedCategory === cat.label
              ? "border-[#0A5C46] dark:border-[#10B981] text-[#111312] dark:text-[#F1F4F2]"
              : "border-transparent text-[#5A615E] dark:text-[#A1ABA6] hover:text-[#111312] dark:hover:text-[#F1F4F2]"
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
