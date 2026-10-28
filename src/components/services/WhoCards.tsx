import { Check, X } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import type { ServiceCard } from "@/content/services";

type WhoCardsProps = {
  heading: string;
  intro?: string;
  items: ServiceCard[];
  variant: "for" | "not-for";
  background?: "bg" | "alt";
};

export function WhoCards({ heading, intro, items, variant, background = "bg" }: WhoCardsProps) {
  const Icon = variant === "for" ? Check : X;

  return (
    <section className={`px-6 py-20 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <MaskedHeading text={heading} as="h2" className="mb-4 text-2xl font-bold sm:text-3xl" />
          {intro && <p className="leading-relaxed text-[var(--color-body)]">{intro}</p>}
        </div>

        <StaggerReveal className="divide-y divide-black/5 overflow-hidden rounded-2xl border border-black/5 bg-[var(--color-card)] shadow-sm">
          {items.map((item, i) => (
            <StaggerItem key={item.title} index={i}>
              <div className="flex items-start gap-4 px-6 py-5 transition-colors hover:bg-[var(--color-alt)] sm:px-8">
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                    variant === "for" ? "gradient-rule text-white" : "bg-[var(--color-bg)] text-[var(--color-body)]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <div>
                  <p className="leading-relaxed text-[var(--color-heading)]">{item.title}</p>
                  {item.description && <p className="mt-1 text-sm text-[var(--color-body)]">{item.description}</p>}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
