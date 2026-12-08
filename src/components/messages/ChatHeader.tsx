import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import Avatar from "@/components/ui/Avatar";

interface ChatHeaderProps {
  name: string;
  avatarUrl?: string | null;
  subtitle?: string;
  onBack?: () => void;
  children?: ReactNode;
}

export default function ChatHeader({ name, avatarUrl, subtitle, onBack, children }: ChatHeaderProps) {
  return (
    <div className="px-3 sm:px-4 py-3 border-b border-[#E5E7E6] dark:border-[#262F2B] bg-[#FAFAFA] dark:bg-[#0B0E0D] flex items-center justify-between gap-2 shrink-0">
      <div className="flex items-center gap-2.5 min-w-0">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Retour aux conversations"
            className="lg:hidden w-9 h-9 shrink-0 rounded-[10px] text-[#111312] dark:text-[#F1F4F2] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}

        <Avatar name={name} src={avatarUrl} />

        <div className="min-w-0">
          <h3 className="font-heading text-sm font-semibold text-[#111312] dark:text-[#F1F4F2] truncate">
            {name}
          </h3>
          {subtitle && (
            <span className="block text-xs text-[#5A615E] dark:text-[#A1ABA6]">{subtitle}</span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">{children}</div>
    </div>
  );
}
