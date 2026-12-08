"use client";

import LocationSelector from "@/components/ui/LocationSelector";
import { useUiPreferences } from "@/providers";

interface LocationSectionProps {
  city: string;
  neighborhood: string;
  onChangeCity: (val: string) => void;
  onChangeNeighborhood: (val: string) => void;
}

export default function LocationSection({
  city,
  neighborhood,
  onChangeCity,
  onChangeNeighborhood,
}: LocationSectionProps) {
  const { lang } = useUiPreferences();

  return (
    <section className="pt-6 border-t border-[#E5E7E6] dark:border-[#262F2B]">
      <h2 className="text-sm font-semibold text-[#111312] dark:text-[#F1F4F2]">
        {lang === "fr" ? "Lieu de retrait" : "Pickup location"}
      </h2>
      <p className="text-xs text-[#5A615E] dark:text-[#A1ABA6] mt-0.5 mb-4">
        {lang === "fr" ? "Seul le quartier est affiché." : "Only the neighborhood is shown."}
      </p>

      <LocationSelector
        city={city}
        neighborhood={neighborhood}
        onChangeCity={onChangeCity}
        onChangeNeighborhood={onChangeNeighborhood}
      />
    </section>
  );
}
