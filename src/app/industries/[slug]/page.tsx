import type { Metadata } from "next";
import { withLinks } from "@/lib/inlineLinks";
import { notFound } from "next/navigation";
import { industries } from "@/content/site";
import { industryPages } from "@/content/industries";
import { IndustryHero } from "@/components/industries/IndustryHero";
import { DecisionBlock } from "@/components/services/DecisionBlock";
import { CoverageGrid } from "@/components/services/CoverageGrid";
import { FaqSection } from "@/components/services/FaqSection";
import { ServiceClosingCta } from "@/components/services/ServiceClosingCta";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { IndustryStub } from "@/components/industries/IndustryStub";

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = industries.find((i) => i.slug === slug);
  if (!industry) return {};

  const full = industryPages[slug];
  if (full) {
    return {
      title: { absolute: full.meta.title },
      description: full.meta.description,
      alternates: { canonical: `/industries/${slug}` },
    };
  }

  return {
    title: industry.name,
    description: `${industry.name} market entry guidance for foreign brands entering India — coming soon.`,
    alternates: { canonical: `/industries/${slug}` },
  };
}

export default async function IndustryPage({ params }: PageProps) {
  const { slug } = await params;
  const industry = industries.find((i) => i.slug === slug);
  if (!industry) notFound();

  const full = industryPages[slug];

  if (!full) {
    return <IndustryStub name={industry.name} note={industry.note} />;
  }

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
        eyebrow="Industries"
        h1={full.h1}
        gradientWords={full.gradientWords}
        intro={full.intro}
        ctaLabel={full.ctaLabel}
        image={full.heroImage}
      />


      {full.blocks.map((block, i) => {
        const background = i % 2 === 0 ? "alt" : "bg";
        if (block.type === "prose") {
          return (
            <DecisionBlock
              key={block.heading}
              heading={block.heading}
              body={block.body.map(withLinks)}
              bullets={block.bullets}
              bodyAfter={block.bodyAfter?.map(withLinks)}
              background={background}
            />
          );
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

      <FaqSection faqs={full.faqs} intro={full.faqIntro} heading={full.faqHeading} />

      <RelatedLinks links={full.related} />

      <ServiceClosingCta
        heading={full.finalCta.heading}
        supporting={full.finalCta.supporting}
        label={full.finalCta.label}
      />
    </>
  );
}
