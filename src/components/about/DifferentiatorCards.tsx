import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";

type DifferentiatorItem = {
  title: string;
  description: string;
};

export function DifferentiatorCards({ heading, items }: { heading: string; items: DifferentiatorItem[] }) {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        <StaggerReveal
          className={`grid grid-cols-1 gap-6 ${items.length % 3 === 0 ? "sm:grid-cols-2 md:grid-cols-3" : "sm:grid-cols-2"}`}
        >
          {items.map((item, i) => (
            <StaggerItem key={item.title} index={i}>
              <div className="premium-card h-full p-8">
                <span className="mb-4 inline-block h-1.5 w-8 rounded-full gradient-rule" />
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
