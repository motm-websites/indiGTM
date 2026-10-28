import type { Metadata } from "next";
import { servicePages } from "@/content/services";
import { MarketEntryHero } from "@/components/services/MarketEntryHero";
import { MapPinned, PhoneCall, Scale, ShieldCheck } from "lucide-react";
import { GtmPlanContents } from "@/components/services/GtmPlanContents";
import { ShortlistProfile } from "@/components/services/ShortlistProfile";
import { ChannelMix } from "@/components/services/ChannelMix";
import { VettingChecklist } from "@/components/services/VettingChecklist";
import { ShortlistFunnel } from "@/components/services/ShortlistFunnel";
import { PartnerIdentification } from "@/components/services/PartnerIdentification";
import { JourneySteps } from "@/components/services/JourneySteps";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { DistributorReview } from "@/components/services/DistributorReview";
import { FaqSection } from "@/components/services/FaqSection";
import { ServiceClosingCta } from "@/components/services/ServiceClosingCta";

const page = servicePages["distributor-development"];

export const metadata: Metadata = {
  title: { absolute: page.meta.title },
  description: page.meta.description,
  alternates: { canonical: "/services/distributor-development" },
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

export default function DistributorDevelopmentPage() {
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
        trustPoints={["Vetted, not just listed", "5–15 candidates per region", "Meetings set up for you"]}
        badge={{ title: "Partners who can sell", sub: "not just a contact list" }}
        stagesLabel="How the search works"
        stages={["Brief", "Map", "Qualify", "Shortlist", "Meet"]}
      />
      {page.coverage && (
        <GtmPlanContents
          heading={page.coverage.heading}
          items={page.coverage.items}
          eyebrow="What's included"
          badgeText="deliverables, from first map to chosen partner"
          groups={[
            { label: "Map & shortlist", Icon: MapPinned },
            { label: "Assess fit", Icon: Scale },
            { label: "Outreach & meetings", Icon: PhoneCall },
            { label: "Verify & onboard", Icon: ShieldCheck },
          ]}
          background="alt"
        />
      )}
      {page.decision && <PartnerIdentification heading={page.decision.heading} body={page.decision.body} background="bg" />}
      {page.process && <ShortlistFunnel heading={page.process.heading} body={page.process.body} background="alt" />}
      {page.editorial && <VettingChecklist {...page.editorial} background="bg" />}
      {page.example && <ChannelMix heading={page.example.heading} body={page.example.body} background="alt" />}
      {page.comparisonTable && <ShortlistProfile {...page.comparisonTable} background="bg" />}
      {page.timeline && <JourneySteps {...page.timeline} background="alt" />}
      {page.followUp && <DistributorReview heading={page.followUp.heading} body={page.followUp.body} background="bg" />}

      <FaqSection faqs={page.faqs} intro={page.faqIntro} heading={page.faqHeading} variant="dark" />
      {page.related && <RelatedLinks links={page.related} />}
      <ServiceClosingCta {...page.cta} />
    </>
  );
}
