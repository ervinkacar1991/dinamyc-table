import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  type ColumnDef,
  type SortingState,
  type PaginationState,
} from "@tanstack/react-table";
import { useState, useMemo, useEffect } from "react";
import { TableBody } from "./TableBody";
import { useTableColumns } from "../../hooks/use-table-columns";
import { useTableData } from "../../hooks/use-table-data";
import { createColumnDefs } from "../../utils/create-column-defs";
import type { SortOrder } from "../../utils/types";
import { TableHeader } from "./TableHeader";
import { TablePagination } from "./TablePagination";
import TableColumnError from "./state/TableColumnError";
import TableColumnLoading from "./state/TableColumnLoading";
import { DEFAULT_PAGE_SIZE } from "../../shared/constants";

type DataTableProps = {
  title?: string;
  columnsUrl: string;
  dataUrl: string;
  initialSortBy?: string | null;
  initialSortOrder?: SortOrder;
  initialPageSize?: number;
};

export const DataTable = <
  T extends Record<string, unknown> & { id?: string | number }
>({
  title,
  columnsUrl,
  dataUrl,
  initialSortBy = null,
  initialSortOrder = "asc",
  initialPageSize = DEFAULT_PAGE_SIZE,
}: DataTableProps) => {
  const [sorting, setSorting] = useState<SortingState>(() => {
    if (initialSortBy) {
      return [{ id: initialSortBy, desc: initialSortOrder === "desc" }];
    }
    return [];
  });

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: initialPageSize,
  });

  const columnsQuery = useTableColumns(columnsUrl);

  const columnDefs = useMemo<ColumnDef<T>[]>(() => {
    if (!columnsQuery.data) return [];
    return createColumnDefs<T>(columnsQuery.data);
  }, [columnsQuery.data]);

  const sortBy = sorting.length > 0 ? sorting[0].id ?? null : null;
  const sortOrder: SortOrder =
    sorting.length > 0 && sorting[0].desc ? "desc" : "asc";
  const page = pagination.pageIndex + 1;

  const dataQuery = useTableData<T>(
    dataUrl,
    page,
    pagination.pageSize,
    sortBy,
    sortOrder
  );

  useEffect(() => {
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  }, [sortBy]);

  const tableData = useMemo(() => dataQuery.data?.data ?? [], [dataQuery.data]);

  const table = useReactTable({
    data: tableData,
    columns: columnDefs,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    manualSorting: true,
    manualPagination: true,
    pageCount: dataQuery.data?.pagination?.totalPages ?? 0,
    state: {
      sorting,
      pagination,
    },
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
  });

  if (columnsQuery.isLoading) {
    return <TableColumnLoading title={title} />;
  }

  if (columnsQuery.isError) {
    return <TableColumnError title={title} />;
  }

  return (
    <section className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
      {title && (
        <div className="border-b border-gray-200 bg-gray-50/50 px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <TableHeader table={table} />
          <TableBody<T>
            table={table}
            isLoading={dataQuery.isLoading}
            error={dataQuery.isError}
          />
        </table>
      </div>

      {dataQuery.data?.pagination && (
        <div className="border-t border-gray-200 bg-gray-50/30">
          <TablePagination
            table={table}
            pagination={dataQuery.data.pagination}
          />
        </div>
      )}
    </section>
  );
};
