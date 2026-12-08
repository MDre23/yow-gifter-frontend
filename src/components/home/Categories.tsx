"use client";

import Link from "next/link";
import { Book, Shirt, Sofa, Laptop, Utensils } from "lucide-react";
import { useUiPreferences } from "@/providers";

export default function Categories() {
  const { lang } = useUiPreferences();

  const categories = [
    {
      id: "livres",
      name: lang === "fr" ? "Livres" : "Books",
      count: lang === "fr" ? "142 objets" : "142 items",
      icon: Book,
      href: "/explorer?category=Livres",
    },
    {
      id: "vetements",
      name: lang === "fr" ? "Vêtements" : "Clothing",
      count: lang === "fr" ? "285 objets" : "285 items",
      icon: Shirt,
      href: "/explorer?category=V%C3%AAtements",
    },
    {
      id: "mobilier",
      name: lang === "fr" ? "Mobilier" : "Furniture",
      count: lang === "fr" ? "78 objets" : "78 items",
      icon: Sofa,
      href: "/explorer?category=Mobilier",
    },
    {
      id: "informatique",
      name: lang === "fr" ? "Informatique" : "Tech",
      count: lang === "fr" ? "119 objets" : "119 items",
      icon: Laptop,
      href: "/explorer?category=Informatique",
    },
    {
      id: "maison",
      name: lang === "fr" ? "Maison" : "Home",
      count: lang === "fr" ? "94 objets" : "94 items",
      icon: Utensils,
      href: "/explorer?category=Maison",
    },
  ];

  return (
    <section className="py-16 bg-[#FAFAFA] dark:bg-[#0B0E0D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#111312] dark:text-[#F1F4F2]">
            {lang === "fr" ? "Nos domaines de partage" : "What neighbors share"}
          </h2>
          <p className="text-sm text-[#5A615E] dark:text-[#A1ABA6] mt-2">
            {lang === "fr"
              ? "Des objets utiles du quotidien échangés gratuitement entre habitants d'un même quartier."
              : "Useful everyday items shared for free between neighbors in the same community."}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.id}
                href={cat.href}
                id={cat.id}
                className="group rounded-[16px] bg-[#FFFFFF] dark:bg-[#141917] border border-[#E5E7E6] dark:border-[#262F2B] hover:border-[#0A5C46] dark:hover:border-[#10B981] p-4 flex items-center gap-3.5 transition-colors"
              >
                <div className="w-10 h-10 rounded-[10px] bg-[#EFF5F1] dark:bg-[#0F1915] text-[#0A5C46] dark:text-[#10B981] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" strokeWidth={1.9} />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#111312] dark:text-[#F1F4F2] truncate group-hover:text-[#0A5C46] dark:group-hover:text-[#10B981] transition-colors">
                    {cat.name}
                  </div>
                  <div className="text-xs text-[#5A615E] dark:text-[#A1ABA6] truncate">
                    {cat.count}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
