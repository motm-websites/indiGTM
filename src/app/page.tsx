import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustStrip } from "@/components/home/TrustStrip";
import { WhoCards } from "@/components/services/WhoCards";
import { ProblemSection } from "@/components/home/ProblemSection";
import { CoverageGrid } from "@/components/services/CoverageGrid";
import { ProcessSection } from "@/components/home/ProcessSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { InternationalReachSection } from "@/components/home/InternationalReachSection";
import { WhyIndiGTMSection } from "@/components/home/WhyIndiGTMSection";
import { ProofSection } from "@/components/home/ProofSection";
import { AssessmentSection } from "@/components/home/AssessmentSection";
import { ResourcesTeaserSection } from "@/components/home/ResourcesTeaser";
import { ClosingCtaSection } from "@/components/home/ClosingCta";
import { homepageMeta, whoWeHelp, problemQuestions, pillarsOverview, engagementOptions } from "@/content/homepage";

export const metadata: Metadata = {
  title: { absolute: homepageMeta.title },
  description: homepageMeta.description,
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <WhoCards heading={whoWeHelp.heading} intro={whoWeHelp.intro} items={whoWeHelp.items} variant="for" background="bg" />
      <ProblemSection />
      <WhoCards
        heading={problemQuestions.heading}
        intro={problemQuestions.intro}
        items={problemQuestions.items}
        variant="for"
        background="bg"
      />
      <CoverageGrid
        id="services"
        heading={pillarsOverview.heading}
        intro={pillarsOverview.intro}
        items={pillarsOverview.items}
        background="alt"
      />
      <ProcessSection />
      <CoverageGrid
        heading={engagementOptions.heading}
        intro={engagementOptions.intro}
        items={engagementOptions.items}
        background="alt"
      />
      <IndustriesSection />
      <InternationalReachSection />
      <WhyIndiGTMSection />
      <ProofSection />
      <AssessmentSection />
      <ResourcesTeaserSection />
      <ClosingCtaSection />
    </>
  );
}
