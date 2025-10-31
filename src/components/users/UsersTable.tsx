import { DataTable } from "../table/DataTable";

export const UsersTable = () => {
  return (
    <DataTable
      title="Users"
      columnsUrl="/api/users/columns"
      dataUrl="/api/users"
      initialSortBy="name"
      initialSortOrder="asc"
      initialPageSize={10}
    />
  );
};
