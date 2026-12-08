"use client";

import { useState, useMemo } from "react";
import { Search, MapPin } from "lucide-react";
import { CAMEROON_LOCATIONS, CITIES } from "@/lib/cameroon-locations";
import { useUiPreferences } from "@/providers";

interface LocationSelectorProps {
  city: string;
  neighborhood: string;
  onChangeCity: (val: string) => void;
  onChangeNeighborhood: (val: string) => void;
}

export default function LocationSelector({
  city,
  neighborhood,
  onChangeCity,
  onChangeNeighborhood,
}: LocationSelectorProps) {
  const { lang } = useUiPreferences();
  const [citySearch, setCitySearch] = useState("");
  const [neighborhoodSearch, setNeighborhoodSearch] = useState("");
  const [showCityList, setShowCityList] = useState(false);
  const [showNeighborhoodList, setShowNeighborhoodList] = useState(false);

  const filteredCities = useMemo(() => {
    if (!citySearch) return CITIES;
    return CITIES.filter((c) => c.toLowerCase().includes(citySearch.toLowerCase()));
  }, [citySearch]);

  const availableNeighborhoods = useMemo(() => {
    const list = CAMEROON_LOCATIONS[city] || [];
    if (!neighborhoodSearch) return list;
    return list.filter((n) => n.toLowerCase().includes(neighborhoodSearch.toLowerCase()));
  }, [city, neighborhoodSearch]);

  const inputClass =
    "w-full h-10 pl-9 pr-3 rounded-[12px] bg-[#FFFFFF] dark:bg-[#1B221F] border border-[#E5E7E6] dark:border-[#262F2B] text-sm text-[#111312] dark:text-[#F1F4F2] placeholder:text-[#5A615E] dark:placeholder:text-[#A1ABA6] focus:border-[#0A5C46] dark:focus:border-[#10B981] outline-none transition-colors";

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {/* SÉLECTEUR VILLE */}
      <div className="relative">
        <label className="block text-xs font-medium text-[#111312] dark:text-[#F1F4F2] mb-1">
          {lang === "fr" ? "Ville" : "City"}
        </label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5A615E] dark:text-[#A1ABA6] pointer-events-none" />
          <input
            type="text"
            value={showCityList ? citySearch : city}
            onChange={(e) => {
              setCitySearch(e.target.value);
              setShowCityList(true);
            }}
            onFocus={() => {
              setCitySearch("");
              setShowCityList(true);
            }}
            onBlur={() => setTimeout(() => setShowCityList(false), 200)}
            placeholder={lang === "fr" ? "Rechercher une ville..." : "Search a city..."}
            className={inputClass}
          />
        </div>
        {showCityList && (
          <ul className="absolute z-50 w-full mt-1 max-h-48 overflow-y-auto bg-[#FFFFFF] dark:bg-[#141917] border border-[#E5E7E6] dark:border-[#262F2B] rounded-[12px] shadow-lg">
            {filteredCities.map((c) => (
              <li
                key={c}
                onClick={() => {
                  onChangeCity(c);
                  onChangeNeighborhood("");
                  setCitySearch("");
                  setShowCityList(false);
                }}
                className="px-3.5 py-2 text-sm text-[#111312] dark:text-[#F1F4F2] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F] cursor-pointer"
              >
                {c}
              </li>
            ))}
            {filteredCities.length === 0 && (
              <li className="px-3.5 py-2 text-sm text-[#5A615E] dark:text-[#A1ABA6]">
                {lang === "fr" ? "Aucune ville trouvée" : "No city found"}
              </li>
            )}
          </ul>
        )}
      </div>

      {/* SÉLECTEUR QUARTIER */}
      <div className="relative">
        <label className="block text-xs font-medium text-[#111312] dark:text-[#F1F4F2] mb-1">
          {lang === "fr" ? "Quartier" : "Neighborhood"}
        </label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5A615E] dark:text-[#A1ABA6] pointer-events-none" />
          <input
            type="text"
            disabled={!city}
            value={showNeighborhoodList ? neighborhoodSearch : neighborhood}
            onChange={(e) => {
              setNeighborhoodSearch(e.target.value);
              setShowNeighborhoodList(true);
            }}
            onFocus={() => {
              setNeighborhoodSearch("");
              setShowNeighborhoodList(true);
            }}
            onBlur={() => setTimeout(() => setShowNeighborhoodList(false), 200)}
            placeholder={
              city
                ? lang === "fr"
                  ? "Rechercher un quartier..."
                  : "Search neighborhood..."
                : lang === "fr"
                  ? "Choisissez d'abord une ville"
                  : "Select a city first"
            }
            className={`${inputClass} disabled:opacity-60 disabled:cursor-not-allowed`}
          />
        </div>
        {showNeighborhoodList && city && (
          <ul className="absolute z-50 w-full mt-1 max-h-48 overflow-y-auto bg-[#FFFFFF] dark:bg-[#141917] border border-[#E5E7E6] dark:border-[#262F2B] rounded-[12px] shadow-lg">
            {availableNeighborhoods.map((n) => (
              <li
                key={n}
                onClick={() => {
                  onChangeNeighborhood(n);
                  setNeighborhoodSearch("");
                  setShowNeighborhoodList(false);
                }}
                className="px-3.5 py-2 text-sm text-[#111312] dark:text-[#F1F4F2] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F] cursor-pointer"
              >
                {n}
              </li>
            ))}
            {availableNeighborhoods.length === 0 && (
              <li className="px-3.5 py-2 text-sm text-[#5A615E] dark:text-[#A1ABA6]">
                {lang === "fr" ? "Aucun quartier trouvé" : "No neighborhood found"}
              </li>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}
