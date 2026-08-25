import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { RegionsVisual } from "@/components/visuals/RegionsVisual";

type EditorialSplitProps = {
  eyebrow: string;
  heading: string;
  gradientWords: string[];
  body: string;
  bodyExtra?: string;
  visualAriaLabel?: string;
};

export function EditorialSplit({ eyebrow, heading, gradientWords, body, bodyExtra, visualAriaLabel }: EditorialSplitProps) {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        <div>
          <p className="eyebrow mb-4">{eyebrow}</p>
          <MaskedHeading
            text={heading}
            as="h2"
            className="mb-6 text-2xl font-bold sm:text-3xl"
            gradientWords={gradientWords}
          />
          <div className="flex flex-col gap-4 text-lg leading-relaxed text-[var(--color-body)]">
            <p>{body}</p>
            {bodyExtra && <p>{bodyExtra}</p>}
          </div>
        </div>
        <RegionsVisual ariaLabel={visualAriaLabel} />
      </div>
    </section>
  );
}
