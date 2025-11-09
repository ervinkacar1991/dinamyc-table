import { useId } from "react";
import { type Table as TanStackTable } from "@tanstack/react-table";
import type { PaginationInfo } from "../../shared/types";
import { PAGE_SIZE_OPTIONS } from "../../shared/constants";
import { cn } from "../../shared/utils/cn";
import { buttonStyles } from "../../shared/styles/button";

type TablePaginationProps<T> = {
  table: TanStackTable<T>;
  pagination: PaginationInfo;
  pageSizeOptions?: readonly number[] | number[];
};

export const TablePagination = <T extends Record<string, unknown>>({
  table,
  pagination,
  pageSizeOptions = PAGE_SIZE_OPTIONS,
}: TablePaginationProps<T>) => {
  const pageSizeSelectId = useId();
  const paginationState = table.getState().pagination;
  const pageSize = paginationState.pageSize;
  const pageIndex = paginationState.pageIndex;
  const pageCount = table.getPageCount();
  const { totalItems } = pagination;

  return (
    <div className="flex flex-col items-center justify-between gap-4 px-6 py-4 sm:flex-row">
      <div className="text-sm text-gray-600">
        Showing page{" "}
        <span className="font-semibold text-gray-900">{pageIndex + 1}</span> of{" "}
        <span className="font-semibold text-gray-900">{pageCount}</span> •{" "}
        <span className="font-semibold text-gray-900">
          {totalItems.toLocaleString()}
        </span>{" "}
        total items
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <label
            htmlFor={pageSizeSelectId}
            className="text-sm font-medium text-gray-700 whitespace-nowrap"
          >
            Items per page:
          </label>
          <select
            id={pageSizeSelectId}
            value={pageSize}
            onChange={(e) => {
              table.setPageSize(Number(e.target.value));
              table.setPageIndex(0);
            }}
            aria-label="Items per page"
            className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:border-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
          >
            {pageSizeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            aria-label="Go to previous page"
            aria-disabled={!table.getCanPreviousPage()}
            className={cn(buttonStyles.full)}
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Previous
          </button>
          <button
            type="button"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            aria-label="Go to next page"
            aria-disabled={!table.getCanNextPage()}
            className={cn(buttonStyles.full)}
          >
            Next
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};
