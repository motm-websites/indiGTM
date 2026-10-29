import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { DriftingOrbs } from "@/components/effects/DriftingOrbs";
import { ResourcesInteractive } from "@/components/resources/ResourcesInteractive";
import { resourcesHubMeta, resourcesHero, resources } from "@/content/resources";

export const metadata: Metadata = {
  title: { absolute: resourcesHubMeta.title },
  description: resourcesHubMeta.description,
  alternates: { canonical: "/resources" },
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: resourcesHubMeta.title,
  description: resourcesHubMeta.description,
  url: "https://www.indigtm.com/resources",
};

const resourceSchemas = resources.map((resource) => ({
  "@context": "https://schema.org",
  "@type": "DigitalDocument",
  name: resource.title,
  description: resource.description,
  encodingFormat: resource.format.startsWith("PDF") ? "application/pdf" : undefined,
  isAccessibleForFree: true,
  publisher: { "@type": "Organization", name: "IndiGTM" },
}));

export default function ResourcesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      {resourceSchemas.map((schema, i) => (
        <script
          key={resources[i].slug}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <section className="relative overflow-hidden px-6 py-28">
        <DriftingOrbs />
        <div className="absolute inset-0 blueprint-grid-light opacity-50 [mask-image:linear-gradient(to_bottom,transparent,black_15%,transparent)]" aria-hidden />
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-[var(--color-card)]/80 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-body)] shadow-sm backdrop-blur">
              <span className="gradient-rule h-1.5 w-1.5 rounded-full" />
              {resourcesHero.eyebrow}
            </span>
            <MaskedHeading
              text={resourcesHero.h1}
              as="h1"
              className="mb-6 text-4xl font-bold sm:text-5xl"
              gradientWords={["India", "Research"]}
            />
            <p className="mb-8 text-lg leading-relaxed text-[var(--color-body)]">{resourcesHero.intro}</p>
            {/* Facts restate the resource list and its "no sales call attached" promise. */}
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2.5">
              {[`${resources.length} free tools`, "No sales call attached", "PDFs & editable templates"].map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm font-medium text-[var(--color-heading)]">
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-accent-solid)]" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <ResourcesInteractive resources={resources} />
        </div>
      </section>
    </>
  );
}
