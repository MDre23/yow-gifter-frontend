import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
}

function getPageNumbers(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | "ellipsis")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) pages.push("ellipsis");
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < total - 1) pages.push("ellipsis");
  pages.push(total);
  return pages;
}

export default function Pagination({ currentPage, totalPages, basePath }: PaginationProps) {
  if (totalPages <= 1) return null;

  const href = (page: number) => (page <= 1 ? basePath : `${basePath}?page=${page}`);
  const hasPrev = currentPage > 1;
  const hasNext = currentPage < totalPages;
  const navBtn =
    "inline-flex items-center gap-1 h-9 px-3 rounded-[10px] text-sm font-medium transition-colors";

  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-1.5 flex-wrap">
      {hasPrev && (
        <Link
          href={href(currentPage - 1)}
          aria-label="Page précédente"
          className={`${navBtn} text-[#111312] dark:text-[#F1F4F2] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F]`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Précédent</span>
        </Link>
      )}

      {getPageNumbers(currentPage, totalPages).map((page, i) =>
        page === "ellipsis" ? (
          <span key={`e-${i}`} className="w-9 text-center text-[#5A615E] dark:text-[#A1ABA6] select-none">
            …
          </span>
        ) : (
          <Link
            key={page}
            href={href(page)}
            aria-current={page === currentPage ? "page" : undefined}
            className={`inline-flex items-center justify-center w-9 h-9 rounded-[10px] text-sm font-semibold transition-colors ${
              page === currentPage
                ? "bg-[#0A5C46] dark:bg-[#10B981] text-white dark:text-[#07241B]"
                : "text-[#111312] dark:text-[#F1F4F2] hover:bg-[#F2F3F2] dark:hover:bg-[#1B221F]"
            }`}
          >
            {page}
          </Link>
        )
      )}

      {hasNext && (
        <Link
          href={href(currentPage + 1)}
          className={`${navBtn} bg-[#0A5C46] dark:bg-[#10B981] text-white dark:text-[#07241B] hover:bg-[#084B39] dark:hover:bg-[#059669]`}
        >
          Suivant
          <ChevronRight className="w-4 h-4" />
        </Link>
      )}
    </nav>
  );
}
