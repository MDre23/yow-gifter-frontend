import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

interface DonationSuccessProps {
  onReset: () => void;
}

export default function DonationSuccess({ onReset }: DonationSuccessProps) {
  return (
    <div className="bg-white rounded-[28px] shadow-[0_6px_24px_rgba(15,23,42,0.05)] p-8 sm:p-10 text-center">
      <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-700 mx-auto flex items-center justify-center mb-4">
        <CheckCircle2 className="w-7 h-7" />
      </div>
      <h2 className="text-lg font-semibold text-slate-900">Votre don est en ligne</h2>
      <p className="text-sm text-slate-500 mt-1">Il est maintenant visible dans Explorer.</p>
      <div className="mt-6 flex flex-col sm:flex-row justify-center gap-2">
        <Link href="/explorer" className="inline-flex items-center justify-center h-12 px-7 rounded-full bg-[#004e3e] hover:bg-[#0d6854] text-white text-sm font-medium transition-colors">
          Voir dans Explorer
        </Link>
        <button type="button" onClick={onReset} className="h-11 px-6 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium transition-colors cursor-pointer">
          Publier un autre don
        </button>
      </div>
    </div>
  );
}
