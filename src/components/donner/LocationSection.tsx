"use client";

import LocationSelector from "@/components/ui/LocationSelector";

interface LocationSectionProps {
  city: string;
  neighborhood: string;
  onChangeCity: (val: string) => void; // NOUVEAU
  onChangeNeighborhood: (val: string) => void;
}

export default function LocationSection({ city, neighborhood, onChangeCity, onChangeNeighborhood }: LocationSectionProps) {
  return (
    <section className="bg-white rounded-[28px] shadow-[0_6px_24px_rgba(15,23,42,0.05)] p-5 sm:p-6">
      <h2 className="text-base font-semibold text-slate-900">Lieu de retrait</h2>
      <p className="text-xs text-slate-500 mt-0.5 mb-4">Seul le quartier est affiché publiquement sur l&apos;annonce.</p>

      <LocationSelector
        city={city}
        neighborhood={neighborhood}
        onChangeCity={onChangeCity}
        onChangeNeighborhood={onChangeNeighborhood}
      />
    </section>
  );
}