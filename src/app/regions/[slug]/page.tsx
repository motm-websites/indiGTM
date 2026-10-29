import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { regions } from "@/content/site";
import { regionPages, type RegionSub } from "@/content/countries";
import { IndustryHero } from "@/components/industries/IndustryHero";
import { MarketEntryHero } from "@/components/services/MarketEntryHero";
import { CommonMistakes } from "@/components/services/CommonMistakes";
import { DecisionBlock } from "@/components/services/DecisionBlock";
import { CoverageGrid } from "@/components/services/CoverageGrid";
import { FaqSection } from "@/components/services/FaqSection";
import { ServiceClosingCta } from "@/components/services/ServiceClosingCta";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { ExploreServices } from "@/components/services/ExploreServices";

// Regions listed here get the photo-card "Continue exploring" (same as industries pages).
const EXPLORE_HEADINGS: Record<string, string> = {
  "north-america": "Plan the rest of your India entry",
  europe: "Plan the rest of your India entry",
  "asia-pacific": "Plan the rest of your India entry",
  "middle-east": "Plan the rest of your India entry",
};
import { B2bHowWeHelp, B2bConnectedPath, B2bApproaches, B2bGtmImplications, EuropeCompete, AsiaPacificModelChoice, AsiaPacificCompete, MiddleEastModelChoice, MergedSub, ActionGrid, ModelChoiceBody } from "@/components/industries/B2bSections";
import { EuropeFamiliarity } from "@/components/industries/NorthAmericaFamiliarity";
import { NorthAmericaCanada, EuropeFranceItaly, EuropeUk, EuropeGermany, AsiaPacificAusSg, AsiaPacificKorea, AsiaPacificJapan, MiddleEastSaudi, MiddleEastUae } from "@/components/industries/NorthAmericaCanada";
import { NorthAmericaUsa } from "@/components/industries/NorthAmericaUsa";
import { NorthAmericaOpportunity } from "@/components/industries/NorthAmericaOpportunity";
import { NorthAmericaWhyIndia, AsiaPacificWhyIndia } from "@/components/industries/NorthAmericaWhyIndia";
import { EuropeChannelMatch } from "@/components/industries/EuropeChannelMatch";
import { EuropeWhyIndia, MiddleEastWhyIndia } from "@/components/industries/EuropeWhyIndia";
import { EuropeBuyerProfiles, AsiaPacificBuyerExpectations } from "@/components/industries/EuropeBuyerProfiles";
import { AsiaPacificMomentum } from "@/components/industries/AsiaPacificMomentum";
import { MiddleEastOneMarket } from "@/components/industries/MiddleEastOneMarket";
import { NorthAmericaBuyerEvaluation, MiddleEastCounterparties } from "@/components/industries/B2bBuyerEvaluation";

// Regions listed here get the richer hero (same as industries pages); wording restates the page intro.
const HERO_EXTRAS: Record<string, Pick<React.ComponentProps<typeof MarketEntryHero>, "badge" | "stagesLabel" | "stages">> = {
  "north-america": {
    badge: { title: "India revenue", sub: "not just home-market reputation" },
    stagesLabel: "How we help",
    stages: ["Adapt the offer", "Segments", "GTM strategy", "Route to market", "Relationships"],
  },
  europe: {
    badge: { title: "Credibility opens doors", sub: "it does not close deals" },
    stagesLabel: "How we help",
    stages: ["Buyers", "Pricing", "Competition", "Channels", "Service", "Customers"],
  },
  "asia-pacific": {
    badge: { title: "Proximity helps", sub: "an India-specific strategy still matters" },
    stagesLabel: "How we help",
    stages: ["Market", "Buyers & competitors", "Route to market", "Relationships", "Opportunities"],
  },
  "middle-east": {
    badge: { title: "Not one market-entry story", sub: "the structure follows the opportunity" },
    stagesLabel: "How we help",
    stages: ["Opportunity", "Counterparties", "Route to market", "Partnerships", "Commercial activity"],
  },
};

type ProseOverride = React.ComponentType<{ heading: string; body: string[]; background?: "bg" | "alt"; footer?: React.ReactNode }>;
type BulletOverride = React.ComponentType<React.ComponentProps<typeof B2bHowWeHelp>>;

// Merged-in former sections (block.sub), keyed "slug:sub heading": how each renders inside its host section.
const SUB_RENDERERS: Record<string, (sub: RegionSub) => React.ReactNode> = {
  "north-america:What This Means for Your Approach": (sub) => (
    <MergedSub heading={sub.heading} body={sub.body} placement="footer">
      <ActionGrid items={sub.items ?? []} />
    </MergedSub>
  ),
  "north-america:Direct, Partner-Led, or Hybrid?": (sub) => (
    <MergedSub heading={sub.heading}>
      <ModelChoiceBody body={sub.body ?? []} />
    </MergedSub>
  ),
  "north-america:From North American Market Strength to India Pipeline": (sub) => <MergedSub heading={sub.heading} body={sub.body} />,
};

// Redesigned sections, keyed "slug:heading" (same pattern as industries pages).
const PROSE_OVERRIDES: Record<string, ProseOverride> = {
  "north-america:Why India for North American Companies?": NorthAmericaWhyIndia,
  "europe:Turn European Engineering or Services Strength Into India Pipeline": B2bConnectedPath,
  "asia-pacific:From Asia Pacific Market Strength to India Commercial Execution": B2bConnectedPath,
  "middle-east:Turn Middle East → India Relationships Into a Structured GTM": B2bConnectedPath,
  "middle-east:Choose the Structure That Fits the Opportunity": MiddleEastModelChoice,
  "middle-east:The Biggest Mistake Is Treating the Region as One Market": MiddleEastOneMarket,
  "middle-east:Why India, Why Now": MiddleEastWhyIndia,
  "middle-east:UAE → India": MiddleEastUae,
  "middle-east:Saudi Arabia → India": MiddleEastSaudi,
  "middle-east:India Entry Can Involve More Than a Traditional Buyer": MiddleEastCounterparties,
  "asia-pacific:Choose a Partner Model Based on Product and Customer Needs": AsiaPacificModelChoice,
  "asia-pacific:The Biggest Risk: Losing Momentum": AsiaPacificMomentum,
  "asia-pacific:Quality Alone Is Not Enough": AsiaPacificCompete,
  "asia-pacific:What Indian Buyers Expect From Asia Pacific Suppliers": AsiaPacificBuyerExpectations,
  "asia-pacific:Why India for Asia Pacific Companies?": AsiaPacificWhyIndia,
  "asia-pacific:Japan → India: Leverage Established Trust — Without Losing Commercial Speed": AsiaPacificJapan,
  "asia-pacific:South Korea → India: Combine Commercial Agility With Strong Local Support": AsiaPacificKorea,
  "asia-pacific:Australia & Singapore → India: Use Regional Proximity to Build Hands-On Market Access": AsiaPacificAusSg,
  "europe:Match the Channel Model to the Product and Service Requirement": EuropeChannelMatch,
  "europe:Make the European Value Premium Easy to Understand": EuropeCompete,
  "europe:Trade & Existing Market Presence": EuropeFamiliarity,
  "europe:Why India for European Companies?": EuropeWhyIndia,
  "europe:How Indian Buyers Evaluate European Suppliers": EuropeBuyerProfiles,
  "europe:France & Italy → India: Bring Precision, Design, and Technical Expertise to the Right Indian Buyers": EuropeFranceItaly,
  "europe:Germany → India: Use German Engineering Strength While Building Local Commercial Confidence": EuropeGermany,
  "europe:UK → India: Turn Business Familiarity Into Commercial Momentum": EuropeUk,
  "north-america:USA → India: Turn US Technology and Expertise Into India-Relevant Value": NorthAmericaUsa,
  "north-america:Canada → India: Build Credibility Where Canadian Expertise Fits India's Priorities": NorthAmericaCanada,
  "north-america:How Indian Buyers Evaluate North American Suppliers": NorthAmericaBuyerEvaluation,
};

// CommonMistakes takes plain strings; "Title. Description" keeps its title/detail split.
const RegionMistakes: BulletOverride = ({ heading, intro, items, background }) => (
  <CommonMistakes heading={heading} body={intro ? [intro] : []} bullets={items.map((i) => (i.description ? `${i.title} ${i.description}` : i.title))} background={background} />
);

const BULLET_OVERRIDES: Record<string, BulletOverride> = {
  "north-america:Common Entry Challenges": RegionMistakes,
  "europe:Common Entry Challenges": RegionMistakes,
  "north-america:How IndiGTM Helps": B2bHowWeHelp,
  "europe:How IndiGTM Helps": B2bHowWeHelp,
  "asia-pacific:How IndiGTM Helps": B2bHowWeHelp,
  "middle-east:How IndiGTM Helps": B2bHowWeHelp,
  "north-america:Route to Market Options": B2bApproaches,
  "europe:Route to Market Options": B2bApproaches,
  "asia-pacific:Route to Market Options": B2bApproaches,
  "europe:What This Means for Your Approach": B2bGtmImplications,
  "asia-pacific:What This Means for Your Approach": B2bGtmImplications,
  "middle-east:What This Means for Your Approach": B2bGtmImplications,
  "north-america:Where North American Companies Can Find Opportunity": NorthAmericaOpportunity,
  "europe:Where European Companies Can Find Opportunity": NorthAmericaOpportunity,
};

export function generateStaticParams() {
  return regions.map((region) => ({ slug: region.slug }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const full = regionPages[slug];
  if (!full) return {};

  return {
    title: { absolute: full.meta.title },
    description: full.meta.description,
    alternates: { canonical: `/regions/${slug}` },
  };
}

export default async function RegionPage({ params }: PageProps) {
  const { slug } = await params;
  const region = regions.find((r) => r.slug === slug);
  const full = regionPages[slug];
  if (!region || !full) notFound();

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: full.h1,
    name: full.h1,
    description: full.meta.description,
    provider: { "@type": "Organization", name: "IndiGTM" },
    areaServed: "IN",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: full.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {HERO_EXTRAS[slug] ? (
        <MarketEntryHero
          eyebrow="Regions"
          h1={full.h1}
          gradientWords={full.gradientWords ?? []}
          intro={full.intro}
          ctaLabel={full.ctaLabel}
          image={full.heroImage}
          trustPoints={full.heroChips?.map((c) => c.value)}
          {...HERO_EXTRAS[slug]}
        />
      ) : (
        <IndustryHero
          eyebrow="Regions"
          h1={full.h1}
          gradientWords={full.gradientWords}
          intro={full.intro}
          ctaLabel={full.ctaLabel}
          image={full.heroImage}
          chips={full.heroChips}
        />
      )}

      {full.blocks.map((block, i) => {
        const background = i % 2 === 0 ? "alt" : "bg";
        // shortcut: a sub only renders inside an override that has a lead/footer slot; give the fallbacks one if a plain section ever gets a sub.
        const sub = block.sub && SUB_RENDERERS[`${slug}:${block.sub.heading}`]?.(block.sub);
        if (block.type === "prose") {
          const ProseOverride = PROSE_OVERRIDES[`${slug}:${block.heading}`];
          if (ProseOverride) return <ProseOverride key={block.heading} heading={block.heading} body={block.body} background={background} footer={sub} />;
          return <DecisionBlock key={block.heading} heading={block.heading} body={block.body} background={background} />;
        }
        const Override = BULLET_OVERRIDES[`${slug}:${block.heading}`];
        if (Override) {
          return <Override key={block.heading} heading={block.heading} intro={block.intro} items={block.items} background={background} lead={sub} />;
        }
        return (
          <CoverageGrid
            key={block.heading}
            heading={block.heading}
            intro={block.intro}
            items={block.items}
            background={background}
          />
        );
      })}

      <FaqSection
        faqs={full.faqs}
        intro={full.faqIntro}
        variant="dark"
      />

      {EXPLORE_HEADINGS[slug] ? (
        <ExploreServices links={full.related} heading={EXPLORE_HEADINGS[slug]} />
      ) : (
        <RelatedLinks links={full.related} />
      )}

      <ServiceClosingCta
        heading={full.finalCta.heading}
        supporting={full.finalCta.supporting}
        label={full.finalCta.label}
      />
    </>
  );
}
