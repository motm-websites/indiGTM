import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  TrendingUp,
  Target,
  Users,
  Handshake,
  MapPinned,
  Building2,
  Route,
  type LucideIcon,
} from "lucide-react";
import { servicePageList, servicesHubMeta, servicesHubIntro } from "@/content/services";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { DriftingOrbs } from "@/components/effects/DriftingOrbs";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";

export const metadata: Metadata = {
  title: { absolute: servicesHubMeta.title },
  description: servicesHubMeta.description,
  alternates: { canonical: "/services" },
};

const iconMap: Record<string, LucideIcon> = {
  "market-entry-strategy": Compass,
  "market-research": TrendingUp,
  "india-gtm-strategy": Target,
  "india-customer-acquisition": Users,
  "distributor-development": Handshake,
  "india-sales-representation": MapPinned,
  "entity-setup": Building2,
  "sales-models": Route,
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: servicesHubMeta.title,
  description: servicesHubMeta.description,
  url: "https://indigtm.com/services",
};

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />

      <section className="relative overflow-hidden px-6 py-28">
        <DriftingOrbs />
        <div className="relative z-10 mx-auto max-w-5xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="eyebrow mb-4">Services</p>
            <MaskedHeading
              text="One Team for How You Enter India, and How You Sell Once You're There"
              as="h1"
              className="mb-6 text-4xl font-bold sm:text-5xl"
              gradientWords={["Enter", "Sell"]}
            />
            <p className="text-lg text-[var(--color-body)]">{servicesHubIntro}</p>
          </div>

          <StaggerReveal className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" amount={0.1}>
            {servicePageList.map((service, i) => {
              const Icon = iconMap[service.slug] ?? Compass;
              return (
                <StaggerItem key={service.slug} index={i}>
                  <Link href={`/services/${service.slug}`} className="premium-card group flex h-full flex-col p-7">
                    <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-bg)]">
                      <Icon className="h-5 w-5 text-[var(--color-accent-solid)]" strokeWidth={1.75} />
                    </span>
                    <h2 className="mb-2 text-lg font-semibold text-[var(--color-heading)]">{service.eyebrow}</h2>
                    <p className="mb-6 flex-1 text-sm text-[var(--color-body)]">{service.intro[0]}</p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent-solid)]">
                      View service
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerReveal>
        </div>
      </section>
    </>
  );
}
