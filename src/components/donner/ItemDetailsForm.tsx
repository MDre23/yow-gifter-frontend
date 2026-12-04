import { ChevronDown, Minus, Plus } from "lucide-react";
import { CategoryType, ConditionType } from "@/types";

interface ItemDetailsFormProps {
  title: string;
  category: CategoryType;
  condition: ConditionType;
  quantity: number;
  description: string;
  onChangeTitle: (val: string) => void;
  onChangeCategory: (val: CategoryType) => void;
  onChangeCondition: (val: ConditionType) => void;
  onChangeQuantity: (val: number) => void;
  onChangeDescription: (val: string) => void;
}

export default function ItemDetailsForm({
  title,
  category,
  condition,
  quantity,
  description,
  onChangeTitle,
  onChangeCategory,
  onChangeCondition,
  onChangeQuantity,
  onChangeDescription,
}: ItemDetailsFormProps) {
  const field =
    "w-full h-11 px-4 rounded-2xl bg-[#f4f6f5] border border-transparent text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-[#004e3e] focus:ring-2 focus:ring-[#004e3e]/15 transition-colors";
  const label = "block text-sm font-medium text-slate-700 mb-1.5";

  return (
    <section className="bg-white rounded-[28px] shadow-[0_6px_24px_rgba(15,23,42,0.05)] p-5 sm:p-6 space-y-4">
      <h2 className="text-base font-semibold text-slate-900">Détails</h2>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label htmlFor="dn-title" className="text-sm font-medium text-slate-700">Titre</label>
          <span className="text-xs text-slate-400">{title.length}/100</span>
        </div>
        <input
          id="dn-title"
          type="text"
          required
          maxLength={100}
          value={title}
          onChange={(e) => onChangeTitle(e.target.value)}
          placeholder="Ex : Manuel de maths Terminale C"
          className={field}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="dn-cat" className={label}>Catégorie</label>
          <div className="relative">
            <select id="dn-cat" value={category} onChange={(e) => onChangeCategory(e.target.value as CategoryType)} className={`${field} pr-10 appearance-none cursor-pointer`}>
              <option value="Livres & Manuels">Livres & Manuels</option>
              <option value="Informatique & Tech">Informatique & Tech</option>
              <option value="Mobilier & Logement">Mobilier & Logement</option>
              <option value="Vêtements & Textiles">Vêtements & Textiles</option>
              <option value="Équipements domestiques">Équipements domestiques</option>
              <option value="Autres">Autres</option>
            </select>
            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>
        </div>

        <div>
          <label htmlFor="dn-cond" className={label}>État</label>
          <div className="relative">
            <select id="dn-cond" value={condition} onChange={(e) => onChangeCondition(e.target.value as ConditionType)} className={`${field} pr-10 appearance-none cursor-pointer`}>
              <option value="NEUF">Neuf</option>
              <option value="COMME_NEUF">Comme neuf</option>
              <option value="TRES_BON">Très bon état</option>
              <option value="BON">Bon état</option>
              <option value="POUR_PIECES">Pour pièces</option>
            </select>
            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>
        </div>
      </div>

      <div>
        <span className={label}>Quantité</span>
        <div className="inline-flex items-center h-11 rounded-full bg-[#f4f6f5]">
          <button type="button" aria-label="Diminuer" onClick={() => onChangeQuantity(Math.max(1, quantity - 1))} className="w-11 h-11 flex items-center justify-center rounded-full bg-white shadow-sm text-[#004e3e] hover:bg-[#e6f0ee] cursor-pointer">
            <Minus className="w-4 h-4" />
          </button>
          <span className="w-8 text-center text-sm font-medium text-slate-900">{quantity}</span>
          <button type="button" aria-label="Augmenter" onClick={() => onChangeQuantity(quantity + 1)} className="w-11 h-11 flex items-center justify-center rounded-full bg-white shadow-sm text-[#004e3e] hover:bg-[#e6f0ee] cursor-pointer">
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div>
        <label htmlFor="dn-desc" className={label}>Description</label>
        <textarea
          id="dn-desc"
          required
          rows={4}
          value={description}
          onChange={(e) => onChangeDescription(e.target.value)}
          placeholder="Taille, état, défauts éventuels…"
          className={`${field} h-auto py-3 resize-none`}
        />
      </div>
    </section>
  );
}
