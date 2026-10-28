import type { Metadata } from "next";
import { servicePages } from "@/content/services";
import { MarketEntryHero } from "@/components/services/MarketEntryHero";
import { DecisionBlock } from "@/components/services/DecisionBlock";
import { ResearchDeliverables } from "@/components/services/ResearchDeliverables";
import { ResearchScope } from "@/components/services/ResearchScope";
import { ExploreServices } from "@/components/services/ExploreServices";
import { FaqSection } from "@/components/services/FaqSection";
import { ServiceClosingCta } from "@/components/services/ServiceClosingCta";

const page = servicePages["market-research"];

export const metadata: Metadata = {
  title: { absolute: page.meta.title },
  description: page.meta.description,
  alternates: { canonical: "/services/market-research" },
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

export default function MarketResearchPage() {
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
        trustPoints={["Built around your product", "Real buyer conversations", "Decision-ready findings"]}
        badge={{ title: "Evidence, not guesswork", sub: "built around your buyers" }}
        stagesLabel="What we research"
        stages={["Market size", "Segments", "Competitors", "Buyers", "Opportunity"]}
      />
      {page.coverage && <ResearchScope {...page.coverage} />}
      {page.decision && <ResearchDeliverables {...page.decision} background="bg" />}
      {page.process && (
        <DecisionBlock heading={page.process.heading} body={[page.process.body]} background="alt" />
      )}
      {page.example && <DecisionBlock heading={page.example.heading} body={page.example.body} background="bg" />}

      <FaqSection faqs={page.faqs} intro={page.faqIntro} heading={page.faqHeading} variant="dark" />
      {page.related && <ExploreServices links={page.related} heading="Where to go after the research" />}
      <ServiceClosingCta {...page.cta} />
    </>
  );
}
