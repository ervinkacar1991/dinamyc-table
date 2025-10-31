export const queryKeys = {
  columns: (url: string) => ["columns", url] as const,
  tableData: (
    url: string,
    page: number,
    limit: number,
    sortBy: string | null,
    sortOrder: "asc" | "desc"
  ) => ["table", url, page, limit, sortBy, sortOrder] as const,
} as const;
