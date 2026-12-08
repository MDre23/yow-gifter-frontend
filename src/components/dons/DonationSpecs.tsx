"use client";

import { useUiPreferences } from "@/providers";

interface DonationSpecsProps {
  description: string;
  category: string;
  condition: string;
  quantity: number;
}

export default function DonationSpecs({
  description,
  category,
  condition,
  quantity,
}: DonationSpecsProps) {
  const { lang } = useUiPreferences();

  const conditionLabels: Record<string, string> = {
    NEUF: lang === "fr" ? "Neuf" : "New",
    COMME_NEUF: lang === "fr" ? "Comme neuf" : "Like new",
    TRES_BON: lang === "fr" ? "Très bon état" : "Very good",
    BON: lang === "fr" ? "Bon état" : "Good",
    POUR_PIECES: lang === "fr" ? "Pour pièces" : "For parts",
  };

  return (
    <div className="pt-6 border-t border-[#E5E7E6] dark:border-[#262F2B] space-y-6">
      <div>
        <h2 className="font-heading text-base font-semibold text-[#111312] dark:text-[#F1F4F2]">
          {lang === "fr" ? "Description" : "Description"}
        </h2>
        <p className="text-sm text-[#5A615E] dark:text-[#A1ABA6] mt-2.5 leading-relaxed whitespace-pre-line">
          {description}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#E5E7E6] dark:border-[#262F2B]">
        <div>
          <span className="text-xs text-[#5A615E] dark:text-[#A1ABA6]">
            {lang === "fr" ? "Catégorie" : "Category"}
          </span>
          <p className="text-sm font-semibold text-[#111312] dark:text-[#F1F4F2] mt-0.5">
            {category}
          </p>
        </div>
        <div>
          <span className="text-xs text-[#5A615E] dark:text-[#A1ABA6]">
            {lang === "fr" ? "État" : "Condition"}
          </span>
          <p className="text-sm font-semibold text-[#111312] dark:text-[#F1F4F2] mt-0.5">
            {conditionLabels[condition] || condition}
          </p>
        </div>
        <div>
          <span className="text-xs text-[#5A615E] dark:text-[#A1ABA6]">
            {lang === "fr" ? "Quantité" : "Quantity"}
          </span>
          <p className="text-sm font-semibold text-[#111312] dark:text-[#F1F4F2] mt-0.5">
            {quantity}{" "}
            {lang === "fr"
              ? `article${quantity > 1 ? "s" : ""}`
              : `item${quantity > 1 ? "s" : ""}`}
          </p>
        </div>
      </div>
    </div>
  );
}
