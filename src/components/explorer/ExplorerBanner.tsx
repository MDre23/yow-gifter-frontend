"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { useUiPreferences } from "@/providers";

interface ExplorerBannerProps {
  searchQuery: string;
  onChangeSearch: (val: string) => void;
  totalCount?: number;
  showFilters?: boolean;
  onToggleFilters?: () => void;
  activeFiltersCount?: number;
}

export default function ExplorerBanner({
  searchQuery,
  onChangeSearch,
  totalCount,
  showFilters = false,
  onToggleFilters,
  activeFiltersCount = 0,
}: ExplorerBannerProps) {
  const { lang } = useUiPreferences();

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
      <div className="flex items-baseline gap-3">
        <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#111312] dark:text-[#F1F4F2] tracking-tight">
          {lang === "fr" ? "Explorer" : "Explore"}
        </h1>
        {totalCount !== undefined && (
          <span className="text-sm text-[#5A615E] dark:text-[#A1ABA6]">
            {totalCount} {lang === "fr" ? (totalCount > 1 ? "objets" : "objet") : totalCount > 1 ? "items" : "item"}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2.5 w-full sm:w-auto">
        <div className="relative flex-1 sm:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5A615E] dark:text-[#A1ABA6] pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onChangeSearch(e.target.value)}
            placeholder={lang === "fr" ? "Rechercher un objet..." : "Search an item..."}
            className="w-full h-10 pl-10 pr-8 bg-[#FFFFFF] dark:bg-[#141917] border border-[#E5E7E6] dark:border-[#262F2B] rounded-[12px] text-sm text-[#111312] dark:text-[#F1F4F2] placeholder:text-[#5A615E] dark:placeholder:text-[#A1ABA6] focus:outline-none focus:border-[#0A5C46] dark:focus:border-[#10B981] transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onChangeSearch("")}
              aria-label="Effacer"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5A615E] dark:text-[#A1ABA6] hover:text-[#111312] dark:hover:text-[#F1F4F2] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {onToggleFilters && (
          <button
            type="button"
            onClick={onToggleFilters}
            className={`h-10 px-3.5 rounded-[12px] border text-sm font-medium inline-flex items-center gap-2 transition-colors shrink-0 cursor-pointer ${
              showFilters || activeFiltersCount > 0
                ? "bg-[#EFF5F1] dark:bg-[#0F1915] border-[#0A5C46] dark:border-[#10B981] text-[#0A5C46] dark:text-[#10B981]"
                : "bg-[#FFFFFF] dark:bg-[#141917] border-[#E5E7E6] dark:border-[#262F2B] text-[#111312] dark:text-[#F1F4F2] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F]"
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>{lang === "fr" ? "Filtres" : "Filters"}</span>
            {activeFiltersCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-[10px] bg-[#0A5C46] dark:bg-[#10B981] text-white dark:text-[#07241B] text-[10px] font-bold leading-none">
                {activeFiltersCount}
              </span>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
