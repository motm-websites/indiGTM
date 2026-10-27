import type { ReactNode } from "react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";

export type ComparisonRow = {
  label: string;
  values: string[];
};

type ComparisonTableProps = {
  heading: string;
  intro?: string;
  columns: string[];
  rows: ComparisonRow[];
  footnote?: ReactNode;
  background?: "bg" | "alt";
};

export function ComparisonTable({
  heading,
  intro,
  columns,
  rows,
  footnote,
  background = "bg",
}: ComparisonTableProps) {
  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <MaskedHeading text={heading} as="h2" className="mb-4 text-2xl font-bold sm:text-3xl" />
          {intro && <p className="text-[var(--color-body)]">{intro}</p>}
        </div>

        <div className="premium-card overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-black/10">
                {columns.map((col) => (
                  <th
                    key={col}
                    className="whitespace-nowrap px-5 py-4 font-medium text-[var(--color-heading)]"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={row.label} className={i !== rows.length - 1 ? "border-b border-black/5" : ""}>
                  <td className="px-5 py-4 font-medium text-[var(--color-heading)]">{row.label}</td>
                  {row.values.map((value, j) => (
                    <td key={j} className="px-5 py-4 text-[var(--color-body)]">
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {footnote && (
          <p className="mx-auto mt-8 max-w-3xl text-sm leading-relaxed text-[var(--color-body)]">{footnote}</p>
        )}
      </div>
    </section>
  );
}
