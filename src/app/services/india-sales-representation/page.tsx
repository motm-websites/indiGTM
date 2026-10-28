import type { Metadata } from "next";
import { servicePages } from "@/content/services";
import { MarketEntryHero } from "@/components/services/MarketEntryHero";
import { RepRoles } from "@/components/services/RepRoles";
import { FitCheck } from "@/components/services/FitCheck";
import { DecisionBlock } from "@/components/services/DecisionBlock";
import { JourneySteps } from "@/components/services/JourneySteps";
import { ExploreServices } from "@/components/services/ExploreServices";
import { FaqSection } from "@/components/services/FaqSection";
import { ServiceClosingCta } from "@/components/services/ServiceClosingCta";

const page = servicePages["india-sales-representation"];

export const metadata: Metadata = {
  title: { absolute: page.meta.title },
  description: page.meta.description,
  alternates: { canonical: "/services/india-sales-representation" },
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

export default function IndiaSalesRepresentationPage() {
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
        trustPoints={["No entity needed", "Local presence in India", "You keep control of strategy"]}
        badge={{ title: "Your team on the ground", sub: "without hiring or registering" }}
        stagesLabel="What we do for you"
        stages={["Meetings", "Lead follow-up", "Distributor support", "Pipeline tracking"]}
      />
      {page.coverage && <RepRoles heading={page.coverage.heading} items={page.coverage.items} background="alt" />}
      {page.timeline && <JourneySteps {...page.timeline} background="bg" />}
      {page.decision && <FitCheck heading={page.decision.heading} body={page.decision.body} background="alt" />}
      {page.process && (
        <DecisionBlock heading={page.process.heading} body={[page.process.body]} background="alt" />
      )}
      {page.example && <DecisionBlock heading={page.example.heading} body={page.example.body} background="bg" />}

      <FaqSection faqs={page.faqs} intro={page.faqIntro} heading={page.faqHeading} variant="dark" />
      {page.related && <ExploreServices links={page.related} heading="Services that pair well with representation" />}
      <ServiceClosingCta {...page.cta} />
    </>
  );
}
