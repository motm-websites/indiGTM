import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustStrip } from "@/components/home/TrustStrip";
import { ProblemSection } from "@/components/home/ProblemSection";
import { PillarsOverview } from "@/components/home/PillarsOverview";
import { ProcessSection } from "@/components/home/ProcessSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { WhyIndiGTMSection } from "@/components/home/WhyIndiGTMSection";
import { ResourcesTeaserSection } from "@/components/home/ResourcesTeaser";
import { ClosingCtaSection } from "@/components/home/ClosingCta";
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
      <ProblemSection />
      <PillarsOverview />
      <ProcessSection />
      <IndustriesSection />
      <WhyIndiGTMSection />
      <ResourcesTeaserSection />
      <ClosingCtaSection />
    </>
  );
}
