type TableErrorProps = {
  colSpan: number;
};

export const TableError = ({ colSpan }: TableErrorProps) => {
  return (
    <tbody role="rowgroup">
      <tr>
        <td colSpan={colSpan} className="px-6 py-16 text-center">
          <div
            role="alert"
            aria-live="assertive"
            className="flex flex-col items-center justify-center gap-2"
          >
            <svg
              className="w-10 h-10 text-red-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-sm font-medium text-red-600">
              Failed to load data
            </p>
            <p className="text-xs text-gray-500">Please try again later</p>
          </div>
        </td>
      </tr>
    </tbody>
  );
};
