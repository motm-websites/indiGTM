import type { ReactNode } from "react";
import { Building2, Check, Handshake, Lightbulb, Shuffle, Truck, UserCheck } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import type { ComparisonRow } from "@/components/services/ComparisonTable";

// Icons follow row order in content; extra rows fall back to a check.
const ICONS = [Building2, Truck, UserCheck, Handshake, Shuffle];

// shortcut: meter levels keyed by the table's wording, unknown values show text only; move levels into content if wording changes often.
const LEVEL: Record<string, number> = {
  Slower: 1, Lower: 1, "Lower / shared": 1,
  Medium: 2, Shared: 2, Mixed: 2,
  Fast: 3, Faster: 3, High: 3, Higher: 3,
};

function Meter({ label, value }: { label: string; value: string }) {
  const level = LEVEL[value];
  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      <span className="text-[var(--color-body)]">{label}</span>
      <span className="flex items-center gap-2.5">
        <span className="font-medium text-[var(--color-heading)]">{value}</span>
        {level && (
          <span className="flex gap-1" aria-hidden>
            {[1, 2, 3].map((n) => (
              <span key={n} className={`h-1.5 w-4 rounded-full ${n <= level ? "gradient-rule" : "bg-black/10"}`} />
            ))}
          </span>
        )}
      </span>
    </div>
  );
}

export function EntryModels({
  heading,
  intro,
  columns,
  rows,
  footnote,
  background = "bg",
}: {
  heading: string;
  intro?: string;
  columns: string[];
  rows: ComparisonRow[];
  footnote?: ReactNode;
  background?: "bg" | "alt";
}) {
  const metricLabels = columns.slice(1, -1);
  const fitLabel = columns[columns.length - 1];

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">Entry models</p>
          <MaskedHeading text={heading} as="h2" className="mb-4 text-2xl font-bold sm:text-3xl" />
          {intro && <p className="leading-relaxed text-[var(--color-body)]">{intro}</p>}
        </div>

        <StaggerReveal className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((row, i) => {
            const Icon = ICONS[i] ?? Check;
            const fit = row.values[row.values.length - 1];
            return (
              <StaggerItem key={row.label} index={i}>
                <div className="group flex h-full flex-col rounded-2xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]">
                  <div className="mb-6 flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-bg)] text-[var(--color-accent-solid)] transition-colors duration-300 group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-semibold">{row.label}</h3>
                  </div>

                  <div className="mb-6 flex flex-col gap-3 border-y border-black/5 py-5">
                    {metricLabels.map((label, j) => (
                      <Meter key={label} label={label} value={row.values[j]} />
                    ))}
                  </div>

                  <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-solid)]">
                    {fitLabel}
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--color-heading)]">{fit}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerReveal>

        {footnote && (
          <div className="mx-auto mt-10 flex max-w-4xl gap-4 rounded-2xl border border-[var(--color-accent-solid)]/15 bg-[var(--color-card)] p-6 sm:p-7">
            <span className="gradient-rule flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white">
              <Lightbulb className="h-5 w-5" />
            </span>
            <p className="text-sm leading-relaxed text-[var(--color-body)] [&_a]:font-medium [&_a]:text-[var(--color-accent-solid)]">
              {footnote}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
