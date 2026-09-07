import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { Timeline } from "@/components/ui/Timeline";
import { processSection } from "@/content/homepage";

export function ProcessSection() {
  return (
    <section className="section-alt px-6 py-28">
      <div className="mx-auto max-w-4xl">
        <div className="mb-16 max-w-2xl">
          <p className="eyebrow mb-4">{processSection.eyebrow}</p>
          <MaskedHeading
            text={processSection.heading}
            as="h2"
            className="mb-2 text-3xl font-bold sm:text-4xl"
            gradientWords={["Revenue"]}
          />
        </div>

        <Timeline steps={processSection.steps} />
      </div>
    </section>
  );
}
