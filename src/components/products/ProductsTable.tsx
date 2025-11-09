import { DataTable } from "../table/DataTable";
import { DEFAULT_PAGE_SIZE } from "../../shared/constants";

export const ProductsTable = () => {
  return (
    <DataTable
      title="Products"
      columnsUrl="/api/products/columns"
      dataUrl="/api/products"
      initialSortBy="name"
      initialSortOrder="asc"
      initialPageSize={DEFAULT_PAGE_SIZE}
    />
  );
};
