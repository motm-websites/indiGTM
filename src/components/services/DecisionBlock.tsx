import type { ReactNode } from "react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";

type DecisionBlockProps = {
  heading: string;
  body: ReactNode[];
  bullets?: string[];
  bodyAfter?: ReactNode[];
  background?: "bg" | "alt";
};

export function DecisionBlock({ heading, body, bullets, bodyAfter, background = "alt" }: DecisionBlockProps) {
  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-3xl">
        <MaskedHeading text={heading} as="h2" className="mb-6 text-2xl font-bold sm:text-3xl" />
        <div className="flex flex-col gap-4 text-lg leading-relaxed text-[var(--color-body)]">
          {body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
          {bullets && (
            <ul className="flex list-disc flex-col gap-2 pl-6">
              {bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          )}
          {bodyAfter?.map((paragraph, i) => (
            <p key={`after-${i}`}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
