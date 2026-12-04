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
  const navBtn = "inline-flex items-center gap-1 h-9 px-3 rounded-lg text-sm font-medium transition-colors";

  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-1.5 flex-wrap">
      {hasPrev && (
        <Link href={href(currentPage - 1)} aria-label="Page précédente" className={`${navBtn} text-slate-700 hover:bg-slate-100`}>
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Précédent</span>
        </Link>
      )}

      {getPageNumbers(currentPage, totalPages).map((page, i) =>
        page === "ellipsis" ? (
          <span key={`e-${i}`} className="w-9 text-center text-slate-400 select-none">…</span>
        ) : (
          <Link
            key={page}
            href={href(page)}
            aria-current={page === currentPage ? "page" : undefined}
            className={`inline-flex items-center justify-center w-9 h-9 rounded-lg text-sm font-semibold transition-colors ${
              page === currentPage
                ? "bg-[#004e3e] text-white"
                : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            {page}
          </Link>
        )
      )}

      {hasNext && (
        <Link href={href(currentPage + 1)} className={`${navBtn} bg-[#004e3e] text-white hover:bg-[#0d6854]`}>
          Suivant
          <ChevronRight className="w-4 h-4" />
        </Link>
      )}
    </nav>
  );
}
