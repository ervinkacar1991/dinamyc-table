import { type ColumnDef } from "@tanstack/react-table";
import TableCell from "../components/table/TableCell";
import type { Column } from "./types";

export const createColumnDefs = <T extends Record<string, unknown>>(
  columns: Column[]
): ColumnDef<T>[] => {
  return columns.map((col) => ({
    id: col.key,
    accessorKey: col.key,
    header: col.label,
    enableSorting: true,
    cell: ({ getValue }) => {
      const value = getValue();
      return TableCell({ value, columnType: col.type });
    },
    meta: {
      align: col.align ?? "left",
    },
  }));
};
