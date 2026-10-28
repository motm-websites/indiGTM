import type { Metadata } from "next";
import { withLinks } from "@/lib/inlineLinks";
import { notFound } from "next/navigation";
import { industries } from "@/content/site";
import { industryPages } from "@/content/industries";
import { IndustryHero } from "@/components/industries/IndustryHero";
import { MarketEntryHero } from "@/components/services/MarketEntryHero";
import { B2bOpportunity } from "@/components/industries/B2bOpportunity";
import { B2bBuyerEvaluation } from "@/components/industries/B2bBuyerEvaluation";
import { B2bFitQuestions } from "@/components/industries/B2bFitQuestions";
import { EngineeringOpportunity } from "@/components/industries/EngineeringOpportunity";
import { EngineeringBuyers } from "@/components/industries/EngineeringBuyers";
import { EngineeringCompetition } from "@/components/industries/EngineeringCompetition";
import { EngineeringRegulations } from "@/components/industries/EngineeringRegulations";
import { EngineeringRoutes } from "@/components/industries/EngineeringRoutes";
import { EngineeringHowWeHelp } from "@/components/industries/EngineeringHowWeHelp";
import { ReadinessChecklist } from "@/components/industries/ReadinessChecklist";
import { IndustrialOpportunity } from "@/components/industries/IndustrialOpportunity";
import { IndustrialBuyers } from "@/components/industries/IndustrialBuyers";
import { IndustrialCompetition } from "@/components/industries/IndustrialCompetition";
import { IndustrialRegulations } from "@/components/industries/IndustrialRegulations";
import { IndustrialDistribution } from "@/components/industries/IndustrialDistribution";
import { IndustrialHowWeHelp } from "@/components/industries/IndustrialHowWeHelp";
import { ManufacturingOpportunity } from "@/components/industries/ManufacturingOpportunity";
import { ManufacturingBuyers } from "@/components/industries/ManufacturingBuyers";
import { ManufacturingCompetition } from "@/components/industries/ManufacturingCompetition";
import { ManufacturingRegulations } from "@/components/industries/ManufacturingRegulations";
import { ManufacturingRoutes } from "@/components/industries/ManufacturingRoutes";
import { ManufacturingHowWeHelp } from "@/components/industries/ManufacturingHowWeHelp";
import { B2bApproaches, B2bAudience, B2bCompete, B2bHowWeHelp, B2bPriorities, B2bConnectedPath, B2bGtmImplications, B2bKeyQuestion, B2bRouteToMarket } from "@/components/industries/B2bSections";
import { DecisionBlock } from "@/components/services/DecisionBlock";
import { CoverageGrid } from "@/components/services/CoverageGrid";
import { FaqSection } from "@/components/services/FaqSection";
import { ServiceClosingCta } from "@/components/services/ServiceClosingCta";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { ExploreServices } from "@/components/services/ExploreServices";

// Industries listed here get photo cards for "Continue exploring"; others keep the plain link list.
const EXPLORE_HEADINGS: Record<string, string> = {
  engineering: "Services for engineering companies entering India",
  industrial: "Services for industrial companies entering India",
  manufacturing: "Services for manufacturers entering India",
};
import { IndustryStub } from "@/components/industries/IndustryStub";

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

// Industries listed here get the redesigned hero with their own highlights; others keep IndustryHero.
const HERO_EXTRAS: Record<string, Pick<React.ComponentProps<typeof MarketEntryHero>, "trustPoints" | "badge" | "stagesLabel" | "stages">> = {
  b2b: {
    trustPoints: ["Enterprise & SME buyers", "Built for multi-stakeholder deals", "Practical path to revenue"],
    badge: { title: "Buyers worth pursuing", sub: "not a copied global playbook" },
    stagesLabel: "How we help",
    stages: ["Opportunity", "Buyers", "Route to market", "Customers"],
  },
  engineering: {
    trustPoints: ["EPC, design & technical services", "Local partner identification", "Practical path to projects"],
    badge: { title: "Projects open to you", sub: "not every tender is worth chasing" },
    stagesLabel: "How we help",
    stages: ["Demand", "Buyers", "Entry model", "Partners", "Projects"],
  },
  industrial: {
    trustPoints: ["Plant & procurement buyers", "Capable local partners", "Support after the sale"],
    badge: { title: "More than product quality", sub: "availability, lead times & support" },
    stagesLabel: "How we help",
    stages: ["Segments", "Route to market", "Partners", "Customer demand"],
  },
  manufacturing: {
    trustPoints: ["Equipment, components & tech solutions", "Clear customer positioning", "Research to qualified opportunities"],
    badge: { title: "Where your capabilities fit", sub: "against local & global competitors" },
    stagesLabel: "How we help",
    stages: ["Fit", "Buyers", "Route to market", "Opportunities"],
  },
};

// Custom designs for specific prose sections, keyed by "slug:heading"; everything else uses the generic blocks.
type ProseOverride = React.ComponentType<{ heading: string; body: string[]; bullets?: string[]; bodyAfter?: string[]; background?: "bg" | "alt" }>;
const PROSE_OVERRIDES: Record<string, ProseOverride> = {
  "b2b:India's B2B Market Creates Opportunities for Global Companies": B2bOpportunity,
  "b2b:How B2B Buyers in India Evaluate Suppliers": B2bBuyerEvaluation,
  "b2b:How Global B2B Companies Can Compete in India": B2bCompete,
  "b2b:The Key Question": B2bKeyQuestion,
  "b2b:Choose the Right India B2B Route to Market": B2bRouteToMarket,
  "b2b:For Global B2B Companies That Want to Build Business in India": B2bAudience,
  "b2b:From India B2B Market Understanding to Customer Acquisition": B2bConnectedPath,
  "engineering:Where Engineering Companies Can Find Opportunity in India": EngineeringOpportunity,
  "engineering:How Engineering Buyers Evaluate Foreign Suppliers": EngineeringBuyers,
  "engineering:Competitive Landscape": EngineeringCompetition,
  "engineering:Regulations, Standards & Market Entry Considerations": EngineeringRegulations,
  "engineering:Choose the Right Route to Market for Engineering Projects": EngineeringRoutes,
  "engineering:How IndiGTM Helps": EngineeringHowWeHelp,
  "industrial:Where the industrial opportunity is": IndustrialOpportunity,
  "industrial:Who buys, and what they care about": IndustrialBuyers,
  "industrial:The competitive landscape": IndustrialCompetition,
  "industrial:Regulations, standards and entry considerations": IndustrialRegulations,
  "industrial:Why distribution, local stock and support matter": IndustrialDistribution,
  "industrial:How IndiGTM helps industrial companies": IndustrialHowWeHelp,
  "manufacturing:Where Manufacturing Opportunities Are Strongest": ManufacturingOpportunity,
  "manufacturing:How Indian Manufacturing Buyers Make Decisions": ManufacturingBuyers,
  "manufacturing:Competitive Landscape": ManufacturingCompetition,
  "manufacturing:Regulations, Standards & Market Entry Considerations": ManufacturingRegulations,
  "manufacturing:Select the Right Manufacturing Route to Market": ManufacturingRoutes,
  "manufacturing:How IndiGTM Helps": ManufacturingHowWeHelp,
};

// Same idea for bullet-list sections.
const BULLET_OVERRIDES: Record<string, typeof B2bGtmImplications> = {
  "b2b:What This Means for Your India GTM": B2bGtmImplications,
  "b2b:Common Approaches": B2bApproaches,
  "b2b:How IndiGTM Helps": B2bHowWeHelp,
  "b2b:Five Priorities for Entering the Market": B2bPriorities,
  "engineering:What You Should Have Before Entering": ReadinessChecklist,
  "industrial:What to have in place before you enter": ReadinessChecklist,
  "manufacturing:What You Should Have Before Entering": ReadinessChecklist,
  "manufacturing:What This Means for Your Approach": B2bGtmImplications,
  "b2b:You May Be a Good Fit If You Are Asking": B2bFitQuestions,
};

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = industries.find((i) => i.slug === slug);
  if (!industry) return {};

  const full = industryPages[slug];
  if (full) {
    return {
      title: { absolute: full.meta.title },
      description: full.meta.description,
      alternates: { canonical: `/industries/${slug}` },
    };
  }

  return {
    title: industry.name,
    description: `${industry.name} market entry guidance for foreign brands entering India — coming soon.`,
    alternates: { canonical: `/industries/${slug}` },
  };
}

export default async function IndustryPage({ params }: PageProps) {
  const { slug } = await params;
  const industry = industries.find((i) => i.slug === slug);
  if (!industry) notFound();

  const full = industryPages[slug];

  if (!full) {
    return <IndustryStub name={industry.name} note={industry.note} />;
  }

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
          eyebrow="Industries"
          h1={full.h1}
          gradientWords={full.gradientWords}
          intro={full.intro}
          ctaLabel={full.ctaLabel}
          image={full.heroImage}
          {...HERO_EXTRAS[slug]}
        />
      ) : (
        <IndustryHero
          eyebrow="Industries"
          h1={full.h1}
          gradientWords={full.gradientWords}
          intro={full.intro}
          ctaLabel={full.ctaLabel}
          image={full.heroImage}
        />
      )}


      {full.blocks.map((block, i) => {
        const background = i % 2 === 0 ? "alt" : "bg";
        if (block.type === "prose") {
          const Custom = PROSE_OVERRIDES[`${slug}:${block.heading}`];
          if (Custom)
            return (
              <Custom
                key={block.heading}
                heading={block.heading}
                body={block.body}
                bullets={block.bullets}
                bodyAfter={block.bodyAfter}
                background={background}
              />
            );
          return (
            <DecisionBlock
              key={block.heading}
              heading={block.heading}
              body={block.body.map(withLinks)}
              bullets={block.bullets}
              bodyAfter={block.bodyAfter?.map(withLinks)}
              background={background}
            />
          );
        }
        const CustomList = BULLET_OVERRIDES[`${slug}:${block.heading}`];
        if (CustomList)
          return <CustomList key={block.heading} heading={block.heading} intro={block.intro} items={block.items} background={background} />;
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
        heading={full.faqHeading}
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
