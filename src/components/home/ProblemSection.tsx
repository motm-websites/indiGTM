import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { RegionsVisual } from "@/components/visuals/RegionsVisual";
import { problemSection } from "@/content/homepage";

export function ProblemSection() {
  return (
    <section className="section-alt px-6 py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        <div>
          <p className="eyebrow mb-4">{problemSection.eyebrow}</p>
          <MaskedHeading
            text={problemSection.heading}
            as="h2"
            className="mb-6 text-3xl font-bold sm:text-4xl"
            gradientWords={["Winning"]}
          />
          <p className="text-lg leading-relaxed text-[var(--color-body)]">{problemSection.body}</p>
        </div>
        <RegionsVisual />
      </div>
    </section>
  );
}
