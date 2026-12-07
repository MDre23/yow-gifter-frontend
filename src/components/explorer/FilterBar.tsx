"use client";

import { ChevronDown } from "lucide-react";
import { CAMEROON_LOCATIONS, CITIES } from "@/lib/cameroon-locations";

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
  onChangeStatus 
}: FilterBarProps) {
  const selectClass = "w-full pl-3 pr-8 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-700 hover:border-slate-300 focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400/20 appearance-none cursor-pointer transition-colors shadow-sm";

  const availableNeighborhoods = selectedCity !== "all" ? CAMEROON_LOCATIONS[selectedCity] || [] : [];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl">
      
      {/* FILTRE VILLE */}
      <div className="relative">
        <select 
          value={selectedCity} 
          onChange={(e) => {
            onChangeCity(e.target.value);
            onChangeNeighborhood("all"); // Reset quartier quand on change de ville
          }} 
          className={selectClass}
        >
          <option value="all">Toutes les villes</option>
          {CITIES.map((city) => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
      </div>

      {/* FILTRE QUARTIER */}
      <div className="relative">
        <select 
          value={selectedNeighborhood} 
          onChange={(e) => onChangeNeighborhood(e.target.value)} 
          className={selectClass}
          disabled={selectedCity === "all"}
        >
          <option value="all">Tous les quartiers</option>
          {availableNeighborhoods.map((q) => (
            <option key={q} value={q}>{q}</option>
          ))}
        </select>
        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
      </div>

      {/* FILTRE ETAT */}
      <div className="relative">
        <select value={selectedCondition} onChange={(e) => onChangeCondition(e.target.value)} className={selectClass}>
          <option value="all">État d'usure</option>
          <option value="NEUF">Neuf</option>
          <option value="COMME_NEUF">Comme neuf</option>
          <option value="TRES_BON">Très bon état</option>
          <option value="BON">Bon état</option>
          <option value="POUR_PIECES">Pour pièces</option>
        </select>
        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
      </div>

      {/* FILTRE STATUT */}
      <div className="relative">
        <select value={selectedStatus} onChange={(e) => onChangeStatus(e.target.value)} className={selectClass}>
          <option value="all">Disponibilité</option>
          <option value="AVAILABLE">Disponible</option>
          <option value="RESERVED">Réservé</option>
          <option value="GIVEN">Donné</option>
        </select>
        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
      </div>

    </div>
  );
}