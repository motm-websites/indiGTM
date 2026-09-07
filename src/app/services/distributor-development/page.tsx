import type { Metadata } from "next";
import { servicePages } from "@/content/services";
import { ServiceHero } from "@/components/services/ServiceHero";
import { CoverageGrid } from "@/components/services/CoverageGrid";
import { DecisionBlock } from "@/components/services/DecisionBlock";
import { EditorialSplit } from "@/components/services/EditorialSplit";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { FaqSection } from "@/components/services/FaqSection";
import { ServiceProof } from "@/components/services/ServiceProof";
import { ServiceClosingCta } from "@/components/services/ServiceClosingCta";

const page = servicePages["distributor-development"];

export const metadata: Metadata = {
  title: { absolute: page.meta.title },
  description: page.meta.description,
  alternates: { canonical: "/services/distributor-development" },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: page.serviceType,
  name: page.h1,
  description: page.meta.description,
  provider: { "@type": "Organization", name: "IndiGTM" },
  areaServed: "IN",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: page.faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function DistributorDevelopmentPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <ServiceHero
        eyebrow={page.eyebrow}
        h1={page.h1}
        gradientWords={page.gradientWords}
        intro={page.intro}
        ctaLabel={page.cta.label}
        image={page.heroImage}
      />
      {page.coverage && <CoverageGrid {...page.coverage} background="alt" />}
      {page.decision && <DecisionBlock {...page.decision} background="bg" />}
      {page.editorial && (
        <EditorialSplit
          {...page.editorial}
          visualAriaLabel="Visualising India's distributor and partner landscape — IndiGTM"
        />
      )}
      {page.process && (
        <DecisionBlock heading={page.process.heading} body={[page.process.body]} background="alt" />
      )}
      {page.example && <DecisionBlock heading={page.example.heading} body={page.example.body} background="bg" />}

      <FaqSection faqs={page.faqs} intro={page.faqIntro} />
      <ServiceProof {...page.proof} />
      {page.related && <RelatedLinks links={page.related} />}
      <ServiceClosingCta {...page.cta} closingNote={page.closingNote} />
    </>
  );
}
