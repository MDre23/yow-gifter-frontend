import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

interface DonationSuccessProps {
  onReset: () => void;
}

export default function DonationSuccess({ onReset }: DonationSuccessProps) {
  return (
    <div className="bg-[#FFFFFF] dark:bg-[#141917] rounded-[20px] border border-[#E5E7E6] dark:border-[#262F2B] p-8 sm:p-10 text-center">
      <div className="w-12 h-12 rounded-[12px] bg-[#EFF5F1] dark:bg-[#0F1915] text-[#0A5C46] dark:text-[#10B981] mx-auto flex items-center justify-center mb-4">
        <CheckCircle2 className="w-6 h-6" />
      </div>
      <h2 className="font-heading text-lg font-semibold text-[#111312] dark:text-[#F1F4F2]">
        Votre don est en ligne
      </h2>
      <p className="text-sm text-[#5A615E] dark:text-[#A1ABA6] mt-1">
        Il est maintenant visible dans Explorer.
      </p>
      <div className="mt-6 flex flex-col sm:flex-row justify-center gap-2.5">
        <Link
          href="/explorer"
          className="inline-flex items-center justify-center h-11 px-6 rounded-[12px] bg-[#0A5C46] hover:bg-[#084B39] dark:bg-[#10B981] text-white dark:text-[#07241B] text-sm font-semibold transition-colors"
        >
          Voir dans Explorer
        </Link>
        <button
          type="button"
          onClick={onReset}
          className="h-11 px-5 rounded-[12px] bg-[#F2F3F2] dark:bg-[#1B221F] hover:bg-[#E5E7E6] dark:hover:bg-[#262F2B] text-[#111312] dark:text-[#F1F4F2] text-sm font-medium transition-colors cursor-pointer"
        >
          Publier un autre don
        </button>
      </div>
    </div>
  );
}
