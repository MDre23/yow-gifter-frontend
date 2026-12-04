import { Gift, HandHeart } from "lucide-react";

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
  return (
    <div className="flex items-center gap-2 border-b border-slate-200 mb-6 pb-2">
      <button
        type="button"
        onClick={() => onSelectTab("donations")}
        className={`px-5 py-2.5 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center gap-2 ${
          activeTab === "donations"
            ? "bg-emerald-700 text-white shadow-xs"
            : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
        }`}
      >
        <Gift className={`w-4 h-4 ${activeTab === "donations" ? "text-white" : "text-slate-400"}`} />
        <span>Mes dons publiés ({donationsCount})</span>
      </button>

      <button
        type="button"
        onClick={() => onSelectTab("requests")}
        className={`px-5 py-2.5 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center gap-2 ${
          activeTab === "requests"
            ? "bg-emerald-700 text-white shadow-xs"
            : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
        }`}
      >
        <HandHeart className={`w-4 h-4 ${activeTab === "requests" ? "text-white" : "text-slate-400"}`} />
        <span>Mes demandes ({requestsCount})</span>
      </button>
    </div>
  );
}