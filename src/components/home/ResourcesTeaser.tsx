import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { resourcesTeaser } from "@/content/homepage";

export function ResourcesTeaserSection() {
  return (
    <section className="px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">{resourcesTeaser.eyebrow}</p>
          <MaskedHeading
            text={resourcesTeaser.heading}
            as="h2"
            className="mb-6 text-3xl font-bold sm:text-4xl"
            gradientWords={["Insights"]}
          />
          <p className="text-lg text-[var(--color-body)]">{resourcesTeaser.intro}</p>
        </div>

        <StaggerReveal className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {resourcesTeaser.resources.map((resource, i) => (
            <StaggerItem key={resource.title} index={i}>
              <Link href="/resources" className="premium-card group flex h-full flex-col p-8">
                <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-bg)]">
                  <FileText className="h-5 w-5 text-[var(--color-accent-solid)]" strokeWidth={1.75} />
                </span>
                <h3 className="mb-2 text-lg font-semibold text-[var(--color-heading)]">{resource.title}</h3>
                <p className="mb-6 flex-1 text-sm text-[var(--color-body)]">{resource.description}</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent-solid)]">
                  Read more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
