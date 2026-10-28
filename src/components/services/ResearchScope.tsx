import { Check, Crosshair, Factory, Layers, Lightbulb, PieChart, Users } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import type { ServiceCard } from "@/content/services";

// Matched by item title so reordering content keeps the right icon.
const ICONS: Record<string, typeof Check> = {
  "Market sizing": PieChart,
  Segmentation: Layers,
  "Industry analysis": Factory,
  "Competitor mapping": Crosshair,
  "Buyer research": Users,
  "Opportunity assessment": Lightbulb,
};

export function ResearchScope({ heading, intro, items }: { heading: string; intro?: string; items: ServiceCard[] }) {
  return (
    <section className="relative overflow-hidden bg-[var(--color-dark)] px-6 py-24 text-white md:py-28">
      <div
        className="pointer-events-none absolute -left-40 top-1/3 h-[30rem] w-[30rem] rounded-full opacity-20 blur-3xl"
        style={{ backgroundImage: "var(--gradient-accent)" }}
        aria-hidden
      />
      <div className="absolute inset-0 blueprint-grid opacity-60" aria-hidden />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-14 grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-white/70">
              <span className="gradient-rule h-1.5 w-1.5 rounded-full" />
              Research scope
            </span>
            <MaskedHeading text={heading} as="h2" className="text-2xl font-bold leading-tight !text-white sm:text-3xl" />
          </div>
          {intro && <p className="leading-relaxed text-white/60 lg:pb-1">{intro}</p>}
        </div>

        <StaggerReveal className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => {
            const Icon = ICONS[item.title] ?? Check;
            return (
              <StaggerItem key={item.title} index={i}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07]">
                  <span
                    className="gradient-rule absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden
                  />
                  <div className="mb-6 flex items-center justify-between">
                    <span className="gradient-rule flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-lg">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="tabular-nums text-sm font-semibold text-white/25 transition-colors group-hover:text-white/50">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mb-2 text-lg font-semibold !text-white">{item.title}</h3>
                  {item.description && <p className="text-sm leading-relaxed text-white/60">{item.description}</p>}
                </div>
              </StaggerItem>
            );
          })}
        </StaggerReveal>
      </div>
    </section>
  );
}
