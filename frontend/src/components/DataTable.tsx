import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

export interface Column<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  rows: T[];
  columns: Column<T>[];
  onRowClick?: (row: T) => void;
}

const DataTable = <T,>({ rows, columns, onRowClick }: DataTableProps<T>) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card dark:border-ink-700 dark:bg-ink-800">
      <table className="w-full text-left text-sm">
        <thead className="bg-ink-50/80 text-ink-500 dark:bg-ink-900/40 dark:text-ink-300">
          <tr>
            {columns.map((column) => (
              <th key={column.key} className="px-4 py-3 font-medium">
                {column.header}
              </th>
            ))}
            {onRowClick && <th className="px-4 py-3" />}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr
              key={index}
              className="border-t border-ink-100 text-ink-700 hover:bg-ink-50/60 dark:border-ink-700 dark:text-ink-200 dark:hover:bg-ink-700/40"
            >
              {columns.map((column) => (
                <td key={column.key} className="px-4 py-3">
                  {column.render(row)}
                </td>
              ))}
              {onRowClick && (
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => onRowClick(row)}
                    className="inline-flex items-center gap-2 text-ink-500 hover:text-ink-900 dark:text-ink-200"
                    aria-label="View details"
                  >
                    <span>View</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
