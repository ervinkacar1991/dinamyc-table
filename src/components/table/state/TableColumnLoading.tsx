const TableColumnLoading = ({ title }: { title?: string }) => {
  return (
    <section className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
      {title && (
        <div className="border-b border-gray-200 bg-gray-50/50 px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        </div>
      )}
      <div className="px-6 py-16">
        <div className="flex flex-col items-center justify-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-[3px] border-gray-200 border-t-blue-600"></div>
          <span className="text-sm font-medium text-gray-600">
            Loading columns…
          </span>
        </div>
      </div>
    </section>
  );
};
export default TableColumnLoading;
