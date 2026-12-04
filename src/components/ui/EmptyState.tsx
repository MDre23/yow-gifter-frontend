import Link from "next/link";
import type { ReactNode } from "react";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  secondaryLabel,
  secondaryHref,
}: EmptyStateProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center p-8 gap-2 bg-[#f4f6f5]">
      {icon && (
        <div className="w-14 h-14 rounded-full bg-white border border-slate-200/70 flex items-center justify-center">{icon}</div>
      )}
      <h2 className="text-base font-semibold text-slate-900">{title}</h2>
      {description && (
        <p className="text-sm text-slate-500 max-w-sm">{description}</p>
      )}

      <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="h-10 px-5 bg-[#004e3e] hover:bg-[#0d6854] text-white text-sm font-medium rounded-full transition-colors cursor-pointer"
          >
            {actionLabel}
          </button>
        )}
        {secondaryLabel && secondaryHref && (
          <Link
            href={secondaryHref}
            className="inline-flex items-center h-10 px-5 border border-slate-200 text-slate-700 hover:bg-white text-sm font-medium rounded-full transition-colors"
          >
            {secondaryLabel}
          </Link>
        )}
      </div>
    </div>
  );
}