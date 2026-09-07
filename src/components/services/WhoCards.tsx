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
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <MaskedHeading text={heading} as="h2" className="mb-4 text-2xl font-bold sm:text-3xl" />
          {intro && <p className="text-[var(--color-body)]">{intro}</p>}
        </div>

        <StaggerReveal
          className={`grid grid-cols-1 gap-5 ${items.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}
        >
          {items.map((item, i) => (
            <StaggerItem key={item.title} index={i}>
              <div className="premium-card flex h-full items-start gap-3 p-6">
                <span
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                    variant === "for" ? "bg-[var(--color-bg)] text-[var(--color-accent-solid)]" : "bg-[var(--color-bg)] text-[var(--color-body)]"
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={2.25} />
                </span>
                <div>
                  <p className="text-sm font-medium text-[var(--color-heading)]">{item.title}</p>
                  {item.description && (
                    <p className="mt-1.5 text-sm text-[var(--color-body)]">{item.description}</p>
                  )}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
