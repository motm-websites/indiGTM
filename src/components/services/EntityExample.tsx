import { CalendarClock, Check, Minus, ShieldCheck } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";

const PLAN = ["Hire a local sales team within a year", "Hold inventory in India", "Invoice distributors directly"];

export function EntityExample({ background = "bg" }: { background?: "bg" | "alt" }) {
  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <MaskedHeading
          text="A Worked Example: WOS vs. Branch Office"
          as="h2"
          className="mb-10 max-w-2xl text-2xl font-bold sm:text-3xl"
          gradientWords={["WOS"]}
        />

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
          <div className="flex flex-col gap-7">
            <div>
              <h3 className="mb-2 text-lg font-semibold">What they asked for</h3>
              <p className="leading-relaxed text-[var(--color-body)]">
                A European consumer electronics brand came to us set on a branch office, mostly because a competitor had used
                one and it sounded faster.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-lg font-semibold">What their plan showed</h3>
              <p className="leading-relaxed text-[var(--color-body)]">
                Once we mapped what they actually meant to do, it became clear a branch office&apos;s restricted activity list
                would have blocked the operations they needed most.
              </p>
            </div>
            <div className="border-l-2 border-[var(--color-accent-solid)] pl-5">
              <h3 className="mb-2 text-lg font-semibold">What we recommended</h3>
              <p className="leading-relaxed text-[var(--color-body)]">A wholly-owned subsidiary instead.</p>
            </div>
          </div>

          <div className="self-start overflow-hidden rounded-3xl border border-black/5 bg-[var(--color-card)] shadow-[0_30px_60px_-40px_rgba(0,0,0,0.35)]">
            <table className="w-full table-fixed border-collapse text-left">
              <caption className="sr-only">
                What the brand planned to do in India, and whether a branch office or a wholly-owned subsidiary allowed it
              </caption>
              <colgroup>
                <col className="w-[40%] sm:w-[46%]" />
                <col />
                <col />
              </colgroup>
              <thead>
                <tr className="align-bottom text-sm text-[var(--color-heading)]">
                  <th scope="col" className="px-4 py-5 font-semibold sm:px-7">Their plan</th>
                  <th scope="col" className="px-2 py-5 text-center font-semibold">Branch office</th>
                  <th scope="col" className="gradient-rule px-2 py-5 text-center font-semibold text-white">
                    Wholly-owned subsidiary
                  </th>
                </tr>
              </thead>
              <tbody>
                {PLAN.map((item) => (
                  <tr key={item} className="border-t border-black/5">
                    <th scope="row" className="px-4 py-6 text-sm font-medium leading-snug text-[var(--color-heading)] sm:px-7 sm:text-base">
                      {item}
                    </th>
                    <td className="px-2 py-6 text-center text-sm text-[var(--color-body)]">
                      <Minus className="mx-auto mb-1 h-5 w-5 text-black/45" strokeWidth={2.5} aria-hidden />
                      Restricted
                    </td>
                    <td className="bg-[var(--color-accent-solid)]/[0.06] px-2 py-6 text-center text-sm font-semibold text-[var(--color-heading)]">
                      <Check className="mx-auto mb-1 h-5 w-5 text-[var(--color-accent-solid)]" strokeWidth={3} aria-hidden />
                      Allowed
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-12 grid gap-8 border-t border-black/10 pt-10 md:grid-cols-2 md:gap-16">
          <div className="flex gap-4">
            <CalendarClock className="mt-0.5 h-6 w-6 shrink-0 text-[var(--color-body)]" />
            <div>
              <h3 className="mb-1.5 text-lg font-semibold leading-snug">The cost: roughly six more weeks</h3>
              <p className="leading-relaxed text-[var(--color-body)]">
                The subsidiary took about that much longer to incorporate than the branch route would have.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[var(--color-accent-solid)]" />
            <div>
              <h3 className="mb-1.5 text-lg font-semibold leading-snug">The payoff: no restructure</h3>
              <p className="leading-relaxed text-[var(--color-body)]">
                They never had to go back and restructure once the sales team was hired, which is where the real cost of the
                wrong choice tends to show up.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
