import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { servicePages } from "@/content/services";
import { MarketEntryHero } from "@/components/services/MarketEntryHero";
import { ChoiceCompare } from "@/components/services/ChoiceCompare";
import { GtmLaunchPlan } from "@/components/services/GtmLaunchPlan";
import { BuyerPositioning } from "@/components/services/BuyerPositioning";
import { IcpSegmentation } from "@/components/services/IcpSegmentation";
import { GtmPlanContents } from "@/components/services/GtmPlanContents";
import { ExploreServices } from "@/components/services/ExploreServices";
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

      <MarketEntryHero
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
        trustPoints={["Built for Indian buyers", "Sales & channel plan, not a deck", "90-day launch plan"]}
        badge={{ title: "Built for how India buys", sub: "not a copied global playbook" }}
        stagesLabel="What your plan covers"
        stages={["ICP", "Personas", "Positioning", "Channels", "90-day launch"]}
      />
      {page.comparisonTable && (
        <ChoiceCompare {...page.comparisonTable} current={1} hrefs={["/services/market-entry-strategy"]} background="bg" />
      )}
      {page.coverage && <GtmPlanContents heading={page.coverage.heading} items={page.coverage.items} background="alt" />}
      {page.decision && <IcpSegmentation heading={page.decision.heading} body={page.decision.body} background="bg" />}
      {page.process && (
        <BuyerPositioning heading={page.process.heading} body={page.process.body} background="alt" />
      )}
      {page.example && <GtmLaunchPlan heading={page.example.heading} body={page.example.body} background="bg" />}

      <FaqSection faqs={page.faqs} intro={page.faqIntro} heading={page.faqHeading} variant="dark" />
      {page.related && <ExploreServices links={page.related} heading="Turn your GTM plan into pipeline" />}
      <ServiceClosingCta {...page.cta} />
    </>
  );
}
