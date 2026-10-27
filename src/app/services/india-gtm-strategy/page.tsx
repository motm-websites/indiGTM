import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { servicePages } from "@/content/services";
import { ServiceHero } from "@/components/services/ServiceHero";
import { ComparisonTable } from "@/components/services/ComparisonTable";
import { CoverageGrid } from "@/components/services/CoverageGrid";
import { DecisionBlock } from "@/components/services/DecisionBlock";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { FaqSection } from "@/components/services/FaqSection";
import { ServiceClosingCta } from "@/components/services/ServiceClosingCta";

const page = servicePages["india-gtm-strategy"];

export const metadata: Metadata = {
  title: { absolute: page.meta.title },
  description: page.meta.description,
  alternates: { canonical: "/services/india-gtm-strategy" },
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

export default function IndiaGtmStrategyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <ServiceHero
        eyebrow={page.eyebrow}
        h1={page.h1}
        gradientWords={page.gradientWords}
        intro={
          page.introCrossLink
            ? [
                ...page.intro,
                <Fragment key="cross-link">
                  {page.introCrossLink.before}
                  <Link href={page.introCrossLink.href} className="underline underline-offset-4">
                    {page.introCrossLink.label}
                  </Link>
                  {page.introCrossLink.after}
                </Fragment>,
              ]
            : page.intro
        }
        ctaLabel={page.cta.label}
        image={page.heroImage}
      />
      {page.comparisonTable && <ComparisonTable {...page.comparisonTable} background="bg" />}
      {page.coverage && <CoverageGrid {...page.coverage} background="alt" />}
      {page.decision && <DecisionBlock {...page.decision} background="bg" />}
      {page.process && (
        <DecisionBlock heading={page.process.heading} body={[page.process.body]} background="alt" />
      )}
      {page.example && <DecisionBlock heading={page.example.heading} body={page.example.body} background="bg" />}

      <FaqSection faqs={page.faqs} intro={page.faqIntro} heading={page.faqHeading} />
      {page.related && <RelatedLinks links={page.related} />}
      <ServiceClosingCta {...page.cta} />
    </>
  );
}
