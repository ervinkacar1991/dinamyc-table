import { useQuery } from "@tanstack/react-query";
import { fetchColumns } from "../utils/api/endpoints";
import { queryKeys } from "../utils/query-keys";
import type { Column } from "../utils/types";

export const useTableColumns = (columnsUrl: string) => {
  return useQuery<Column[]>({
    queryKey: queryKeys.columns(columnsUrl),
    queryFn: () => fetchColumns(columnsUrl) as Promise<Column[]>,
  });
};
