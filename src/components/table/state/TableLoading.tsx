const TableLoading = () => {
  return (
    <tbody>
      <tr>
        <td className="px-6 py-16 text-center">
          <div className="flex flex-col items-center justify-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-[3px] border-gray-200 border-t-blue-600"></div>
            <span className="text-sm font-medium text-gray-600">
              Loading data…
            </span>
          </div>
        </td>
      </tr>
    </tbody>
  );
};
export default TableLoading;
