import type { Metadata } from "next";
import { servicePages } from "@/content/services";
import { ServiceHero } from "@/components/services/ServiceHero";
import { ComparisonTable } from "@/components/services/ComparisonTable";
import { CoverageGrid } from "@/components/services/CoverageGrid";
import { DecisionBlock } from "@/components/services/DecisionBlock";
import { RegulatoryWarning } from "@/components/ui/RegulatoryWarning";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { FaqSection } from "@/components/services/FaqSection";
import { ServiceProof } from "@/components/services/ServiceProof";
import { ServiceClosingCta } from "@/components/services/ServiceClosingCta";

const page = servicePages["entity-setup"];

export const metadata: Metadata = {
  title: { absolute: page.meta.title },
  description: page.meta.description,
  alternates: { canonical: "/services/entity-setup" },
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

export default function EntitySetupPage() {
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
      {page.comparisonTable && <ComparisonTable {...page.comparisonTable} background="alt" />}
      {page.coverage && <CoverageGrid {...page.coverage} />}
      {page.process && (
        <DecisionBlock heading={page.process.heading} body={[page.process.body]} background="alt" />
      )}
      {page.example && <DecisionBlock heading={page.example.heading} body={page.example.body} background="bg" />}

      {page.warningNote && (
        <div className="section-alt px-6 pb-16">
          <div className="mx-auto max-w-3xl">
            <RegulatoryWarning text={page.warningNote} />
          </div>
        </div>
      )}

      <FaqSection faqs={page.faqs} intro={page.faqIntro} />
      <ServiceProof {...page.proof} />
      {page.related && <RelatedLinks links={page.related} />}
      <ServiceClosingCta {...page.cta} closingNote={page.closingNote} />
    </>
  );
}
