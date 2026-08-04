import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/shared/utils/cn";

interface PaginationProps {
  page: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({
  page,
  totalPages,
  hasNext,
  hasPrev,
  onPageChange,
  className,
}: PaginationProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <button
        disabled={!hasPrev}
        onClick={() => onPageChange(page - 1)}
        className="p-1 rounded hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      <span className="text-sm">
        {page} / {totalPages}
      </span>

      <button
        disabled={!hasNext}
        onClick={() => onPageChange(page + 1)}
        className="p-1 rounded hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
