"use client";

import { useState, useMemo } from "react";
import { X } from "lucide-react";
import { Donation } from "@/types";
import { ExplorerBanner, CategoryPills, FilterBar, DonationGrid, Pagination } from "@/components/explorer";
import { useUiPreferences } from "@/providers";

interface ExplorerClientProps {
  initialDonations: Donation[];
  initialError: string | null;
  currentPage: number;
  totalPages: number;
  totalElements: number;
}

export default function ExplorerClient({
  initialDonations,
  initialError,
  currentPage,
  totalPages,
  totalElements,
}: ExplorerClientProps) {
  const { lang } = useUiPreferences();
  const [donations] = useState<Donation[]>(initialDonations);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Tous");
  const [selectedCity, setSelectedCity] = useState<string>("all");
  const [selectedCondition, setSelectedCondition] = useState<string>("all");
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [showFilters, setShowFilters] = useState(false);

  const activeFiltersCount = [
    selectedCity !== "all",
    selectedCondition !== "all",
    selectedNeighborhood !== "all",
    selectedStatus !== "all",
  ].filter(Boolean).length;

  const filteredDonations = useMemo(() => {
    return donations.filter((item) => {
      if (
        searchQuery &&
        !item.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !item.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
        return false;
      if (selectedCategory !== "Tous" && item.category !== selectedCategory) return false;
      if (selectedCity !== "all" && item.city !== selectedCity) return false;
      if (selectedCondition !== "all" && item.condition !== selectedCondition) return false;
      if (selectedNeighborhood !== "all" && item.neighborhood !== selectedNeighborhood) return false;
      if (selectedStatus !== "all" && item.status !== selectedStatus) return false;
      return true;
    });
  }, [
    donations,
    searchQuery,
    selectedCategory,
    selectedCity,
    selectedCondition,
    selectedNeighborhood,
    selectedStatus,
  ]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("Tous");
    setSelectedCity("all");
    setSelectedCondition("all");
    setSelectedNeighborhood("all");
    setSelectedStatus("all");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {initialError && (
        <div
          role="alert"
          className="mb-6 p-4 rounded-[12px] bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-sm font-medium"
        >
          {initialError}
        </div>
      )}

      <ExplorerBanner
        searchQuery={searchQuery}
        onChangeSearch={setSearchQuery}
        totalCount={filteredDonations.length || totalElements}
        showFilters={showFilters}
        onToggleFilters={() => setShowFilters((v) => !v)}
        activeFiltersCount={activeFiltersCount}
      />

      <div className="mb-6">
        <CategoryPills
          selectedCategory={selectedCategory}
          totalCount={totalElements}
          onSelectCategory={setSelectedCategory}
        />
      </div>

      {showFilters && (
        <div className="mb-6 space-y-2.5">
          <FilterBar
            selectedCity={selectedCity}
            selectedCondition={selectedCondition}
            selectedNeighborhood={selectedNeighborhood}
            selectedStatus={selectedStatus}
            onChangeCity={setSelectedCity}
            onChangeCondition={setSelectedCondition}
            onChangeNeighborhood={setSelectedNeighborhood}
            onChangeStatus={setSelectedStatus}
          />
          {activeFiltersCount > 0 && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1 text-xs text-[#5A615E] dark:text-[#A1ABA6] hover:text-red-500 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>{lang === "fr" ? "Réinitialiser les filtres" : "Reset filters"}</span>
            </button>
          )}
        </div>
      )}

      <DonationGrid items={filteredDonations} onResetFilters={handleResetFilters} />

      <Pagination currentPage={currentPage} totalPages={totalPages} basePath="/explorer" />
    </div>
  );
}
