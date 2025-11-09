import { flexRender, type Table as TanStackTable } from "@tanstack/react-table";

type TableHeaderProps<T> = {
  table: TanStackTable<T>;
};

export const TableHeader = <T extends Record<string, unknown>>({
  table,
}: TableHeaderProps<T>) => {
  return (
    <thead className="bg-gray-50/50 border-b border-gray-200">
      {table.getHeaderGroups().map((headerGroup) => (
        <tr key={headerGroup.id}>
          {headerGroup.headers.map((header) => {
            const canSort = header.column.getCanSort();
            const sortDirection = header.column.getIsSorted();
            const align =
              (
                header.column.columnDef.meta as {
                  align?: "left" | "right" | "center";
                }
              )?.align ?? "left";

            return (
              <th
                key={header.id}
                role="columnheader"
                aria-sort={
                  sortDirection === "asc"
                    ? "ascending"
                    : sortDirection === "desc"
                    ? "descending"
                    : "none"
                }
                className={`px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-700 whitespace-nowrap ${
                  align === "right"
                    ? "text-right"
                    : align === "center"
                    ? "text-center"
                    : "text-left"
                }`}
              >
                {canSort ? (
                  <button
                    type="button"
                    onClick={() =>
                      header.column.toggleSorting(
                        header.column.getIsSorted() === "asc"
                      )
                    }
                    aria-label={`Sort by ${flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )} ${
                      sortDirection === "asc" ? "descending" : "ascending"
                    }`}
                    aria-pressed={!!sortDirection}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        header.column.toggleSorting(
                          header.column.getIsSorted() === "asc"
                        );
                      }
                    }}
                    className="group inline-flex items-center gap-2 transition-colors hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 rounded-md px-1 -mx-1"
                  >
                    <span className="select-none">
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                    </span>
                    <span className="flex items-center text-gray-400 group-hover:text-gray-600 transition-colors">
                      {sortDirection ? (
                        <svg
                          className={`w-4 h-4 ${
                            sortDirection === "asc" ? "" : "rotate-180"
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-label={`Sorted ${
                            sortDirection === "asc" ? "ascending" : "descending"
                          }`}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 15l7-7 7 7"
                          />
                        </svg>
                      ) : (
                        <svg
                          className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                          />
                        </svg>
                      )}
                    </span>
                  </button>
                ) : (
                  <span className="select-none">
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </span>
                )}
              </th>
            );
          })}
        </tr>
      ))}
    </thead>
  );
};
