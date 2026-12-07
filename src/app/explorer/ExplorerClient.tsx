"use client";

import { useState, useMemo } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { Donation } from "@/types";
import { ExplorerBanner, CategoryPills, FilterBar, DonationGrid, Pagination } from "@/components/explorer";

interface ExplorerClientProps {
  initialDonations: Donation[];
  initialError: string | null;
  currentPage: number;
  totalPages: number;
  totalElements: number;
}

export default function ExplorerClient({ initialDonations, initialError, currentPage, totalPages, totalElements }: ExplorerClientProps) {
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
    selectedStatus !== "all"
  ].filter(Boolean).length;

  const filteredDonations = useMemo(() => {
    return donations.filter((item) => {
      if (searchQuery && !item.title.toLowerCase().includes(searchQuery.toLowerCase()) && !item.description.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      if (selectedCategory !== "Tous" && item.category !== selectedCategory) return false;
      if (selectedCity !== "all" && item.city !== selectedCity) return false;
      if (selectedCondition !== "all" && item.condition !== selectedCondition) return false;
      if (selectedNeighborhood !== "all" && item.neighborhood !== selectedNeighborhood) return false;
      if (selectedStatus !== "all" && item.status !== selectedStatus) return false;
      return true;
    });
  }, [donations, searchQuery, selectedCategory, selectedCity, selectedCondition, selectedNeighborhood, selectedStatus]);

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
        <div role="alert" className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
          {initialError}
        </div>
      )}

      <div className="pt-2 pb-6">
        <ExplorerBanner searchQuery={searchQuery} onChangeSearch={setSearchQuery} />
        <CategoryPills selectedCategory={selectedCategory} totalCount={totalElements} onSelectCategory={setSelectedCategory} />
      </div>

      <div className="sticky top-16 z-30 bg-[#f8fafc]/95 backdrop-blur-md border-y border-slate-200/60 py-3 mb-6 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 hover:border-slate-300 transition-colors shadow-sm"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filtres
            {activeFiltersCount > 0 && (
              <span className="ml-1 px-1.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold leading-none">
                {activeFiltersCount}
              </span>
            )}
          </button>

          <div className="flex items-center gap-3 text-sm text-slate-500">
            <span className="font-semibold text-slate-800">{filteredDonations.length}</span>
            <span className="hidden sm:inline">{filteredDonations.length > 1 ? "articles" : "article"}</span>
          </div>
        </div>

        <div className={`mt-3 ${showFilters ? "block" : "hidden"} md:block`}>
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
            <button onClick={handleResetFilters} className="mt-2 inline-flex items-center gap-1 text-xs text-slate-500 hover:text-red-600 transition-colors">
              <X className="w-3 h-3" /> Réinitialiser les filtres
            </button>
          )}
        </div>
      </div>

      <DonationGrid items={filteredDonations} onResetFilters={handleResetFilters} />

      <Pagination currentPage={currentPage} totalPages={totalPages} basePath="/explorer" />
    </div>
  );
}