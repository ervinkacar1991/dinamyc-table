import { DataTable } from "../table/DataTable";

export const TransactionsTable = () => {
  return (
    <DataTable
      title="Transactions"
      columnsUrl="/api/transactions/columns"
      dataUrl="/api/transactions"
      initialSortBy="date"
      initialSortOrder="desc"
      initialPageSize={10}
    />
  );
};
