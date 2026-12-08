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
    <div className="flex-1 flex flex-col items-center justify-center text-center p-8 gap-2.5 bg-[#FAFAFA] dark:bg-[#0B0E0D]">
      {icon && (
        <div className="w-12 h-12 rounded-[12px] bg-[#FFFFFF] dark:bg-[#141917] border border-[#E5E7E6] dark:border-[#262F2B] flex items-center justify-center text-[#5A615E] dark:text-[#A1ABA6]">
          {icon}
        </div>
      )}
      <h2 className="font-heading text-base font-semibold text-[#111312] dark:text-[#F1F4F2]">
        {title}
      </h2>
      {description && (
        <p className="text-sm text-[#5A615E] dark:text-[#A1ABA6] max-w-sm">{description}</p>
      )}

      <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="h-10 px-5 bg-[#0A5C46] hover:bg-[#084B39] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07241B] text-sm font-semibold rounded-[12px] transition-colors cursor-pointer"
          >
            {actionLabel}
          </button>
        )}
        {secondaryLabel && secondaryHref && (
          <Link
            href={secondaryHref}
            className="inline-flex items-center h-10 px-5 border border-[#E5E7E6] dark:border-[#262F2B] text-[#111312] dark:text-[#F1F4F2] hover:bg-[#FFFFFF] dark:hover:bg-[#141917] text-sm font-medium rounded-[12px] transition-colors"
          >
            {secondaryLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
