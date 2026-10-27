import Link from "next/link";
import { ArrowRight, Globe2, MapPin } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { SecondaryButton } from "@/components/ui/SecondaryButton";
import { regions } from "@/content/site";
import { internationalReach } from "@/content/homepage";

export function InternationalReachSection() {
  return (
    <section className="section-alt px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="eyebrow mb-4">{internationalReach.eyebrow}</p>
          <MaskedHeading
            text={internationalReach.heading}
            as="h2"
            className="mb-6 text-3xl font-bold sm:text-4xl"
            gradientWords={["Global", "Local"]}
          />
          <p className="text-lg text-[var(--color-body)]">{internationalReach.intro}</p>
        </div>

        <StaggerReveal className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {regions.map((region, i) => {
            // "and other X markets" reads as a footnote, not a chip.
            const named = region.countries.filter((c) => !c.startsWith("and "));
            const others = region.countries.find((c) => c.startsWith("and "));
            return (
              <StaggerItem key={region.slug} index={i}>
                <Link
                  href={`/regions/${region.slug}`}
                  className="premium-card group flex h-full flex-col p-7 outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-solid)] focus-visible:ring-offset-2"
                >
                  {/* Route graphic: region -> India. */}
                  <div aria-hidden="true" className="mb-6 flex items-center gap-2">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-bg)] text-[var(--color-accent-solid)]">
                      <Globe2 className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <span className="h-px flex-1 border-t border-dashed border-[var(--color-accent-solid)]/40 motion-safe:transition-colors group-hover:border-[var(--color-accent-solid)]" />
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--color-accent-from)] to-[var(--color-accent-to)] text-white">
                      <MapPin className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                  </div>

                  <h3 className="mb-4 text-lg font-semibold text-[var(--color-heading)]">
                    {region.name}
                  </h3>
                  <ul className="mb-2 flex flex-wrap gap-2">
                    {named.map((country) => (
                      <li
                        key={country}
                        className="rounded-full border border-black/10 bg-[var(--color-bg)] px-3 py-1 text-sm text-[var(--color-body)]"
                      >
                        {country}
                      </li>
                    ))}
                  </ul>
                  {others && <p className="text-sm text-[var(--color-body)]/70">{others}</p>}

                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-[var(--color-accent-solid)]">
                    View region
                    <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerReveal>

        <div className="mt-12 flex justify-center">
          <SecondaryButton href="/regions">
            Explore Regions
            <ArrowRight className="h-4 w-4" />
          </SecondaryButton>
        </div>
      </div>
    </section>
  );
}
