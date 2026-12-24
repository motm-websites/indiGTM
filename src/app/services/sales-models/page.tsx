import type { Metadata } from "next";
import { servicePages } from "@/content/services";
import { MarketEntryHero } from "@/components/services/MarketEntryHero";
import { ModelSettles } from "@/components/services/ModelSettles";
import { ModelsGrid } from "@/components/services/ModelsGrid";
import { ModelDecision } from "@/components/services/ModelDecision";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { FaqSection } from "@/components/services/FaqSection";
import { ServiceClosingCta } from "@/components/services/ServiceClosingCta";

const page = servicePages["sales-models"];

export const metadata: Metadata = {
  title: { absolute: page.meta.title },
  description: page.meta.description,
  alternates: { canonical: "/services/sales-models" },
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

export default function SalesModelsPage() {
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
        trustPoints={["All four models scored", "No default answer", "Reasoning you can defend"]}
        badge={{ title: "A model with a rationale", sub: "not just a default" }}
        stagesLabel="How we help you decide"
        stages={["Constraints", "Score", "Recommend", "Sequence"]}
      />
      <ModelSettles />
      {page.models && <ModelsGrid {...page.models} />}
      <ModelDecision />
      <FaqSection faqs={page.faqs} intro={page.faqIntro} />
      {page.related && <RelatedLinks links={page.related} />}
      <ServiceClosingCta {...page.cta} />
    </>
  );
}
