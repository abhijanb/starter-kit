import { useState, useMemo } from "react";

interface UsePaginationOptions {
  totalItems: number;
  initialPageSize?: number;
  initialPage?: number;
}

export function usePagination({
  totalItems,
  initialPageSize = 10,
  initialPage = 1,
}: UsePaginationOptions) {
  const [page, setPage] = useState(initialPage);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(totalItems / pageSize)),
    [totalItems, pageSize]
  );

  const safePage = Math.min(page, totalPages);

  const startIndex = (safePage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalItems);

  return {
    page: safePage,
    pageSize,
    totalPages,
    totalItems,
    startIndex,
    endIndex,
    setPage,
    setPageSize,
    nextPage: () => setPage((p) => Math.min(p + 1, totalPages)),
    prevPage: () => setPage((p) => Math.max(p - 1, 1)),
    firstPage: () => setPage(1),
    lastPage: () => setPage(totalPages),
    hasNext: safePage < totalPages,
    hasPrev: safePage > 1,
  };
}

/**
 * Usage:
 *
 * const pagination = usePagination({ totalItems: 100 });
 * // pagination.page, pagination.totalPages, pagination.hasNext, etc.
 *
 * const items = data.slice(pagination.startIndex, pagination.endIndex);
 *
 * <Pagination
 *   page={pagination.page}
 *   totalPages={pagination.totalPages}
 *   hasNext={pagination.hasNext}
 *   hasPrev={pagination.hasPrev}
 *   onPageChange={pagination.setPage}
 * />
 */
