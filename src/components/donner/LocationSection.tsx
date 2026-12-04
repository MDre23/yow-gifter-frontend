import { ChevronDown } from "lucide-react";
import { YAOUNDE_NEIGHBORHOODS } from "@/lib/data";

interface LocationSectionProps {
  city: string;
  neighborhood: string;
  onChangeNeighborhood: (val: string) => void;
}

export default function LocationSection({ city, neighborhood, onChangeNeighborhood }: LocationSectionProps) {
  return (
    <section className="bg-white rounded-[28px] shadow-[0_6px_24px_rgba(15,23,42,0.05)] p-5 sm:p-6">
      <h2 className="text-base font-semibold text-slate-900">Lieu</h2>
      <p className="text-xs text-slate-500 mt-0.5 mb-4">Seul le quartier est affiché sur l&apos;annonce.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="dn-city" className="block text-sm font-medium text-slate-700 mb-1.5">Ville</label>
          <input id="dn-city" type="text" disabled value={city} className="w-full h-11 px-4 rounded-2xl bg-[#eef1f0] border border-transparent text-sm text-slate-500 cursor-not-allowed" />
        </div>
        <div>
          <label htmlFor="dn-nb" className="block text-sm font-medium text-slate-700 mb-1.5">Quartier</label>
          <div className="relative">
            <select
              id="dn-nb"
              value={neighborhood}
              onChange={(e) => onChangeNeighborhood(e.target.value)}
              className="w-full h-11 pl-4 pr-10 rounded-2xl bg-[#f4f6f5] border border-transparent text-sm text-slate-900 appearance-none cursor-pointer focus:bg-white focus:outline-none focus:border-[#004e3e] focus:ring-2 focus:ring-[#004e3e]/15"
            >
              {YAOUNDE_NEIGHBORHOODS.map((q) => (
                <option key={q} value={q}>{q}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
