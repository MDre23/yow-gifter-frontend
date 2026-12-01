"use client";

import { useState, useMemo } from "react";
import { Donation } from "@/types";
import {
  ExplorerBanner,
  CategoryPills,
  FilterBar,
  DonationGrid,
} from "@/components/explorer";

interface ExplorerClientProps {
  initialDonations: Donation[];
  initialError: string | null;
}

export default function ExplorerClient({ initialDonations, initialError }: ExplorerClientProps) {
  // On initialise directement avec les données du serveur !
  const [donations] = useState<Donation[]>(initialDonations);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Tous");
  const [selectedCondition, setSelectedCondition] = useState<string>("all");
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");

  const filteredDonations = useMemo(() => {
    return donations.filter((item) => {
      if (searchQuery && !item.title.toLowerCase().includes(searchQuery.toLowerCase()) && !item.description.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      if (selectedCategory !== "Tous" && item.category !== selectedCategory) return false;
      if (selectedCondition !== "all" && item.condition !== selectedCondition) return false;
      if (selectedNeighborhood !== "all" && !item.neighborhood.toLowerCase().includes(selectedNeighborhood.toLowerCase())) return false;
      if (selectedStatus !== "all" && item.status !== selectedStatus) return false;
      return true;
    });
  }, [donations, searchQuery, selectedCategory, selectedCondition, selectedNeighborhood, selectedStatus]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("Tous");
    setSelectedCondition("all");
    setSelectedNeighborhood("all");
    setSelectedStatus("all");
  };

  return (
    <>
      {initialError && (
        <div role="alert" className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-semibold">
          {initialError}
        </div>
      )}
      
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-slate-100 mb-6">
        <ExplorerBanner searchQuery={searchQuery} onChangeSearch={setSearchQuery} />
        <CategoryPills selectedCategory={selectedCategory} totalCount={donations.length} onSelectCategory={setSelectedCategory} />
        <FilterBar
          selectedCondition={selectedCondition}
          selectedNeighborhood={selectedNeighborhood}
          selectedStatus={selectedStatus}
          onChangeCondition={setSelectedCondition}
          onChangeNeighborhood={setSelectedNeighborhood}
          onChangeStatus={setSelectedStatus}
        />
      </div>

      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            {filteredDonations.length} {filteredDonations.length > 1 ? "articles disponibles" : "article disponible"}
          </span>
          {!initialError && (
            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-[#004e3e] text-[10px] font-bold">
              ● Connecté API Live
            </span>
          )}
        </div>
      </div>

      <DonationGrid items={filteredDonations} onResetFilters={handleResetFilters} />
    </>
  );
}