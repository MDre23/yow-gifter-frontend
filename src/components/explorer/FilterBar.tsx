"use client";

import { ChevronDown } from "lucide-react";
import { CAMEROON_LOCATIONS, CITIES } from "@/lib/cameroon-locations";
import { useUiPreferences } from "@/providers";

interface FilterBarProps {
  selectedCity: string;
  selectedCondition: string;
  selectedNeighborhood: string;
  selectedStatus: string;
  onChangeCity: (val: string) => void;
  onChangeCondition: (val: string) => void;
  onChangeNeighborhood: (val: string) => void;
  onChangeStatus: (val: string) => void;
}

export default function FilterBar({
  selectedCity,
  selectedCondition,
  selectedNeighborhood,
  selectedStatus,
  onChangeCity,
  onChangeCondition,
  onChangeNeighborhood,
  onChangeStatus,
}: FilterBarProps) {
  const { lang } = useUiPreferences();
  const selectClass =
    "w-full h-10 pl-3.5 pr-8 bg-[#FFFFFF] dark:bg-[#141917] border border-[#E5E7E6] dark:border-[#262F2B] rounded-[12px] text-xs font-medium text-[#111312] dark:text-[#F1F4F2] focus:outline-none focus:border-[#0A5C46] dark:focus:border-[#10B981] appearance-none cursor-pointer transition-colors disabled:opacity-50";

  const availableNeighborhoods =
    selectedCity !== "all" ? CAMEROON_LOCATIONS[selectedCity] || [] : [];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl">
      <div className="relative">
        <select
          value={selectedCity}
          onChange={(e) => {
            onChangeCity(e.target.value);
            onChangeNeighborhood("all");
          }}
          className={selectClass}
        >
          <option value="all">{lang === "fr" ? "Toutes les villes" : "All cities"}</option>
          {CITIES.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5A615E] dark:text-[#A1ABA6] pointer-events-none" />
      </div>

      <div className="relative">
        <select
          value={selectedNeighborhood}
          onChange={(e) => onChangeNeighborhood(e.target.value)}
          className={selectClass}
          disabled={selectedCity === "all"}
        >
          <option value="all">{lang === "fr" ? "Tous les quartiers" : "All neighborhoods"}</option>
          {availableNeighborhoods.map((q) => (
            <option key={q} value={q}>
              {q}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5A615E] dark:text-[#A1ABA6] pointer-events-none" />
      </div>

      <div className="relative">
        <select
          value={selectedCondition}
          onChange={(e) => onChangeCondition(e.target.value)}
          className={selectClass}
        >
          <option value="all">{lang === "fr" ? "Tous les états" : "All conditions"}</option>
          <option value="NEUF">Neuf</option>
          <option value="COMME_NEUF">Comme neuf</option>
          <option value="TRES_BON">Très bon état</option>
          <option value="BON">Bon état</option>
          <option value="POUR_PIECES">Pour pièces</option>
        </select>
        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5A615E] dark:text-[#A1ABA6] pointer-events-none" />
      </div>

      <div className="relative">
        <select
          value={selectedStatus}
          onChange={(e) => onChangeStatus(e.target.value)}
          className={selectClass}
        >
          <option value="all">
            {lang === "fr" ? "Toutes disponibilités" : "All availability"}
          </option>
          <option value="AVAILABLE">{lang === "fr" ? "Disponible" : "Available"}</option>
          <option value="RESERVED">{lang === "fr" ? "Réservé" : "Reserved"}</option>
          <option value="GIVEN">{lang === "fr" ? "Donné" : "Given"}</option>
        </select>
        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5A615E] dark:text-[#A1ABA6] pointer-events-none" />
      </div>
    </div>
  );
}
