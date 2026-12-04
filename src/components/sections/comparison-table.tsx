import type { ComparisonTable as Table } from "@/content/guides";

const label =
  "font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground";

/** A side-by-side table; on phones each row becomes its own block. */
const ComparisonTable = ({ table }: { table: Table }) => (
  <>
    <div className="hidden overflow-hidden rounded-2xl border md:block">
      <table className="w-full text-left">
        <thead className="border-b bg-secondary/50">
          <tr>
            <th scope="col" className={`px-6 py-4 ${label}`}>
              {table.label}
            </th>
            {table.columns.map((column) => (
              <th key={column} scope="col" className="px-6 py-4 font-heading text-lg font-normal">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.label} className="border-b last:border-b-0">
              <th scope="row" className="px-6 py-5 align-top text-sm font-medium">
                {row.label}
              </th>
              {row.values.map((value, index) => (
                <td key={index} className="px-6 py-5 align-top text-sm text-muted-foreground">
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div className="flex flex-col gap-3 md:hidden">
      {table.rows.map((row) => (
        <div key={row.label} className="rounded-2xl border p-5">
          <p className={label}>{row.label}</p>
          <dl className="mt-3 flex flex-col gap-3">
            {row.values.map((value, index) => (
              <div key={index}>
                <dt className="font-heading text-base">{table.columns[index]}</dt>
                <dd className="text-sm text-muted-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  </>
);

export default ComparisonTable;
