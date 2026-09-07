import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { regions } from "@/content/site";
import { regionPages } from "@/content/countries";
import { IndustryHero } from "@/components/industries/IndustryHero";
import { DecisionBlock } from "@/components/services/DecisionBlock";
import { CoverageGrid } from "@/components/services/CoverageGrid";
import { FaqSection } from "@/components/services/FaqSection";
import { ServiceClosingCta } from "@/components/services/ServiceClosingCta";
import { RelatedLinks } from "@/components/ui/RelatedLinks";

export function generateStaticParams() {
  return regions.map((region) => ({ slug: region.slug }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const full = regionPages[slug];
  if (!full) return {};

  return {
    title: { absolute: full.meta.title },
    description: full.meta.description,
    alternates: { canonical: `/countries/${slug}` },
  };
}

export default async function RegionPage({ params }: PageProps) {
  const { slug } = await params;
  const region = regions.find((r) => r.slug === slug);
  const full = regionPages[slug];
  if (!region || !full) notFound();

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: full.h1,
    name: full.h1,
    description: full.meta.description,
    provider: { "@type": "Organization", name: "IndiGTM" },
    areaServed: "IN",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: full.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <IndustryHero
        eyebrow="Regions"
        h1={full.h1}
        gradientWords={full.gradientWords}
        intro={full.intro}
        ctaLabel={full.ctaLabel}
        image={full.heroImage}
      />

      {full.blocks.map((block, i) => {
        const background = i % 2 === 0 ? "alt" : "bg";
        if (block.type === "prose") {
          return <DecisionBlock key={block.heading} heading={block.heading} body={block.body} background={background} />;
        }
        return (
          <CoverageGrid
            key={block.heading}
            heading={block.heading}
            intro={block.intro}
            items={block.items}
            background={background}
          />
        );
      })}

      <FaqSection faqs={full.faqs} intro={full.faqIntro} />

      <RelatedLinks links={full.related} />

      <ServiceClosingCta
        heading={full.finalCta.heading}
        supporting={full.finalCta.supporting}
        label={full.finalCta.label}
        closingNote={full.closingNote}
      />
    </>
  );
}
