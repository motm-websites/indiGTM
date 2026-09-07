import type { Metadata } from "next";
import { servicePages } from "@/content/services";
import { ServiceHero } from "@/components/services/ServiceHero";
import { ModelsGrid } from "@/components/services/ModelsGrid";
import { DecisionBlock } from "@/components/services/DecisionBlock";
import { FaqSection } from "@/components/services/FaqSection";
import { ServiceProof } from "@/components/services/ServiceProof";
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

      <ServiceHero
        eyebrow={page.eyebrow}
        h1={page.h1}
        gradientWords={page.gradientWords}
        intro={page.intro}
        ctaLabel={page.cta.label}
        image={page.heroImage}
      />
      {page.models && <ModelsGrid {...page.models} />}
      {page.decision && <DecisionBlock {...page.decision} />}
      <FaqSection faqs={page.faqs} intro={page.faqIntro} />
      <ServiceProof {...page.proof} />
      <ServiceClosingCta {...page.cta} closingNote={page.closingNote} />
    </>
  );
}
