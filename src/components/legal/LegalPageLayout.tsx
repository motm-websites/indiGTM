import { MaskedHeading } from "@/components/ui/MaskedHeading";
import type { LegalSection } from "@/content/legal";

type LegalPageLayoutProps = {
  eyebrow: string;
  h1: string;
  lastUpdated: string;
  sections: LegalSection[];
};

export function LegalPageLayout({ eyebrow, h1, lastUpdated, sections }: LegalPageLayoutProps) {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <div className="mb-14 text-center">
          <p className="eyebrow mb-4">{eyebrow}</p>
          <MaskedHeading text={h1} as="h1" className="mb-4 text-4xl font-bold sm:text-5xl" />
          <p className="text-sm text-[var(--color-body)]/70">Last updated: {lastUpdated}</p>
        </div>

        <div className="flex flex-col gap-10">
          {sections.map((section) => (
            <div key={section.heading}>
              <h2 className="mb-3 text-xl font-semibold text-[var(--color-heading)]">{section.heading}</h2>
              <div className="flex flex-col gap-3 text-[var(--color-body)]">
                {section.paragraphs.map((paragraph, i) => (
                  <p key={i} className="leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
