import { ArrowRight, Check, Clock, Headphones, Map, ShieldCheck, Truck, Warehouse, Wrench } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Restates the buyer needs named in the copy.
const NEEDS = [
  { label: "Local stock", Icon: Warehouse },
  { label: "Service", Icon: Wrench },
  { label: "Fast support", Icon: Clock },
];
// shortcut: icons follow bullet order in content; extra bullets fall back to a plain check.
const ASSESS_ICONS = [Warehouse, Headphones, Truck, Map, ShieldCheck];

export function IndustrialDistribution({
  heading,
  body,
  bullets = [],
  bodyAfter = [],
  background = "bg",
}: {
  heading: string;
  body: string[];
  bullets?: string[];
  bodyAfter?: string[];
  background?: "bg" | "alt";
}) {
  // shortcut: sentence 1 = why buyers need it, 2 = the takeaway, rest = lead-in to the checklist; recheck if rewritten.
  const [why, takeaway, ...leadIn] = body.join(" ").split(/(?<=\.)\s+(?=[A-Z])/);

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">Partner selection</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="relative flex flex-col overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-9">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
            <p className="relative mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">Why it matters</p>
            <h3 className="relative mb-6 text-xl font-bold !text-white">Industrial buyers need</h3>
            <ul className="relative mb-6 grid grid-cols-3 gap-2">
              {NEEDS.map(({ label, Icon }) => (
                <li key={label} className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] p-3 text-center">
                  <span className="gradient-rule flex h-10 w-10 items-center justify-center rounded-lg text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-semibold leading-tight text-white">{label}</span>
                </li>
              ))}
            </ul>
            {why && <p className="relative mb-6 text-sm leading-relaxed text-white/60">{withLinks(why)}</p>}
            {takeaway && (
              <p className="relative mt-auto border-l-2 border-[var(--color-accent-to)] pl-4 font-semibold leading-snug text-white">{withLinks(takeaway)}</p>
            )}
          </div>

          <div className="rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-9">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">Our partner scorecard</p>
            <h3 className="mb-2 text-xl font-bold">What we assess in a distributor</h3>
            {leadIn.length > 0 && <p className="mb-6 text-sm leading-relaxed text-[var(--color-body)]">{withLinks(leadIn.join(" "))}</p>}
            <StaggerReveal className="flex flex-col gap-3">
              {bullets.map((b, i) => {
                const Icon = ASSESS_ICONS[i] ?? Check;
                return (
                  <StaggerItem key={b} index={i}>
                    <div className="group flex items-center gap-4 rounded-2xl border border-black/5 bg-[var(--color-alt)] p-4 transition-colors hover:border-[var(--color-accent-solid)]/30">
                      <span className="tabular-nums w-6 shrink-0 text-sm font-bold text-black/20">{String(i + 1).padStart(2, "0")}</span>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-sm transition-colors group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="flex-1 font-medium text-[var(--color-heading)]">{b.replace(/\.$/, "")}</span>
                      <Check className="h-4 w-4 shrink-0 text-[var(--color-accent-solid)]" strokeWidth={3} />
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerReveal>
          </div>
        </div>

        {bodyAfter.map((p) => (
          <div
            key={p}
            className="mt-6 flex items-center justify-center gap-2 rounded-2xl border border-[var(--color-accent-solid)]/20 bg-[var(--color-card)] px-6 py-4 text-center text-sm text-[var(--color-body)] [&_a]:font-semibold [&_a]:text-[var(--color-accent-solid)] [&_a]:no-underline"
          >
            <span>{withLinks(p)}</span>
            <ArrowRight className="h-4 w-4 shrink-0 text-[var(--color-accent-solid)]" />
          </div>
        ))}
      </div>
    </section>
  );
}
