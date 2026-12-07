import type { ReactNode } from "react";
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
    <div className="px-2 sm:px-4 py-2.5 border-b border-slate-100 bg-white flex items-center justify-between gap-2 shrink-0">
      <div className="flex items-center gap-2.5 min-w-0">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Retour aux conversations"
            className="lg:hidden w-10 h-10 shrink-0 rounded-full text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </button>
        )}
        {/* On passe l'avatarUrl ici */}
        <Avatar name={name} src={avatarUrl} />
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-slate-900 truncate">{name}</h3>
          {subtitle && (
            <span className="block text-xs text-slate-500">
              {subtitle}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">{children}</div>
    </div>
  );
}