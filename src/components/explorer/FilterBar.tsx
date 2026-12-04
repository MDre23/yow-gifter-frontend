import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { YAOUNDE_NEIGHBORHOODS } from "@/lib/data";

interface FilterBarProps {
  selectedCondition: string;
  selectedNeighborhood: string;
  selectedStatus: string;
  onChangeCondition: (val: string) => void;
  onChangeNeighborhood: (val: string) => void;
  onChangeStatus: (val: string) => void;
  onReset?: () => void;
  activeFiltersCount?: number;
}

export default function FilterBar({
  selectedCondition,
  selectedNeighborhood,
  selectedStatus,
  onChangeCondition,
  onChangeNeighborhood,
  onChangeStatus,
  onReset,
  activeFiltersCount = 0,
}: FilterBarProps) {
  const selectClass = "w-full pl-3 pr-9 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-800 hover:border-emerald-300 focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 appearance-none cursor-pointer transition-colors";

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <div className="relative">
        <select value={selectedCondition} onChange={(e) => onChangeCondition(e.target.value)} className={selectClass}>
          <option value="all">État : Tous</option>
          <option value="NEUF">Neuf</option>
          <option value="COMME_NEUF">Comme neuf</option>
          <option value="TRES_BON">Très bon état</option>
          <option value="BON">Bon état</option>
          <option value="POUR_PIECES">Pour pièces</option>
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
      </div>

      <div className="relative">
        <select value={selectedNeighborhood} onChange={(e) => onChangeNeighborhood(e.target.value)} className={selectClass}>
          <option value="all">Quartier : Tous</option>
          {YAOUNDE_NEIGHBORHOODS.map((q) => (<option key={q} value={q}>{q}</option>))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
      </div>

      <div className="relative">
        <select value={selectedStatus} onChange={(e) => onChangeStatus(e.target.value)} className={selectClass}>
          <option value="all">Disponibilité : Toutes</option>
          <option value="AVAILABLE">Disponible</option>
          <option value="RESERVED">En cours de réservation</option>
          <option value="GIVEN">Donnés</option>
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
      </div>
    </div>
  );
}