import Image from "next/image";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { problemSection } from "@/content/homepage";

export function ProblemSection() {
  return (
    <section className="section-alt relative overflow-hidden px-6 py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <p className="eyebrow mb-4">{problemSection.eyebrow}</p>
          <MaskedHeading
            text={problemSection.heading}
            as="h2"
            className="mb-8 text-3xl font-bold sm:text-4xl"
            gradientWords={["Winning"]}
          />
          <div className="border-l-2 border-[var(--color-accent-solid)] pl-6">
            <p className="text-lg leading-relaxed text-[var(--color-body)]">{problemSection.body}</p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -bottom-3 -right-3 h-full w-full rounded-3xl bg-gradient-to-br from-[var(--color-accent-from)] to-[var(--color-accent-to)] opacity-90 sm:-bottom-5 sm:-right-5"
          />
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[0_32px_64px_-24px_rgba(0,0,0,0.35)] ring-1 ring-black/5">
            <Image
              src="/images/home/india-team-meeting-bengaluru.jpg"
              alt="Business team in a strategy meeting at an office in Bengaluru, India — IndiGTM"
              fill
              sizes="(min-width: 1024px) 560px, (min-width: 640px) 576px, 100vw"
              className="object-cover object-[30%_center]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
