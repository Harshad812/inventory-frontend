export interface Column<T> {
  key: keyof T | "actions";
  label: string;
  render?: (value: T[keyof T] | undefined, row: T) => React.ReactNode;
}

export interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
}

export const DataTable = <T,>({ columns, data }: DataTableProps<T>) => {
  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm">
      <table className="w-full table-fixed">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            {columns.map((column, index) => (
              <th
                key={index}
                className="w-1/4 py-3 px-4 text-left text-slate-700 font-semibold text-sm"
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-slate-100">
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="py-12 px-4 text-center text-slate-500"
              >
                <div className="flex flex-col items-center gap-3">
                  <svg
                    className="w-12 h-12 text-slate-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                    />
                  </svg>
                  <div>
                    <p className="text-sm font-medium text-slate-600">
                      No data found
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      There are no items to display
                    </p>
                  </div>
                </div>
              </td>
            </tr>
          ) : (
            data.map((row, index) => (
              <tr
                key={index}
                className="hover:bg-slate-50 transition-colors duration-150"
              >
                {columns.map((column, i) => {
                  const value =
                    column.key === "actions"
                      ? undefined
                      : row[column.key as keyof T];

                  return (
                    <td key={i} className="py-3 px-4 text-slate-600 text-sm">
                      {column.render
                        ? column.render(value, row)
                        : String(value)}
                    </td>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
