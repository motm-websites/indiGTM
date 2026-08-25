import Link from "next/link";
import {
  ArrowRight,
  Car,
  Factory,
  Bot,
  Zap,
  Layers,
  HardHat,
  LayoutGrid,
  type LucideIcon,
} from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { industries } from "@/content/site";
import { industriesSection } from "@/content/homepage";

const iconMap: Record<string, LucideIcon> = {
  "automotive-auto-components": Car,
  "industrial-equipment": Factory,
  fmcg: Bot,
  "healthcare-medical-devices": Zap,
  "building-materials": Layers,
  "specialty-chemicals": HardHat,
};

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
            gradientWords={["Sector"]}
          />
          <p className="text-lg text-[var(--color-body)]">{industriesSection.intro}</p>
        </div>

        <StaggerReveal className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, i) => {
            const Icon = iconMap[industry.slug] ?? LayoutGrid;
            return (
              <StaggerItem key={industry.slug} index={i}>
                <Link href={`/industries/${industry.slug}`} className="premium-card group flex h-full flex-col p-7">
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-bg)]">
                    <Icon className="h-5 w-5 text-[var(--color-accent-solid)]" strokeWidth={1.75} />
                  </span>
                  <h3 className="mb-2 text-lg font-semibold text-[var(--color-heading)]">{industry.name}</h3>
                  <p className="text-sm text-[var(--color-body)]">{industry.note}</p>
                </Link>
              </StaggerItem>
            );
          })}

          <StaggerItem index={industries.length}>
            <Link
              href="/industries"
              className="premium-card group flex h-full flex-col items-start justify-center gap-3 border-dashed p-7"
              style={{ borderStyle: "dashed" }}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-bg)]">
                <ArrowRight className="h-5 w-5 text-[var(--color-accent-solid)] transition-transform group-hover:translate-x-1" />
              </span>
              <span className="text-lg font-semibold text-[var(--color-heading)]">View all industries</span>
            </Link>
          </StaggerItem>
        </StaggerReveal>
      </div>
    </section>
  );
}
