import type { Metadata } from "next";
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
        <div className="relative z-10 mx-auto max-w-5xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="eyebrow mb-4">{resourcesHero.eyebrow}</p>
            <MaskedHeading
              text={resourcesHero.h1}
              as="h1"
              className="mb-6 text-4xl font-bold sm:text-5xl"
              gradientWords={["India", "Research"]}
            />
            <p className="text-lg text-[var(--color-body)]">{resourcesHero.intro}</p>
          </div>

          <ResourcesInteractive resources={resources} />
        </div>
      </section>
    </>
  );
}
