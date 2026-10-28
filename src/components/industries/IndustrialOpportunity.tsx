import { Building, Cog, Factory, FlaskConical, Gauge, Headphones, Ruler, Repeat, Sparkles, Wrench, Zap } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Restates the sectors, gaps and categories named in the copy.
const DRIVERS = [
  { label: "Process manufacturing", Icon: FlaskConical },
  { label: "Energy", Icon: Zap },
  { label: "Infrastructure", Icon: Building },
  { label: "Heavy industry", Icon: Factory },
];
const GAPS = [
  { label: "Quality", Icon: Sparkles },
  { label: "Consistency", Icon: Repeat },
  { label: "Specification", Icon: Ruler },
];
const UPTIME = [
  { label: "MRO supplies", Icon: Wrench },
  { label: "Automation systems", Icon: Cog },
  { label: "Technical support", Icon: Headphones },
];

export function IndustrialOpportunity({ heading, body, background = "alt" }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  // shortcut: paragraph 1 = demand + gaps, paragraph 2 = uptime categories; recheck if the copy is rewritten.
  const [demand, uptime, ...extra] = body;

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="eyebrow mb-4">The opportunity</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        {/* Demand drivers */}
        <div className="mb-6 flex flex-col items-center gap-4 rounded-2xl border border-black/5 bg-[var(--color-card)] px-6 py-5 shadow-sm md:flex-row md:justify-between">
          <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-body)]">Demand is driven by</p>
          <ul className="flex flex-wrap justify-center gap-2">
            {DRIVERS.map(({ label, Icon }) => (
              <li key={label} className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-[var(--color-alt)] px-4 py-2 text-sm font-medium text-[var(--color-heading)]">
                <Icon className="h-4 w-4 text-[var(--color-accent-solid)]" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Gaps */}
          <div className="flex flex-col justify-center rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-9">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">Your opening</p>
            <h3 className="mb-6 text-xl font-bold">Close a gap domestic suppliers haven&apos;t</h3>
            <StaggerReveal className="mb-6 grid grid-cols-3 gap-3">
              {GAPS.map(({ label, Icon }, i) => (
                <StaggerItem key={label} index={i}>
                  <div className="group flex flex-col items-center gap-3 rounded-2xl border border-black/5 bg-[var(--color-alt)] p-4 text-center transition-colors hover:border-[var(--color-accent-solid)]/30">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-sm transition-colors group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-semibold text-[var(--color-heading)]">{label}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerReveal>
            {demand && <p className="text-sm leading-relaxed text-[var(--color-body)]">{withLinks(demand)}</p>}
          </div>

          {/* Uptime categories */}
          <div className="relative flex flex-col overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-9">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
            <p className="relative mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">Especially attractive</p>
            <h3 className="relative mb-6 text-xl font-bold !text-white">Categories tied to plant uptime</h3>
            <ul className="relative mb-6 flex flex-col gap-2">
              {UPTIME.map(({ label, Icon }) => (
                <li key={label} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-3.5">
                  <span className="gradient-rule flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-semibold text-white">{label}</span>
                </li>
              ))}
            </ul>
            <div className="relative mb-5 flex items-center gap-3 rounded-xl bg-[var(--color-accent-solid)]/15 px-4 py-3">
              <Gauge className="h-5 w-5 shrink-0 text-[var(--color-accent-to)]" />
              <span className="text-sm font-semibold text-white">Buyers pay for reliable availability</span>
            </div>
            {uptime && <p className="relative mt-auto text-sm leading-relaxed text-white/60">{withLinks(uptime)}</p>}
          </div>
        </div>

        {extra.map((p) => (
          <p key={p} className="mx-auto mt-8 max-w-3xl leading-relaxed text-[var(--color-body)]">
            {withLinks(p)}
          </p>
        ))}
      </div>
    </section>
  );
}
