import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { industries } from "@/content/site";
import { industryPages } from "@/content/industries";
import { IndustryHero } from "@/components/industries/IndustryHero";
import { DecisionBlock } from "@/components/services/DecisionBlock";
import { RegulatoryWarning } from "@/components/ui/RegulatoryWarning";
import { HowWeHelp } from "@/components/industries/HowWeHelp";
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
    serviceType: `${full.h1}`,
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
      />

      <DecisionBlock heading={full.regulatory.heading} body={full.regulatory.body} background="alt" />

      {full.warningNote && (
        <div className="section-alt px-6 pb-16">
          <div className="mx-auto max-w-3xl">
            <RegulatoryWarning text={full.warningNote} />
          </div>
        </div>
      )}

      <DecisionBlock heading={full.distribution.heading} body={full.distribution.body} background="bg" />

      <DecisionBlock heading={full.commonMistakes.heading} body={full.commonMistakes.body} background="alt" />

      <HowWeHelp heading={full.howWeHelpHeading} text={full.howWeHelp} />

      <FaqSection faqs={full.faqs} intro={full.faqIntro} />

      <RelatedLinks links={full.related} />

      <ServiceClosingCta
        heading="Ready to Talk Through Your Category?"
        supporting={`Tell us about your product and target regions. We'll map what ${
          /^[aeiou]/i.test(industry.name) ? "an" : "a"
        } ${industry.name.toLowerCase()} entry into India would actually take.`}
        label={full.ctaLabel}
        closingNote={full.closingNote}
      />
    </>
  );
}
