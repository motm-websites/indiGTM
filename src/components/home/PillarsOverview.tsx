import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { pillarsOverview } from "@/content/homepage";

export function PillarsOverview() {
  return (
    <section id="services" className="scroll-mt-24 px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="eyebrow mb-4">{pillarsOverview.eyebrow}</p>
          <MaskedHeading
            text={pillarsOverview.heading}
            as="h2"
            className="mb-6 text-3xl font-bold sm:text-4xl"
            gradientWords={["Team"]}
          />
          <p className="text-lg text-[var(--color-body)]">{pillarsOverview.intro}</p>
        </div>

        <StaggerReveal className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {pillarsOverview.pillars.map((pillar, i) => (
            <StaggerItem key={pillar.name} index={i}>
              <div className="premium-card flex h-full flex-col p-8">
                <div className="mb-4 flex items-center gap-2">
                  <span className="gradient-text font-[family-name:var(--font-heading)] text-2xl font-bold uppercase tracking-wide">
                    {pillar.name}
                  </span>
                  <ArrowRight className="h-5 w-5 text-[var(--color-accent-solid)]" />
                </div>
                <p className="mb-6 text-sm text-[var(--color-body)]">{pillar.description}</p>
                <ul className="flex flex-1 flex-col gap-3">
                  {pillar.items.map((item) =>
                    item.href ? (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          className="group flex items-center justify-between gap-2 text-sm font-medium text-[var(--color-heading)] hover:text-[var(--color-accent-solid)]"
                        >
                          {item.label}
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent-solid)] opacity-0 transition-opacity group-hover:opacity-100" />
                        </Link>
                      </li>
                    ) : (
                      <li key={item.label} className="text-sm text-[var(--color-body)]">
                        {item.label}
                      </li>
                    )
                  )}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
