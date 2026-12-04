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
    <div role="tablist" className="inline-flex p-1 rounded-full bg-slate-100 mb-5">
      {tabs.map((tab) => {
        const active = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelectTab(tab.id)}
            className={`h-9 px-4 rounded-full text-sm font-medium transition-colors cursor-pointer ${
              active ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            {tab.label}
            <span className={`ml-1.5 text-xs ${active ? "text-slate-500" : "text-slate-400"}`}>{tab.count}</span>
          </button>
        );
      })}
    </div>
  );
}
