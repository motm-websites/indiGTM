import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { Timeline } from "@/components/ui/Timeline";
import type { ServiceCard } from "@/content/services";

type EngagementTimelineProps = {
  heading: string;
  intro?: string;
  steps: ServiceCard[];
  durationNote?: string;
  background?: "bg" | "alt";
};

export function EngagementTimeline({ heading, intro, steps, durationNote, background = "alt" }: EngagementTimelineProps) {
  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-3xl">
        <div className="mb-14">
          <MaskedHeading text={heading} as="h2" className="mb-4 text-2xl font-bold sm:text-3xl" />
          {intro && <p className="text-[var(--color-body)]">{intro}</p>}
        </div>

        <Timeline
          steps={steps.map((step) => ({ title: step.title, description: step.description ?? "" }))}
        />

        {durationNote && (
          <p className="mt-12 rounded-2xl border border-dashed border-black/12 bg-white/60 px-5 py-4 text-sm text-[var(--color-body)]">
            {durationNote}
          </p>
        )}
      </div>
    </section>
  );
}
