import type { Metadata } from "next";
import { servicePages } from "@/content/services";
import { MarketEntryHero } from "@/components/services/MarketEntryHero";
import { AcquisitionEngine } from "@/components/services/AcquisitionEngine";
import { ExploreServices } from "@/components/services/ExploreServices";
import { Building2, ClipboardList, Factory, Handshake, MapPin, Radar, Wallet, Wrench } from "lucide-react";
import { IcpSegmentation } from "@/components/services/IcpSegmentation";
import { OutboundFlow } from "@/components/services/OutboundFlow";
import { PipelineMetrics } from "@/components/services/PipelineMetrics";
import { FaqSection } from "@/components/services/FaqSection";
import { ServiceClosingCta } from "@/components/services/ServiceClosingCta";

const page = servicePages["india-customer-acquisition"];

export const metadata: Metadata = {
  title: { absolute: page.meta.title },
  // Search-snippet length; page.meta.description also feeds the Service schema and service cards.
  description:
    "Identify, reach, and convert target accounts in India with ICP-based selection, decision-maker research, outbound, qualified meetings, and pipeline development.",
  alternates: { canonical: "/services/india-customer-acquisition" },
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

export default function IndiaCustomerAcquisitionPage() {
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
        trustPoints={["ICP-based account selection", "India-specific outreach", "Reported on pipeline, not activity"]}
        badge={{ title: "Qualified meetings", sub: "not just more emails" }}
        stagesLabel="How we build pipeline"
        stages={["Accounts", "Decision-makers", "Outreach", "Meetings", "Pipeline"]}
      />
      {page.coverage && <AcquisitionEngine heading={page.coverage.heading} items={page.coverage.items} background="alt" />}
      {page.decision && (
        <IcpSegmentation
          heading={page.decision.heading}
          body={page.decision.body}
          eyebrow="Who we reach"
          panels={[
            {
              step: "Identify",
              title: "Target accounts",
              noteLabel: "Quality check",
              criteria: [
                { label: "Industry", Icon: Factory },
                { label: "Region", Icon: MapPin },
                { label: "Company size", Icon: Building2 },
                { label: "Buying signals", Icon: Radar },
              ],
            },
            {
              step: "Research",
              title: "Decision-makers",
              noteLabel: "Who we map",
              criteria: [
                { label: "Technical evaluators", Icon: Wrench },
                { label: "Economic buyers", Icon: Wallet },
                { label: "Procurement", Icon: ClipboardList },
                { label: "Local agents", Icon: Handshake },
              ],
            },
          ]}
          background="bg"
        />
      )}
      {page.process && <OutboundFlow heading={page.process.heading} body={page.process.body} background="alt" />}
      {page.example && <PipelineMetrics heading={page.example.heading} body={page.example.body} background="bg" />}

      <FaqSection faqs={page.faqs} intro={page.faqIntro} variant="dark" />
      {page.related && <ExploreServices links={page.related} heading="Build out your India sales motion" />}
      <ServiceClosingCta {...page.cta} />
    </>
  );
}
