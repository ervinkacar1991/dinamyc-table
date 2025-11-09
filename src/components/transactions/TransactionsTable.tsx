import { DataTable } from "../table/DataTable";
import { DEFAULT_PAGE_SIZE } from "../../shared/constants";

export const TransactionsTable = () => {
  return (
    <DataTable
      title="Transactions"
      columnsUrl="/api/transactions/columns"
      dataUrl="/api/transactions"
      initialSortBy="date"
      initialSortOrder="desc"
      initialPageSize={DEFAULT_PAGE_SIZE}
    />
  );
};
