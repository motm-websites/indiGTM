import Link from "next/link";
import { ArrowRight, BarChart3, Compass, Handshake, TrendingUp } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { pillarsOverview } from "@/content/homepage";

// Decorative, one per pillarsOverview item in order.
const icons = [BarChart3, Compass, Handshake, TrendingUp];

export function PillarsSection() {
  return (
    <section id="services" className="section-alt px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="eyebrow mb-4">{pillarsOverview.eyebrow}</p>
          <MaskedHeading
            text={pillarsOverview.heading}
            as="h2"
            className="mb-4 text-3xl font-bold sm:text-4xl"
            gradientWords={["India"]}
          />
          <p className="text-[var(--color-body)]">{pillarsOverview.intro}</p>
        </div>

        <StaggerReveal className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillarsOverview.items.map((item, i) => {
            const Icon = icons[i] ?? Compass;
            return (
              <StaggerItem key={item.title} index={i}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-black/[0.06] bg-[var(--color-card)] p-7 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.25)] motion-safe:transition-all motion-safe:duration-300 hover:-translate-y-1 hover:bg-[var(--color-dark)] hover:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.5)]">
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 gradient-rule" />
                  <span
                    aria-hidden="true"
                    className="absolute -right-2 -top-4 font-[family-name:var(--font-heading)] text-7xl font-bold leading-none text-[var(--color-accent-solid)]/[0.07] motion-safe:transition-colors group-hover:text-white/10"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--color-accent-from)] to-[var(--color-accent-to)] text-white shadow-[0_12px_24px_-12px_var(--color-accent-solid)]"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mb-2 text-lg font-semibold motion-safe:transition-colors group-hover:text-white!">{item.title}</h3>
                  <p className="mb-6 text-sm text-[var(--color-body)] motion-safe:transition-colors group-hover:text-white/70">
                    {item.description}
                  </p>
                  <Link
                    href={item.href}
                    // after: stretches the click target over the whole card.
                    className="mt-auto flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-accent-solid)]/30 text-[var(--color-accent-solid)] outline-none after:absolute after:inset-0 after:rounded-[1.25rem] after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-[var(--color-accent-solid)] motion-safe:transition-colors group-hover:border-[var(--color-accent-solid)] group-hover:bg-[var(--color-accent-solid)] group-hover:text-white"
                  >
                    <span className="sr-only">Learn more about {item.title}</span>
                    <ArrowRight className="h-4 w-4 motion-safe:transition-transform group-hover:-rotate-45" aria-hidden="true" />
                  </Link>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerReveal>
      </div>
    </section>
  );
}
