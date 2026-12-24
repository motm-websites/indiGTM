import type { Metadata } from "next";
import { servicePages } from "@/content/services";
import { MarketEntryHero } from "@/components/services/MarketEntryHero";
import { ComparisonTable } from "@/components/services/ComparisonTable";
import { CoverageGrid } from "@/components/services/CoverageGrid";
import { EntityProcess } from "@/components/services/EntityProcess";
import { EntityExample } from "@/components/services/EntityExample";
import { RegulatoryWarning } from "@/components/ui/RegulatoryWarning";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { FaqSection } from "@/components/services/FaqSection";
import { ServiceClosingCta } from "@/components/services/ServiceClosingCta";

const page = servicePages["entity-setup"];

export const metadata: Metadata = {
  title: { absolute: page.meta.title },
  // Search-snippet length; page.meta.description also feeds the Service schema.
  description:
    "Wholly-owned subsidiary, joint venture, branch or liaison office in India, matched to your sector, FDI route and commercial plan, with end-to-end incorporation.",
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

      <MarketEntryHero
        eyebrow={page.eyebrow}
        h1={page.h1}
        gradientWords={page.gradientWords}
        intro={page.intro}
        ctaLabel={page.cta.label}
        image={page.heroImage}
        trustPoints={["All four structures compared", "FDI route checked", "Filings coordinated"]}
        badge={{ title: "The entity you meant to build", sub: "not just the fastest to file" }}
        stagesLabel="How setup works"
        stages={["FDI route", "Structure", "Filings", "Launch"]}
      />
      {page.comparisonTable && <ComparisonTable {...page.comparisonTable} background="alt" />}
      {page.coverage && <CoverageGrid {...page.coverage} />}
      <EntityProcess />
      <EntityExample />

      {page.warningNote && (
        <div className="section-alt px-6 pb-16">
          <div className="mx-auto max-w-3xl">
            <RegulatoryWarning text={page.warningNote} />
          </div>
        </div>
      )}

      <FaqSection faqs={page.faqs} intro={page.faqIntro} />
      {page.related && <RelatedLinks links={page.related} />}
      <ServiceClosingCta {...page.cta} />
    </>
  );
}
