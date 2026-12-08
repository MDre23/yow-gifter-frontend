"use client";

import { ChevronDown, Minus, Plus } from "lucide-react";
import { CategoryType, ConditionType } from "@/types";
import { useUiPreferences } from "@/providers";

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
  const { lang } = useUiPreferences();
  const field =
    "w-full h-11 px-3.5 rounded-[12px] bg-[#FFFFFF] dark:bg-[#141917] border border-[#E5E7E6] dark:border-[#262F2B] text-sm text-[#111312] dark:text-[#F1F4F2] placeholder:text-[#5A615E] dark:placeholder:text-[#A1ABA6] focus:outline-none focus:border-[#0A5C46] dark:focus:border-[#10B981] transition-colors";
  const label = "block text-xs font-medium text-[#111312] dark:text-[#F1F4F2] mb-1.5";

  return (
    <section className="space-y-4">
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label htmlFor="dn-title" className="text-xs font-medium text-[#111312] dark:text-[#F1F4F2]">
            {lang === "fr" ? "Titre" : "Title"}
          </label>
          <span className="text-xs text-[#5A615E] dark:text-[#A1ABA6]">{title.length}/100</span>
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
          <label htmlFor="dn-cat" className={label}>
            {lang === "fr" ? "Catégorie" : "Category"}
          </label>
          <div className="relative">
            <select
              id="dn-cat"
              value={category}
              onChange={(e) => onChangeCategory(e.target.value as CategoryType)}
              className={`${field} pr-10 appearance-none cursor-pointer`}
            >
              <option value="Livres & Manuels">Livres & Manuels</option>
              <option value="Informatique & Tech">Informatique & Tech</option>
              <option value="Mobilier & Logement">Mobilier & Logement</option>
              <option value="Vêtements & Textiles">Vêtements & Textiles</option>
              <option value="Équipements domestiques">Équipements domestiques</option>
              <option value="Autres">Autres</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5A615E] dark:text-[#A1ABA6] pointer-events-none" />
          </div>
        </div>

        <div>
          <label htmlFor="dn-cond" className={label}>
            {lang === "fr" ? "État" : "Condition"}
          </label>
          <div className="relative">
            <select
              id="dn-cond"
              value={condition}
              onChange={(e) => onChangeCondition(e.target.value as ConditionType)}
              className={`${field} pr-10 appearance-none cursor-pointer`}
            >
              <option value="NEUF">Neuf</option>
              <option value="COMME_NEUF">Comme neuf</option>
              <option value="TRES_BON">Très bon état</option>
              <option value="BON">Bon état</option>
              <option value="POUR_PIECES">Pour pièces</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5A615E] dark:text-[#A1ABA6] pointer-events-none" />
          </div>
        </div>
      </div>

      <div>
        <span className={label}>{lang === "fr" ? "Quantité" : "Quantity"}</span>
        <div className="inline-flex items-center h-10 rounded-[12px] bg-[#FFFFFF] dark:bg-[#141917] border border-[#E5E7E6] dark:border-[#262F2B]">
          <button
            type="button"
            aria-label="Diminuer"
            onClick={() => onChangeQuantity(Math.max(1, quantity - 1))}
            className="w-10 h-10 flex items-center justify-center rounded-l-[12px] text-[#5A615E] dark:text-[#A1ABA6] hover:text-[#111312] dark:hover:text-[#F1F4F2] cursor-pointer"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="w-8 text-center text-sm font-semibold text-[#111312] dark:text-[#F1F4F2]">
            {quantity}
          </span>
          <button
            type="button"
            aria-label="Augmenter"
            onClick={() => onChangeQuantity(quantity + 1)}
            className="w-10 h-10 flex items-center justify-center rounded-r-[12px] text-[#5A615E] dark:text-[#A1ABA6] hover:text-[#111312] dark:hover:text-[#F1F4F2] cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div>
        <label htmlFor="dn-desc" className={label}>
          Description
        </label>
        <textarea
          id="dn-desc"
          required
          rows={3}
          value={description}
          onChange={(e) => onChangeDescription(e.target.value)}
          placeholder="État, dimensions ou défauts éventuels..."
          className={`${field} h-auto py-3 resize-none`}
        />
      </div>
    </section>
  );
}
