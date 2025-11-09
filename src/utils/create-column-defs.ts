import { type ColumnDef } from "@tanstack/react-table";
import { TableCell } from "../components/table/TableCell";
import type { Column } from "../shared/types";
import React from "react";

export const createColumnDefs = <T extends Record<string, unknown>>(
  columns: Column[]
): ColumnDef<T>[] => {
  return columns.map((col) => {
    const cellRenderer = (info: { getValue: () => unknown }) => {
      const value = info.getValue();
      return React.createElement(TableCell, { value, columnType: col.type });
    };

    return {
      id: col.key,
      accessorKey: col.key,
      header: col.label,
      enableSorting: true,
      cell: cellRenderer,
      meta: {
        align: col.align ?? "left",
      },
    };
  });
};
