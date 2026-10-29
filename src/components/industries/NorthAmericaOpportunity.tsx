import Link from "next/link";
import { ArrowRight, Bot, Car, Cog, Crosshair, FlaskConical, HardHat, Package, Sparkles, Sun, Wrench } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import type { RegionBlockItem } from "@/content/countries";

// Keyed by item title: icon, plus the matching industry guide where one exists.
const SECTORS: Record<string, { Icons: (typeof Cog)[]; href?: string }> = {
  "Industrial equipment and automation": { Icons: [Cog], href: "/industries/industrial" },
  "Specialized manufacturing components": { Icons: [Wrench], href: "/industries/manufacturing" },
  "Engineering companies": { Icons: [HardHat], href: "/industries/engineering" },
  "Packaging and API companies": { Icons: [Package, FlaskConical] },
  // europe
  "Industrial machinery": { Icons: [Cog], href: "/industries/industrial" },
  "Automotive components": { Icons: [Car], href: "/industries/manufacturing" },
  "Industrial automation": { Icons: [Bot], href: "/industries/industrial" },
  "Precision manufacturing equipment": { Icons: [Crosshair], href: "/industries/manufacturing" },
  "Renewable energy technology": { Icons: [Sun] },
};

export function NorthAmericaOpportunity({ heading, intro, items, background = "bg" }: { heading: string; intro?: string; items: RegionBlockItem[]; background?: "bg" | "alt" }) {
  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">Where to look</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
          {intro && <p className="mt-5 leading-relaxed text-[var(--color-body)]">{intro}</p>}
        </div>

        <StaggerReveal className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${items.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
          {items.map((item, i) => {
            const cfg = SECTORS[item.title];
            const Icons = cfg?.Icons ?? [Sparkles];
            const card = (
              <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]">
                <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-25" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
                <div className="relative mb-8 flex items-start justify-between">
                  <span className="flex gap-1.5">
                    {Icons.map((Icon, k) => (
                      <span key={k} className="gradient-rule flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-lg">
                        <Icon className="h-6 w-6" />
                      </span>
                    ))}
                  </span>
                  <span className="tabular-nums text-sm font-semibold text-black/20">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="relative mb-2 text-lg font-bold leading-snug">{item.title}</h3>
                {item.description && <p className="relative mb-4 text-sm leading-relaxed text-[var(--color-body)]">{item.description}</p>}
                {cfg?.href && (
                  <span className="relative mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-[var(--color-accent-solid)]">
                    Industry guide <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                )}
              </div>
            );
            return (
              <StaggerItem key={item.title} index={i} className={i === items.length - 1 && items.length % 2 ? "sm:col-span-2 lg:col-span-1" : ""}>
                {cfg?.href ? (
                  <Link href={cfg.href} className="block h-full">
                    {card}
                  </Link>
                ) : (
                  card
                )}
              </StaggerItem>
            );
          })}
        </StaggerReveal>
      </div>
    </section>
  );
}
