import Link from "next/link";
import { ArrowRight, ClipboardList, Building2, Scale } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { SecondaryButton } from "@/components/ui/SecondaryButton";
import { resourcesTeaser } from "@/content/homepage";

// Decorative, one per resourcesTeaser.resources item in order.
const icons = [ClipboardList, Building2, Scale];

export function ResourcesTeaserSection() {
  return (
    <section className="px-6 py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="text-center lg:sticky lg:top-28 lg:col-span-5 lg:self-start lg:text-left">
          <p className="eyebrow mb-4">{resourcesTeaser.eyebrow}</p>
          <MaskedHeading
            text={resourcesTeaser.heading}
            as="h2"
            className="mb-6 text-3xl font-bold sm:text-4xl"
            gradientWords={["Insights"]}
          />
          <p className="mb-8 text-lg text-[var(--color-body)]">{resourcesTeaser.intro}</p>
          <SecondaryButton href="/resources">
            Browse all resources
            <ArrowRight className="h-4 w-4" />
          </SecondaryButton>
        </div>

        <StaggerReveal className="border-t border-black/10 lg:col-span-7">
          {resourcesTeaser.resources.map((resource, i) => {
            const Icon = icons[i] ?? ClipboardList;
            return (
              <StaggerItem key={resource.title} index={i}>
                <Link
                  href="/resources"
                  className="group flex items-start gap-5 border-b border-black/10 py-7 outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-solid)] focus-visible:ring-offset-4 sm:gap-6"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[rgba(205,62,45,0.08)] text-[var(--color-accent-solid)] motion-safe:transition-colors group-hover:bg-gradient-to-br group-hover:from-[var(--color-accent-from)] group-hover:to-[var(--color-accent-to)] group-hover:text-white"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div className="flex-1">
                    <span aria-hidden="true" className="mb-1 block text-xs font-semibold tracking-[0.2em] text-[var(--color-body)]/50">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mb-2 text-lg font-semibold text-[var(--color-heading)] motion-safe:transition-colors group-hover:text-[var(--color-accent-solid)]">
                      {resource.title}
                    </h3>
                    <p className="text-sm text-[var(--color-body)]">{resource.description}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 text-[var(--color-accent-solid)] motion-safe:transition-all group-hover:translate-x-1 group-hover:border-[var(--color-accent-solid)] group-hover:bg-[var(--color-accent-solid)] group-hover:text-white"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerReveal>
      </div>
    </section>
  );
}
