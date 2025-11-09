import { DataTable } from "../table/DataTable";
import { DEFAULT_PAGE_SIZE } from "../../shared/constants";

export const UsersTable = () => {
  return (
    <DataTable
      title="Users"
      columnsUrl="/api/users/columns"
      dataUrl="/api/users"
      initialSortBy="name"
      initialSortOrder="asc"
      initialPageSize={DEFAULT_PAGE_SIZE}
    />
  );
};
