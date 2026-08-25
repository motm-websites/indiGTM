import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Car,
  Factory,
  Bot,
  Zap,
  Layers,
  HardHat,
  type LucideIcon,
} from "lucide-react";
import { industries } from "@/content/site";
import { hubMeta, hubIntro, fullIndustrySlugs } from "@/content/industries";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { DriftingOrbs } from "@/components/effects/DriftingOrbs";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { ContactCategoryCard } from "@/components/industries/ContactCategoryCard";

export const metadata: Metadata = {
  title: { absolute: hubMeta.title },
  description: hubMeta.description,
  alternates: { canonical: "/industries" },
};

const iconMap: Record<string, LucideIcon> = {
  "automotive-auto-components": Car,
  "industrial-equipment": Factory,
  fmcg: Bot,
  "healthcare-medical-devices": Zap,
  "building-materials": Layers,
  "specialty-chemicals": HardHat,
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: hubMeta.title,
  description: hubMeta.description,
  url: "https://www.indigtm.com/industries",
};

export default function IndustriesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />

      <section className="relative overflow-hidden px-6 py-28">
        <DriftingOrbs />
        <div className="relative z-10 mx-auto max-w-5xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="eyebrow mb-4">Industries</p>
            <MaskedHeading
              text="India Market Entry Guidance, by Category"
              as="h1"
              className="mb-6 text-4xl font-bold sm:text-5xl"
              gradientWords={["Category"]}
            />
            <p className="text-lg text-[var(--color-body)]">{hubIntro}</p>
          </div>

          <StaggerReveal className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, i) => {
              const Icon = iconMap[industry.slug] ?? Car;
              const isFull = fullIndustrySlugs.includes(industry.slug);
              return (
                <StaggerItem key={industry.slug} index={i}>
                  <Link href={`/industries/${industry.slug}`} className="premium-card group flex h-full flex-col p-7">
                    <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-bg)]">
                      <Icon className="h-5 w-5 text-[var(--color-accent-solid)]" strokeWidth={1.75} />
                    </span>
                    <h2 className="mb-2 text-lg font-semibold text-[var(--color-heading)]">{industry.name}</h2>
                    <p className="mb-6 flex-1 text-sm text-[var(--color-body)]">{industry.note}</p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent-solid)]">
                      {isFull ? "View industry guide" : "Guide coming — talk to us"}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}

            <StaggerItem index={industries.length}>
              <ContactCategoryCard />
            </StaggerItem>
          </StaggerReveal>
        </div>
      </section>
    </>
  );
}
