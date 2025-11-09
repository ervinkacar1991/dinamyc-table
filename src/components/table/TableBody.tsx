import React from "react";
import { flexRender, type Table as TanStackTable } from "@tanstack/react-table";
import { TableError } from "./state/TableError";
import { TableEmpty } from "./state/TableEmpty";
import TableLoading from "./state/TableLoading";

type TableBodyProps<T extends Record<string, unknown>> = {
  table: TanStackTable<T>;
  isLoading: boolean;
  error: boolean;
};

export const TableBody = <
  T extends Record<string, unknown> & { id?: string | number }
>({
  table,
  isLoading,
  error,
}: TableBodyProps<T>): React.ReactElement => {
  if (isLoading) {
    return <TableLoading />;
  }

  if (error) {
    return <TableError colSpan={table.getAllColumns().length} />;
  }

  const rows = table.getRowModel().rows;

  if (rows.length === 0) {
    return <TableEmpty colSpan={table.getAllColumns().length} />;
  }

  return (
    <tbody className="bg-white divide-y divide-gray-100" role="rowgroup">
      {rows.map((row) => {
        return (
          <tr
            key={row.id}
            role="row"
            className="hover:bg-gray-50/50 transition-colors duration-150 border-b border-gray-100 last:border-0"
          >
            {row.getVisibleCells().map((cell) => {
              const align =
                (
                  cell.column.columnDef.meta as {
                    align?: "left" | "right" | "center";
                  }
                )?.align ?? "left";
              return (
                <td
                  key={cell.id}
                  role="gridcell"
                  className={`px-6 py-4 text-sm whitespace-nowrap ${
                    align === "right"
                      ? "text-right"
                      : align === "center"
                      ? "text-center"
                      : "text-left"
                  }`}
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              );
            })}
          </tr>
        );
      })}
    </tbody>
  );
};
