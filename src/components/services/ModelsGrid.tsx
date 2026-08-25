import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import type { ServiceCard } from "@/content/services";

type ModelsGridProps = {
  heading: string;
  intro: string;
  items: ServiceCard[];
};

const labels = ["A", "B", "C", "D"];

export function ModelsGrid({ heading, intro, items }: ModelsGridProps) {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <MaskedHeading text={heading} as="h2" className="mb-4 text-2xl font-bold sm:text-3xl" />
          <p className="text-[var(--color-body)]">{intro}</p>
        </div>

        <StaggerReveal className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {items.map((item, i) => (
            <StaggerItem key={item.title} index={i}>
              <div className="premium-card relative h-full overflow-hidden p-8 pl-9">
                <span className="absolute inset-y-0 left-0 w-1.5 gradient-rule" />
                <span className="mb-4 block font-[family-name:var(--font-heading)] text-3xl font-bold text-[var(--color-bg)]" style={{ WebkitTextStroke: "1.5px var(--color-accent-solid)" }}>
                  {labels[i]}
                </span>
                <h3 className="mb-2 text-lg font-semibold text-[var(--color-heading)]">{item.title}</h3>
                <p className="text-sm text-[var(--color-body)]">{item.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
