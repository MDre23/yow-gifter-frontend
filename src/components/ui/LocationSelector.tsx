"use client";

import { useState, useMemo } from "react";
import { Search, MapPin } from "lucide-react";
import { CAMEROON_LOCATIONS, CITIES } from "@/lib/cameroon-locations";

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

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {/* SÉLECTEUR VILLE */}
      <div className="relative">
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Ville</label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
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
            placeholder="Rechercher une ville..."
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-[#004e3e] focus:ring-2 focus:ring-[#004e3e]/15 outline-none transition-all"
          />
        </div>
        {showCityList && (
          <ul className="absolute z-50 w-full mt-1 max-h-48 overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-xl">
            {filteredCities.map((c) => (
              <li
                key={c}
                onClick={() => {
                  onChangeCity(c);
                  onChangeNeighborhood(""); // Reset quartier
                  setCitySearch("");
                  setShowCityList(false);
                }}
                className="px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                {c}
              </li>
            ))}
            {filteredCities.length === 0 && (
              <li className="px-4 py-2 text-sm text-slate-400">Aucune ville trouvée</li>
            )}
          </ul>
        )}
      </div>

      {/* SÉLECTEUR QUARTIER */}
      <div className="relative">
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Quartier</label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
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
            placeholder={city ? "Rechercher un quartier..." : "Choisissez d'abord une ville"}
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-[#004e3e] focus:ring-2 focus:ring-[#004e3e]/15 outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          />
        </div>
        {showNeighborhoodList && city && (
          <ul className="absolute z-50 w-full mt-1 max-h-48 overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-xl">
            {availableNeighborhoods.map((n) => (
              <li
                key={n}
                onClick={() => {
                  onChangeNeighborhood(n);
                  setNeighborhoodSearch("");
                  setShowNeighborhoodList(false);
                }}
                className="px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                {n}
              </li>
            ))}
            {availableNeighborhoods.length === 0 && (
              <li className="px-4 py-2 text-sm text-slate-400">Aucun quartier trouvé</li>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}