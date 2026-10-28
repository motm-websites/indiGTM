import { ArrowDown, Factory, ListChecks, MapPinned, Package, X } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";

// Inputs restate what the copy names.
const INPUTS = [
  { label: "Product category", Icon: Package },
  { label: "Target industries", Icon: Factory },
  { label: "Priority regions", Icon: MapPinned },
];
// Illustrative coverage grid using the regions named in the copy; not real candidate data.
const REGIONS = ["Maharashtra", "Tamil Nadu", "Delhi NCR"];
const SAMPLE = [
  { name: "Distributor A", reach: [3, 0, 0] },
  { name: "Distributor B", reach: [0, 3, 2] },
];

function Reach({ level }: { level: number }) {
  return (
    <span className="flex justify-center gap-1" aria-label={["No reach", "Light reach", "Some reach", "Strong reach"][level]}>
      {[1, 2, 3].map((n) => (
        <span key={n} className={`h-2 w-2 rounded-full ${n <= level ? "gradient-rule" : "bg-white/15"}`} />
      ))}
    </span>
  );
}

export function PartnerIdentification({ heading, body, background = "bg" }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  // shortcut: P1 = how we build the list (sentence 2 = method), P2 sentence 1 = headline; recheck if the copy is rewritten.
  const split = (p = "") => p.split(/(?<=\.)\s+(?=[A-Z])/);
  const [inputsText, ...methodText] = split(body[0]);
  const [regionalHeadline, ...regionalText] = split(body[1]);

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">Identification</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* How the list is built */}
          <div className="flex flex-col rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-9">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">Step 1</p>
            <h3 className="mb-6 text-xl font-bold">How we build the list</h3>

            <div className="mb-3 grid grid-cols-3 gap-2">
              {INPUTS.map(({ label, Icon }) => (
                <div key={label} className="flex flex-col items-center gap-2 rounded-xl border border-black/5 bg-[var(--color-alt)] p-3 text-center">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-sm">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-medium leading-tight text-[var(--color-heading)]">{label}</span>
                </div>
              ))}
            </div>
            <ArrowDown className="mx-auto mb-3 h-5 w-5 text-[var(--color-accent-solid)]" aria-hidden />
            <div className="gradient-rule mb-6 flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-md">
              <ListChecks className="h-4 w-4" /> Candidate list
            </div>

            <div className="mb-6 flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-[var(--color-accent-solid)]/10 px-3 py-1 font-semibold text-[var(--color-accent-solid)]">
                Market mapping + direct conversations
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-black/10 px-3 py-1 text-[var(--color-body)] line-through">
                <X className="h-3 w-3" /> Generic directory
              </span>
            </div>

            <p className="mt-auto text-sm leading-relaxed text-[var(--color-body)]">
              {inputsText} {methodText.join(" ")}
            </p>
          </div>

          {/* Regional coverage */}
          <div className="relative flex flex-col overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-9">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
              style={{ backgroundImage: "var(--gradient-accent)" }}
              aria-hidden
            />
            <p className="relative mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">Step 2</p>
            <h3 className="relative mb-6 text-xl font-bold !text-white">{regionalHeadline}</h3>

            <div className="relative mb-6 overflow-hidden rounded-2xl border border-white/10">
              <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-white/60">Coverage map</span>
                <span className="rounded-full border border-white/15 px-2 py-0.5 text-[0.65rem] text-white/50">Illustrative</span>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-xs text-white/50">
                    <th className="px-4 py-3 text-left font-medium" />
                    {REGIONS.map((r) => (
                      <th key={r} className="px-2 py-3 text-center font-medium">
                        {r}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SAMPLE.map((row) => (
                    <tr key={row.name} className="border-t border-white/10">
                      <td className="px-4 py-3 font-medium text-white/85">{row.name}</td>
                      {row.reach.map((lvl, j) => (
                        <td key={j} className="px-2 py-3">
                          <Reach level={lvl} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="relative mt-auto text-sm leading-relaxed text-white/65">{regionalText.join(" ")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
