import { Building2, Check, ClipboardCheck, Handshake, MapPinned, Package, Users, Warehouse, Wrench } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import type { ComparisonRow } from "@/components/services/ComparisonTable";

// Matched by row label so reordering content keeps the right icon.
const ICONS: Record<string, typeof Check> = {
  "Company overview": Building2,
  "Territory coverage": MapPinned,
  "Product lines": Package,
  "Customer fit": Users,
  "Sales and technical capacity": Wrench,
  Infrastructure: Warehouse,
  "Commercial expectations": Handshake,
  "Our assessment": ClipboardCheck,
};
const VERDICT = "Our assessment";

export function ShortlistProfile({
  heading,
  intro,
  rows,
  background = "bg",
}: {
  heading: string;
  intro?: string;
  rows: ComparisonRow[];
  background?: "bg" | "alt";
}) {
  const sections = rows.filter((r) => r.label !== VERDICT);
  const verdict = rows.find((r) => r.label === VERDICT);

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow mb-4">The deliverable</p>
          <MaskedHeading text={heading} as="h2" className="mb-5 text-2xl font-bold leading-tight sm:text-3xl" />
          {intro && <p className="mb-8 leading-relaxed text-[var(--color-body)]">{intro}</p>}
          <ul className="flex flex-col gap-3 text-sm text-[var(--color-heading)]">
            {["One profile per candidate", "Same structure, easy to compare", "Ends with a clear recommendation"].map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <span className="gradient-rule flex h-5 w-5 items-center justify-center rounded-full text-white">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Sample profile sheet: placeholder bars, not real candidate data */}
        <div className="relative">
          <div className="absolute -right-3 top-4 hidden h-full w-full rotate-2 rounded-3xl border border-black/5 bg-[var(--color-card)]/70 sm:block" aria-hidden />
          <div className="relative overflow-hidden rounded-3xl border border-black/5 bg-[var(--color-card)] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.3)]">
            <div className="flex items-center gap-4 border-b border-black/5 bg-[var(--color-alt)] px-6 py-5 sm:px-8">
              <span className="gradient-rule flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white">
                <Building2 className="h-6 w-6" />
              </span>
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">Candidate profile</p>
                <div className="mt-2 flex gap-2" aria-hidden>
                  <span className="h-2.5 w-32 rounded-full bg-black/10" />
                  <span className="h-2.5 w-16 rounded-full bg-black/5" />
                </div>
              </div>
              <span className="hidden rounded-full border border-black/10 px-3 py-1 text-xs font-medium text-[var(--color-body)] sm:inline">
                Sample layout
              </span>
            </div>

            <StaggerReveal className="grid grid-cols-1 gap-px bg-black/5 sm:grid-cols-2">
              {sections.map((row, i) => {
                const Icon = ICONS[row.label] ?? Check;
                return (
                  <StaggerItem key={row.label} index={i} className={i === sections.length - 1 && sections.length % 2 ? "sm:col-span-2" : ""}>
                    <div className="group flex h-full gap-4 bg-[var(--color-card)] p-6 transition-colors hover:bg-[var(--color-alt)]">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-bg)] text-[var(--color-accent-solid)] transition-colors group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="mb-1 text-sm font-bold">{row.label}</h3>
                        <p className="text-sm leading-relaxed text-[var(--color-body)]">{row.values[0]}</p>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerReveal>

            {verdict && (
              <div className="relative overflow-hidden bg-[var(--color-dark)] px-6 py-6 text-white sm:px-8">
                <div className="gradient-rule absolute inset-y-0 left-0 w-1" aria-hidden />
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[var(--color-accent-to)]">
                    <ClipboardCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="mb-0.5 text-sm font-bold !text-white">{verdict.label}</h3>
                    <p className="text-sm text-white/70">{verdict.values[0]}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
