"use client";

import { useUiPreferences } from "@/providers";

interface ProfileTabsProps {
  activeTab: "donations" | "requests";
  donationsCount: number;
  requestsCount: number;
  onSelectTab: (tab: "donations" | "requests") => void;
}

export default function ProfileTabs({
  activeTab,
  donationsCount,
  requestsCount,
  onSelectTab,
}: ProfileTabsProps) {
  const { lang } = useUiPreferences();

  const tabs = [
    {
      id: "donations" as const,
      label: lang === "fr" ? "Mes dons" : "My items",
      count: donationsCount,
    },
    {
      id: "requests" as const,
      label: lang === "fr" ? "Mes demandes" : "My requests",
      count: requestsCount,
    },
  ];

  return (
    <div
      role="tablist"
      className="flex items-center gap-6 border-b border-[#E5E7E6] dark:border-[#262F2B] mb-2"
    >
      {tabs.map((tab) => {
        const active = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelectTab(tab.id)}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
              active
                ? "border-[#0A5C46] dark:border-[#10B981] text-[#111312] dark:text-[#F1F4F2]"
                : "border-transparent text-[#5A615E] dark:text-[#A1ABA6] hover:text-[#111312] dark:hover:text-[#F1F4F2]"
            }`}
          >
            {tab.label}
            <span className="ml-1.5 text-xs text-[#5A615E] dark:text-[#A1ABA6]">
              {tab.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
