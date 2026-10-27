import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustStrip } from "@/components/home/TrustStrip";
import { ProblemSection } from "@/components/home/ProblemSection";
import { PillarsSection } from "@/components/home/PillarsSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { InternationalReachSection } from "@/components/home/InternationalReachSection";
import { WhyIndiGTMSection } from "@/components/home/WhyIndiGTMSection";
import { ProofSection } from "@/components/home/ProofSection";
import { AssessmentSection } from "@/components/home/AssessmentSection";
import { ResourcesTeaserSection } from "@/components/home/ResourcesTeaser";
import { ClosingCtaSection } from "@/components/home/ClosingCta";
import { WhoWeHelpSection } from "@/components/home/WhoWeHelpSection";
import { StartingPointsSection } from "@/components/home/StartingPointsSection";
import { homepageMeta } from "@/content/homepage";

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
      <WhoWeHelpSection />
      <ProblemSection />
      <PillarsSection />
      <ProcessSection />
      <StartingPointsSection />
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
