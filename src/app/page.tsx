import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustStrip } from "@/components/home/TrustStrip";
import { WhyIndiaSection } from "@/components/home/WhyIndiaSection";
import { ProblemSection } from "@/components/home/ProblemSection";
import { PillarsSection } from "@/components/home/PillarsSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { InternationalReachSection } from "@/components/home/InternationalReachSection";
import { WhyIndiGTMSection } from "@/components/home/WhyIndiGTMSection";
import { ProofSection } from "@/components/home/ProofSection";
import { AssessmentSection } from "@/components/home/AssessmentSection";
import { HowWeWorkSection } from "@/components/home/HowWeWorkSection";
import { ClosingCtaSection } from "@/components/home/ClosingCta";
import { StartingPointsSection } from "@/components/home/StartingPointsSection";
import { HomeFaqSection } from "@/components/home/HomeFaqSection";
import { homepageFaqs, homepageMeta, pillarsOverview } from "@/content/homepage";
import { contactInfo, siteConfig } from "@/content/site";

const SITE_URL = "https://indigtm.com";

export const metadata: Metadata = {
  title: { absolute: homepageMeta.title },
  description: homepageMeta.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.name,
    title: homepageMeta.ogTitle,
    description: homepageMeta.ogDescription,
  },
  twitter: {
    card: "summary",
    title: homepageMeta.ogTitle,
    description: homepageMeta.ogDescription,
  },
};

const professionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.name,
  url: SITE_URL,
  description: homepageMeta.description,
  email: contactInfo.email,
  telephone: contactInfo.phones[0],
  address: {
    "@type": "PostalAddress",
    streetAddress: contactInfo.address,
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  areaServed: { "@type": "Country", name: "India" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "India market entry services",
    itemListElement: pillarsOverview.items.map((item) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: item.title, url: `${SITE_URL}${item.href}` },
    })),
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homepageFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <HeroSection />
      <TrustStrip />
      <WhyIndiaSection />
      <ProblemSection />
      <PillarsSection />
      <ProcessSection />
      <StartingPointsSection />
      <IndustriesSection />
      <InternationalReachSection />
      <WhyIndiGTMSection />
      <ProofSection />
      <AssessmentSection />
      <HowWeWorkSection />
      <HomeFaqSection />
      <ClosingCtaSection />
    </>
  );
}
