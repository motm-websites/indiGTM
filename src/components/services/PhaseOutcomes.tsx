import { Check, Compass, Crosshair, Gauge, MessagesSquare, Route, Tag, CalendarCheck } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import type { ServiceCard } from "@/content/services";

// Labels and icons follow item order in content; extra items fall back to a plain check.
const META = [
  { label: "Where to sell", Icon: Compass },
  { label: "Who to target", Icon: Crosshair },
  { label: "Pricing & positioning", Icon: Tag },
  { label: "Entry model", Icon: Route },
  { label: "Real demand", Icon: MessagesSquare },
  { label: "Next 12 months", Icon: CalendarCheck },
];

export function PhaseOutcomes({
  heading,
  intro,
  items,
  background = "alt",
}: {
  heading: string;
  intro?: string;
  items: ServiceCard[];
  background?: "bg" | "alt";
}) {
  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="eyebrow mb-4">Phase 1 outcomes</p>
          <MaskedHeading text={heading} as="h2" className="mb-4 text-2xl font-bold sm:text-3xl" />
          {intro && <p className="leading-relaxed text-[var(--color-body)]">{intro}</p>}
        </div>

        <div className="overflow-hidden rounded-3xl border border-black/5 bg-[var(--color-card)] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.25)]">
          <div className="flex items-center justify-between gap-4 border-b border-black/5 px-6 py-4 sm:px-8">
            <span className="flex items-center gap-2.5 text-sm font-semibold text-[var(--color-heading)]">
              <Gauge className="h-4 w-4 text-[var(--color-accent-solid)]" />
              Your India clarity check
            </span>
            <span className="rounded-full bg-[var(--color-accent-solid)]/10 px-3 py-1 text-xs font-semibold text-[var(--color-accent-solid)]">
              {items.length} answers
            </span>
          </div>

          <StaggerReveal className="grid grid-cols-1 sm:grid-cols-2">
            {items.map((item, i) => {
              const meta = META[i];
              const Icon = meta?.Icon ?? Check;
              return (
                <StaggerItem
                  key={item.title}
                  index={i}
                  className="border-black/5 max-sm:border-b max-sm:last:border-b-0 sm:odd:border-r sm:[&:nth-last-child(n+3)]:border-b"
                >
                  <div className="group flex h-full gap-4 p-6 transition-colors hover:bg-[var(--color-alt)] sm:p-8">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-bg)] text-[var(--color-accent-solid)] transition-colors duration-300 group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      {meta && (
                        <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-solid)]">
                          {meta.label}
                        </p>
                      )}
                      <p className="leading-relaxed text-[var(--color-heading)]">{item.title}</p>
                      {item.description && <p className="mt-1.5 text-sm text-[var(--color-body)]">{item.description}</p>}
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerReveal>
        </div>
      </div>
    </section>
  );
}
