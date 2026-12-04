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
  const tabs = [
    { id: "donations" as const, label: "Mes dons", count: donationsCount },
    { id: "requests" as const, label: "Mes demandes", count: requestsCount },
  ];

  return (
    <div role="tablist" className="inline-flex p-1 gap-1 rounded-full bg-white shadow-[0_6px_24px_rgba(15,23,42,0.05)] mb-5">
      {tabs.map((tab) => {
        const active = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelectTab(tab.id)}
            className={`h-10 px-5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
              active ? "bg-[#004e3e] text-white" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            {tab.label}
            <span className={`ml-1.5 text-xs ${active ? "text-white/70" : "text-slate-400"}`}>{tab.count}</span>
          </button>
        );
      })}
    </div>
  );
}
