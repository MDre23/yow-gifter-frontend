import { ChevronDown } from "lucide-react";
import { YAOUNDE_NEIGHBORHOODS } from "@/lib/data";

interface FilterBarProps {
  selectedCondition: string;
  selectedNeighborhood: string;
  selectedStatus: string;
  onChangeCondition: (val: string) => void;
  onChangeNeighborhood: (val: string) => void;
  onChangeStatus: (val: string) => void;
}

export default function FilterBar({ selectedCondition, selectedNeighborhood, selectedStatus, onChangeCondition, onChangeNeighborhood, onChangeStatus }: FilterBarProps) {
  const selectClass = "w-full pl-3 pr-8 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-700 hover:border-slate-300 focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400/20 appearance-none cursor-pointer transition-colors shadow-sm";

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl">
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

      <div className="relative">
        <select value={selectedNeighborhood} onChange={(e) => onChangeNeighborhood(e.target.value)} className={selectClass}>
          <option value="all">Quartier</option>
          {YAOUNDE_NEIGHBORHOODS.map((q) => <option key={q} value={q}>{q}</option>)}
        </select>
        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
      </div>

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