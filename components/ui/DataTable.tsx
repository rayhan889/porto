import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type DataTableColumn<T> = {
  header: string;
  cell: (row: T) => ReactNode;
  muted?: boolean;
  className?: string;
};

type DataTableProps<T> = {
  columns: DataTableColumn<T>[];
  rows: T[];
  getKey: (row: T, index: number) => string;
};

export function DataTable<T>({ columns, rows, getKey }: DataTableProps<T>) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-accent">
            {columns.map((column) => (
              <th
                key={column.header}
                scope="col"
                className={cn(
                  "pb-2 pr-6 last:pr-0 font-mono text-xs font-normal text-muted-foreground whitespace-nowrap",
                  column.className,
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr
              key={getKey(row, index)}
              className="border-b border-accent/40 last:border-b-0"
            >
              {columns.map((column) => (
                <td
                  key={column.header}
                  className={cn(
                    "py-3 pr-6 last:pr-0 align-top",
                    column.muted
                      ? "font-mono text-muted-foreground whitespace-nowrap"
                      : "text-foreground",
                    column.className,
                  )}
                >
                  {column.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
