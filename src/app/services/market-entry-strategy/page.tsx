import type { Metadata } from "next";
import Link from "next/link";
import { servicePages } from "@/content/services";
import { MarketEntryHero } from "@/components/services/MarketEntryHero";
import { CoverageGrid } from "@/components/services/CoverageGrid";
import { DecisionBlock } from "@/components/services/DecisionBlock";
import { EngagementTimeline } from "@/components/services/EngagementTimeline";
import { ComparisonTable } from "@/components/services/ComparisonTable";
import { EditorialSplit } from "@/components/services/EditorialSplit";
import { WhoCards } from "@/components/services/WhoCards";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { FaqSection } from "@/components/services/FaqSection";
import { ServiceClosingCta } from "@/components/services/ServiceClosingCta";

const page = servicePages["market-entry-strategy"];

export const metadata: Metadata = {
  title: { absolute: page.meta.title },
  description: page.meta.description,
  alternates: { canonical: "/services/market-entry-strategy" },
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

export default function MarketEntryStrategyPage() {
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
        secondaryCtaLabel={page.secondaryCtaLabel}
        image={page.heroImage}
      />
      {page.coverage && <CoverageGrid {...page.coverage} background="alt" />}
      {page.decision && <DecisionBlock {...page.decision} background="bg" />}
      {page.timeline && <EngagementTimeline {...page.timeline} background="alt" />}
      {page.comparisonTable && (
        <ComparisonTable
          {...page.comparisonTable}
          footnote={
            page.comparisonTable.footnoteLink && (
              <>
                {page.comparisonTable.footnoteLink.before}
                <Link href={page.comparisonTable.footnoteLink.href} className="underline underline-offset-4">
                  {page.comparisonTable.footnoteLink.label}
                </Link>
                {page.comparisonTable.footnoteLink.after}
              </>
            )
          }
          background="bg"
        />
      )}
      {page.example && <DecisionBlock {...page.example} background="alt" />}
      {page.editorial && (
        <EditorialSplit {...page.editorial} visualAriaLabel="Visualising India market entry strategy — IndiGTM" />
      )}
      {page.whoFor && <WhoCards {...page.whoFor} variant="for" background="bg" />}
      {page.process && <DecisionBlock heading={page.process.heading} body={[page.process.body]} background="alt" />}
      {page.evidence && <CoverageGrid {...page.evidence} background="bg" />}

      <FaqSection faqs={page.faqs} intro={page.faqIntro} heading={page.faqHeading} />
      {page.related && <RelatedLinks links={page.related} />}
      <ServiceClosingCta {...page.cta} />
    </>
  );
}
