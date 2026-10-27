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
    <section className="relative overflow-hidden px-6 py-28">
      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <div>
            <p className="eyebrow mb-4">{industriesSection.eyebrow}</p>
            <MaskedHeading
              text={industriesSection.heading}
              as="h2"
              className="text-3xl font-bold sm:text-4xl"
              gradientWords={["Markets"]}
            />
            <p className="mt-6 text-lg text-[var(--color-body)]">{industriesSection.intro}</p>
          </div>
        </div>

        <StaggerReveal className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry, i) => {
            const image = industryPages[industry.slug]?.heroImage;
            return (
              <StaggerItem key={industry.slug} index={i}>
                <Link
                  href={`/industries/${industry.slug}`}
                  className="group relative flex aspect-[3/4] h-full flex-col justify-end overflow-hidden rounded-[1.25rem] bg-[var(--color-dark)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-solid)] focus-visible:ring-offset-2 sm:aspect-[4/5] lg:aspect-[3/4.4]"
                >
                  {image && (
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-center motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-105"
                    />
                  )}
                  {/* Dark fade keeps white text readable on any photo. */}
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/10" />

                  <span className="absolute left-5 top-5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-[0.15em] text-white backdrop-blur-sm">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[var(--color-accent-solid)] motion-safe:transition-colors group-hover:bg-[var(--color-accent-solid)] group-hover:text-white"
                  >
                    <ArrowRight className="h-4 w-4 -rotate-45 motion-safe:transition-transform group-hover:rotate-0" />
                  </span>

                  <div className="relative p-6">
                    <span className="mb-4 block h-1 w-10 rounded-full gradient-rule motion-safe:transition-[width] motion-safe:duration-300 group-hover:w-16" />
                    <h3 className="mb-3 text-xl font-semibold" style={{ color: "#ffffff" }}>{industry.name}</h3>
                    <p className="text-sm leading-relaxed text-white/80">{industry.note}</p>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerReveal>

        <div className="mt-12 flex justify-center">
          <SecondaryButton href="/industries">
            View all industries
            <ArrowRight className="h-4 w-4" />
          </SecondaryButton>
        </div>
      </div>
    </section>
  );
}
