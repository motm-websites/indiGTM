import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { SecondaryButton } from "@/components/ui/SecondaryButton";
import { industries } from "@/content/site";
import { industriesSection } from "@/content/homepage";
import { industryPages } from "@/content/industries";

export function IndustriesSection() {
  return (
    <section className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="eyebrow mb-4">{industriesSection.eyebrow}</p>
          <MaskedHeading
            text={industriesSection.heading}
            as="h2"
            className="mb-6 text-3xl font-bold sm:text-4xl"
            gradientWords={["Markets"]}
          />
          <p className="text-lg text-[var(--color-body)]">{industriesSection.intro}</p>
        </div>

        <StaggerReveal className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry, i) => {
            const image = industryPages[industry.slug]?.heroImage;
            return (
              <StaggerItem key={industry.slug} index={i}>
                <Link href={`/industries/${industry.slug}`} className="premium-card group flex h-full flex-col">
                  {image && (
                    <div className="relative aspect-[16/10] overflow-hidden rounded-t-[calc(1.25rem-1px)]">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 1024px) 272px, (min-width: 640px) 50vw, 100vw"
                        className="premium-card-image object-cover object-center"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="mb-2 text-lg font-semibold text-[var(--color-heading)]">{industry.name}</h3>
                    <p className="text-sm text-[var(--color-body)]">{industry.note}</p>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerReveal>

        <div className="mt-10 flex justify-center">
          <SecondaryButton href="/industries">
            View all industries
            <ArrowRight className="h-4 w-4" />
          </SecondaryButton>
        </div>
      </div>
    </section>
  );
}
