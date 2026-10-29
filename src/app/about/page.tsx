import type { Metadata } from "next";
import { aboutMeta, aboutHero, differentiators, whatWeWontDo, aboutClosingCta } from "@/content/about";
import { AboutHero } from "@/components/about/AboutHero";
import { ApproachEditorial } from "@/components/about/ApproachEditorial";
import { DifferentiatorCards } from "@/components/about/DifferentiatorCards";
import { AboutClosingCta } from "@/components/about/AboutClosingCta";

export const metadata: Metadata = {
  title: { absolute: aboutMeta.title },
  description: aboutMeta.description,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero
        eyebrow={aboutHero.eyebrow}
        h1={aboutHero.h1}
        gradientWords={aboutHero.gradientWords}
        intro={aboutHero.opening}
        ctaLabel={aboutHero.ctaLabel}
      />

      <DifferentiatorCards heading={differentiators.heading} items={differentiators.items} />

      <ApproachEditorial {...whatWeWontDo} />

      <AboutClosingCta {...aboutClosingCta} />
    </>
  );
}
