import { CATEGORIES } from "@/lib/data";

interface CategoryPillsProps {
  selectedCategory: string;
  totalCount: number;
  onSelectCategory: (cat: string) => void;
}

export default function CategoryPills({ selectedCategory, totalCount, onSelectCategory }: CategoryPillsProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar">
      <button
        onClick={() => onSelectCategory("Tous")}
        className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
          selectedCategory === "Tous"
            ? "bg-[#004e3e] text-white shadow-sm"
            : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-slate-300"
        }`}
      >
        Tous ({totalCount})
      </button>
      {CATEGORIES.map((cat) => (
        <button
          key={cat.label}
          onClick={() => onSelectCategory(cat.label)}
          className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
            selectedCategory === cat.label
              ? "bg-[#004e3e] text-white shadow-sm"
              : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-slate-300"
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}