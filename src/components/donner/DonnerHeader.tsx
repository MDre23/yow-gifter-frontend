import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function DonnerHeader() {
  return (
    <div className="flex items-center gap-3 mb-5">
      <Link
        href="/explorer"
        aria-label="Retour"
        className="w-11 h-11 shrink-0 rounded-full bg-white shadow-[0_4px_16px_rgba(15,23,42,0.08)] flex items-center justify-center text-slate-800 hover:bg-[#e6f0ee] transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
      </Link>
      <h1 className="text-2xl font-bold tracking-tight text-slate-900">Donner un objet</h1>
    </div>
  );
}
