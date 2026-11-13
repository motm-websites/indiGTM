import Link from "next/link";
import { ArrowRight, BarChart3, Compass, MapPin, Network, UserCheck } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { SecondaryButton } from "@/components/ui/SecondaryButton";
import { engagementOptions } from "@/content/homepage";

// Decorative, one per engagementOptions item in order.
const icons = [Compass, MapPin, Network, UserCheck, BarChart3];

// Bento layout on desktop: three cards on the first row, two wider ones on the second.
const spans = ["lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-3", "md:col-span-2 lg:col-span-3"];

const INLINE_LINK = /\[([^\]]+)\]\(([^)]+)\)/;

export function StartingPointsSection() {
  return (
    <section className="section-alt relative overflow-hidden px-6 py-24">
      <div className="absolute inset-0 blueprint-grid-light" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <MaskedHeading
            text={engagementOptions.heading}
            as="h2"
            className="mb-4 text-3xl font-bold sm:text-4xl"
            gradientWords={["start"]}
          />
          <p className="text-lg text-[var(--color-body)]">{engagementOptions.intro}</p>
        </div>

        <StaggerReveal className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {engagementOptions.items.map((item, i) => {
            const Icon = icons[i] ?? Compass;
            const match = item.description.match(INLINE_LINK);
            const [before, label, href, after] = match
              ? [item.description.slice(0, match.index), match[1], match[2], item.description.slice(match.index! + match[0].length)]
              : [item.description, null, null, ""];

            return (
              <StaggerItem key={item.title} index={i} className={spans[i] ?? ""}>
                <div className="premium-card group flex h-full flex-col p-8">
                  <div className="mb-6 flex items-center justify-between">
                    <span
                      aria-hidden="true"
                      className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--color-accent-from)] to-[var(--color-accent-to)] text-white shadow-[0_12px_24px_-12px_var(--color-accent-solid)]"
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <span aria-hidden="true" className="text-xs font-semibold tracking-[0.2em] text-[var(--color-body)]/50">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mb-3 text-xl font-semibold text-[var(--color-heading)]">{item.title}</h3>
                  <p className="mb-8 leading-relaxed text-[var(--color-body)]">
                    {before}
                    {label && <strong className="font-semibold text-[var(--color-heading)]">{label}</strong>}
                    {after}
                  </p>

                  {href && (
                    <Link
                      href={href}
                      // after: stretches the click target over the whole card.
                      className="mt-auto inline-flex w-fit items-center gap-2 rounded-full border border-[var(--color-accent-solid)]/30 px-4 py-2 text-sm font-medium text-[var(--color-accent-solid)] outline-none after:absolute after:inset-0 after:rounded-[1.25rem] after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-[var(--color-accent-solid)] motion-safe:transition-colors group-hover:border-[var(--color-accent-solid)] group-hover:bg-[var(--color-accent-solid)] group-hover:text-white"
                    >
                      {label}
                      <ArrowRight className="h-4 w-4 motion-safe:transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </StaggerItem>
            );
          })}
        </StaggerReveal>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 text-center">
          <p className="max-w-xl text-lg text-[var(--color-body)]">{engagementOptions.closing}</p>
          <SecondaryButton href={engagementOptions.closingCta.href}>
            {engagementOptions.closingCta.label}
            <ArrowRight className="h-4 w-4" />
          </SecondaryButton>
        </div>
      </div>
    </section>
  );
}
