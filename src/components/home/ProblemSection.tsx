import Image from "next/image";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { problemSection, problemQuestions } from "@/content/homepage";

export function ProblemSection() {
  return (
    <section className="relative px-6 py-28">
      <div className="mx-auto grid max-w-6xl items-start gap-16 lg:grid-cols-[5fr_6fr] lg:gap-20">
        {/* The problem: photo panel with the statement on a dark card (overlaid on desktop, overlapping on mobile). */}
        <div className="relative lg:sticky lg:top-28">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl ring-1 ring-black/5 lg:aspect-[3/4]">
            <Image
              src="/images/home/india-team-meeting-bengaluru.jpg"
              alt="Business team in a strategy meeting at an office in Bengaluru, India — IndiGTM"
              fill
              sizes="(min-width: 1024px) 500px, 100vw"
              className="object-cover object-[30%_center]"
            />
          </div>

          <div className="dark-moment-block relative mx-4 -mt-20 rounded-2xl bg-[var(--color-dark)]/90 p-7 shadow-[0_32px_64px_-24px_rgba(0,0,0,0.5)] backdrop-blur-md sm:p-9 lg:absolute lg:inset-x-5 lg:bottom-5 lg:m-0">
            <span className="mb-5 block h-1 w-12 rounded-full bg-gradient-to-r from-[var(--color-accent-from)] to-[var(--color-accent-to)]" aria-hidden="true" />
            <p className="eyebrow mb-3">{problemSection.eyebrow}</p>
            <MaskedHeading
              text={problemSection.heading}
              as="h2"
              className="mb-5 text-3xl font-bold sm:text-4xl"
              gradientWords={["Winning"]}
            />
            <p className="leading-relaxed">{problemSection.body}</p>
          </div>
        </div>

        {/* The questions: large editorial list. */}
        <div>
          <MaskedHeading
            text={problemQuestions.heading}
            as="h2"
            className="mb-4 text-3xl font-bold sm:text-4xl"
            gradientWords={["Harder"]}
          />
          {problemQuestions.intro && <p className="mb-6 text-lg text-[var(--color-body)]">{problemQuestions.intro}</p>}

          <StaggerReveal className="mt-10 border-t border-black/10">
            {problemQuestions.items.map((item, i) => (
              <StaggerItem key={item.title} index={i}>
                <div className="group flex items-baseline gap-6 border-b border-black/10 py-6 sm:gap-8">
                  <span
                    aria-hidden="true"
                    className="w-10 shrink-0 text-sm font-semibold tabular-nums text-[var(--color-accent-solid)] sm:w-12"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-base font-semibold leading-snug text-[var(--color-heading)] motion-safe:transition-[color,transform] motion-safe:duration-300 group-hover:translate-x-1 group-hover:text-[var(--color-accent-solid)] sm:text-lg">
                    {item.title}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>
      </div>
    </section>
  );
}
