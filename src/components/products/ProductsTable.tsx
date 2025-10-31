import { DataTable } from "../table/DataTable";

export const ProductsTable = () => {
  return (
    <DataTable
      title="Products"
      columnsUrl="/api/products/columns"
      dataUrl="/api/products"
      initialSortBy="name"
      initialSortOrder="asc"
      initialPageSize={10}
    />
  );
};
