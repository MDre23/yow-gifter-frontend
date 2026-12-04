import { Search } from 'lucide-react';

interface ExplorerBannerProps {
  searchQuery: string;
  onChangeSearch: (val: string) => void;
}

export default function ExplorerBanner({ searchQuery, onChangeSearch }: ExplorerBannerProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
      <div className="max-w-xl">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Explorer les dons
        </h1>
        <p className="text-slate-500 mt-2 text-sm">
          Trouvez l&apos;objet dont vous avez besoin, près de chez vous.
        </p>
      </div>

      {/* Barre de recherche (plus courte, style épuré) */}
      <div className="relative w-full max-w-md">
        <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onChangeSearch(e.target.value)}
          placeholder="Que recherchez-vous ?"
          className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
        />
        {searchQuery && (
          <button
            onClick={() => onChangeSearch("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 hover:text-slate-700"
          >
            Effacer
          </button>
        )}
      </div>
    </div>
  );
}