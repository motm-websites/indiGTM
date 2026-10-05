import Link from "next/link";
import { ArrowRight, Globe2 } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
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
          {regions.map((region, i) => (
            <StaggerItem key={region.slug} index={i}>
              <Link href={`/regions/${region.slug}`} className="premium-card group flex h-full flex-col p-7">
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-bg)]">
                  <Globe2 className="h-5 w-5 text-[var(--color-accent-solid)]" strokeWidth={1.75} />
                </span>
                <h3 className="mb-2 text-lg font-semibold text-[var(--color-heading)]">{region.name}</h3>
                <p className="mb-6 flex-1 text-sm text-[var(--color-body)]">{region.countries.join(", ")}</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent-solid)]">
                  View region
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerReveal>

        <div className="mt-10 flex justify-center">
          <Link
            href="/regions"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent-solid)]"
          >
            Explore Regions
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
