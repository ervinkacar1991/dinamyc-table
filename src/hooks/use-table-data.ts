import { useQuery } from "@tanstack/react-query";
import { fetchTableData } from "../utils/api/endpoints";
import { queryKeys } from "../utils/query-keys";
import type { DataResponse } from "../utils/api/endpoints";

export const useTableData = <T extends { id?: string | number }>(
  dataUrl: string,
  page: number,
  limit: number,
  sortBy: string | null,
  sortOrder: "asc" | "desc"
) => {
  return useQuery<DataResponse<T>>({
    queryKey: queryKeys.tableData(dataUrl, page, limit, sortBy, sortOrder),
    queryFn: () =>
      fetchTableData<T>(dataUrl, {
        page,
        limit,
        sortBy,
        sortOrder,
      }),
    placeholderData: (previousData) => previousData,
  });
};
