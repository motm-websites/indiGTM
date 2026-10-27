import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import type { ReactNode } from "react";

type CoverageGridProps = {
  heading: string;
  intro?: string;
  items: { title: string; description?: ReactNode }[];
  background?: "bg" | "alt";
  id?: string;
};

export function CoverageGrid({ heading, intro, items, background = "bg", id }: CoverageGridProps) {
  return (
    <section id={id} className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <MaskedHeading text={heading} as="h2" className="mb-4 text-2xl font-bold sm:text-3xl" />
          {intro && <p className="text-[var(--color-body)]">{intro}</p>}
        </div>

        <StaggerReveal
          className={`grid grid-cols-1 gap-6 ${items.length % 3 === 0 ? "md:grid-cols-3" : "md:grid-cols-2"}`}
        >
          {items.map((item, i) => (
            <StaggerItem key={item.title} index={i}>
              <div className="premium-card h-full p-7">
                <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-bg)] text-sm font-semibold text-[var(--color-accent-solid)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mb-2 text-lg font-semibold text-[var(--color-heading)]">{item.title}</h3>
                {item.description && <p className="text-sm text-[var(--color-body)]">{item.description}</p>}
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
