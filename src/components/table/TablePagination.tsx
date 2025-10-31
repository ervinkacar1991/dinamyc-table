import { type Table as TanStackTable } from "@tanstack/react-table";
import type { PaginationInfo } from "../../utils/types";

type TablePaginationProps<T> = {
  table: TanStackTable<T>;
  pagination: PaginationInfo;
  pageSizeOptions?: number[];
};

export const TablePagination = <T extends Record<string, unknown>>({
  table,
  pagination,
  pageSizeOptions = [5, 10, 20, 50],
}: TablePaginationProps<T>) => {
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
            htmlFor="page-size-select"
            className="text-sm font-medium text-gray-700 whitespace-nowrap"
          >
            Items per page:
          </label>
          <select
            id="page-size-select"
            value={pageSize}
            onChange={(e) => {
              table.setPageSize(Number(e.target.value));
              table.setPageIndex(0);
            }}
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
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-4 py-1.5 text-sm font-medium text-gray-700 shadow-sm transition-all hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:border-gray-300"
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
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-4 py-1.5 text-sm font-medium text-gray-700 shadow-sm transition-all hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:border-gray-300"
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
