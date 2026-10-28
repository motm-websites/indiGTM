import { ArrowRight, BadgeIndianRupee, Bot, Cpu, Factory, Lightbulb, Package, Sparkles, Target, TrendingUp } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Restates the drivers, demand types and positioning named in the copy.
const DRIVERS = [
  { label: "Capacity expansion", Icon: TrendingUp },
  { label: "Automation", Icon: Bot },
  { label: "Quality upgrades", Icon: Sparkles },
];
const DEMAND = [
  { label: "Equipment", Icon: Factory },
  { label: "Components", Icon: Package },
  { label: "Technical expertise", Icon: Cpu },
];

export function ManufacturingOpportunity({ heading, body, background = "alt" }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  // Turn the "The source highlights X as drivers…" drafting lead-in into a plain sentence if present.
  const text = body.map((p) => p.replace(/^The source highlights\s+(.+?)\s+as drivers of/i, (_, x: string) => `${x.charAt(0).toUpperCase()}${x.slice(1)} are driving`));

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">The opportunity</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        {/* Drivers -> demand */}
        <div className="mb-6 grid items-center gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <div className="rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">What&apos;s driving demand</p>
            <StaggerReveal className="flex flex-col gap-3">
              {DRIVERS.map(({ label, Icon }, i) => (
                <StaggerItem key={label} index={i}>
                  <div className="group flex items-center gap-3 rounded-xl border border-black/5 bg-[var(--color-alt)] p-3.5 transition-colors hover:border-[var(--color-accent-solid)]/30">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-sm transition-colors group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-semibold text-[var(--color-heading)]">{label}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerReveal>
          </div>

          <span className="gradient-rule mx-auto flex h-12 w-12 rotate-90 items-center justify-center rounded-full text-white shadow-lg lg:rotate-0" aria-hidden>
            <ArrowRight className="h-5 w-5" />
          </span>

          <div className="rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">Demand for foreign</p>
            <StaggerReveal className="flex flex-col gap-3">
              {DEMAND.map(({ label, Icon }, i) => (
                <StaggerItem key={label} index={i}>
                  <div className="flex items-center gap-3 rounded-xl bg-[var(--color-accent-solid)]/[0.06] p-3.5">
                    <span className="gradient-rule flex h-10 w-10 items-center justify-center rounded-lg text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-semibold text-[var(--color-heading)]">{label}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerReveal>
          </div>
        </div>

        {/* Where to position */}
        <div className="relative overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-10">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
          <p className="relative mb-6 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">Where to position</p>
          <div className="relative mb-6 grid gap-4 md:grid-cols-2">
            <div className="flex items-center gap-4 rounded-2xl border border-[var(--color-accent-to)]/40 bg-[var(--color-accent-solid)]/15 p-5">
              <span className="gradient-rule flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white">
                <Target className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-to)]">Strongest</p>
                <p className="font-semibold text-white">Fill a meaningful capability gap</p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-2xl border border-dashed border-white/15 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 text-white/40">
                <BadgeIndianRupee className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/40">Weakest</p>
                <p className="font-semibold text-white/50">Compete only on price with domestic makers</p>
              </div>
            </div>
          </div>
          {text.map((p) => (
            <p key={p} className="relative flex gap-3 border-t border-white/10 pt-6 text-sm leading-relaxed text-white/60">
              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-to)]" />
              <span>{withLinks(p)}</span>
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
