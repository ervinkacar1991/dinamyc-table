import { TransactionsTable } from "./components/transactions/TransactionsTable";
import { UsersTable } from "./components/users/UsersTable";
import { ProductsTable } from "./components/products/ProductsTable";

const App = () => {
  return (
    <div className="min-h-screen  from-gray-50 via-white to-gray-50">
      <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        <header className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">
            Tables
          </h1>
        </header>

        <div className="space-y-10">
          <UsersTable />
          <TransactionsTable />
          <ProductsTable />
        </div>
      </div>
    </div>
  );
};

export default App;
