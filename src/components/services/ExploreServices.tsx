import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, LayoutGrid } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { servicePages } from "@/content/services";
import { industryPages, hubMeta } from "@/content/industries";
import { regionPages } from "@/content/countries";
import type { RelatedLinkItem } from "@/components/ui/RelatedLinks";

// Pull photo + summary from the linked page's own content when we have it.
function lookup(href: string): { image?: { src: string }; summary?: string } {
  const [, section, slug] = href.split("/");
  const page =
    section === "services" ? servicePages[slug]
    : section === "industries" && slug ? industryPages[slug]
    : section === "regions" && slug ? regionPages[slug]
    : undefined;
  if (page) return { image: page.heroImage, summary: page.meta.description };
  if (href === "/industries") return { summary: hubMeta.description };
  return {};
}

export function ExploreServices({
  links,
  heading = "Services that work alongside market entry",
}: {
  links: RelatedLinkItem[];
  heading?: string;
}) {
  return (
    <section className="section-alt px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow mb-4">Continue exploring</p>
            <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
          </div>
          <Link
            href="/services"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[var(--color-accent-solid)]"
          >
            View all services
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <StaggerReveal className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {links.map((link, i) => {
            const { image, summary } = lookup(link.href);
            const wide = links.length === 4 || (links.length === 5 && i < 2);
            const span = wide ? "lg:col-span-3" : "lg:col-span-2";
            return (
              <StaggerItem key={link.href} index={i} className={`${span} ${i === links.length - 1 && links.length % 2 ? "sm:col-span-2 lg:col-span-2" : ""}`}>
                <Link
                  href={link.href}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/5 bg-[var(--color-card)] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]"
                >
                  <div className={`relative overflow-hidden bg-[var(--color-alt)] ${wide ? "aspect-[16/7]" : "aspect-[16/9]"}`}>
                    {image ? (
                      <>
                      <Image
                        src={image.src}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" aria-hidden />
                      </>
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-[var(--color-dark)]" aria-hidden>
                        <div className="gradient-rule absolute -right-10 -top-10 h-48 w-48 rounded-full opacity-40 blur-3xl" />
                        <div className="absolute inset-0 blueprint-grid opacity-20" />
                        <LayoutGrid className="relative h-12 w-12 text-white/80 transition-transform duration-500 group-hover:scale-110" />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 items-start justify-between gap-4 p-6">
                    <div>
                      <p className="mb-1.5 font-semibold text-[var(--color-heading)]">{link.label}</p>
                      {summary && <p className="line-clamp-2 text-sm leading-relaxed text-[var(--color-body)]">{summary}</p>}
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-bg)] text-[var(--color-accent-solid)] transition-colors duration-300 group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerReveal>
      </div>
    </section>
  );
}
