import { CheckCircle2, CircleDashed, XCircle } from "lucide-react";
import { DarkMomentBlock } from "@/components/ui/DarkMomentBlock";
import { whyIndiGTM } from "@/content/homepage";

const PREFIX = "Not Just ";

export function WhyIndiGTMSection() {
  // "Not Just Advice. Not Just a Distributor. ..." -> one claim per line.
  const claims = whyIndiGTM.statement.split(/(?<=\.)\s+/);

  // 72rem content + px-6 padding = same width as the other homepage sections (max-w-6xl).
  return (
    <DarkMomentBlock width="max-w-[75rem]">
      <div className="grid grid-cols-1 gap-12 text-left lg:grid-cols-2 lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow mb-5" style={{ color: "var(--color-accent-solid)" }}>
            {whyIndiGTM.eyebrow}
          </p>
          <h2 className="mb-6 text-3xl font-bold leading-tight sm:text-4xl">
            {claims.map((claim) =>
              claim.startsWith(PREFIX) ? (
                <span key={claim} className="block">
                  <span className="text-white/40">{PREFIX}</span>
                  <span className="gradient-text">{claim.slice(PREFIX.length)}</span>{" "}
                </span>
              ) : (
                <span key={claim} className="block">
                  {claim}
                </span>
              ),
            )}
          </h2>
          {whyIndiGTM.supporting.map((para) => (
            <p key={para} className="mb-4 text-white/70">
              {para}
            </p>
          ))}
        </div>

        {/* Timeline: each capability and what it leads to, ending at the one-team promise. */}
        <ol className="relative">
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-[1.1875rem] top-5 w-px bg-gradient-to-b from-white/10 via-[var(--color-accent-solid)]/60 to-[var(--color-accent-solid)]"
          />
          {whyIndiGTM.bullets.map((bullet, i) => (
            <li key={bullet.title} className="relative flex gap-5 pb-8">
              <span
                aria-hidden="true"
                className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[var(--color-dark)] text-[0.7rem] font-semibold tracking-[0.14em] text-white/60"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex-1 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 backdrop-blur-sm transition-colors hover:border-[var(--color-accent-solid)]/50">
                <span className="block font-medium text-white">{bullet.title}</span>
                <span className="mt-1 block text-white/70">{bullet.description}</span>
              </div>
            </li>
          ))}
          <li className="relative flex items-center gap-5">
            <span
              aria-hidden="true"
              className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--color-accent-from)] to-[var(--color-accent-to)] text-white shadow-[0_0_24px_-4px_var(--color-accent-solid)]"
            >
              <CheckCircle2 className="h-5 w-5" />
            </span>
            <span className="flex-1 rounded-2xl border border-[var(--color-accent-solid)]/40 bg-gradient-to-r from-[rgba(205,62,45,0.22)] to-transparent px-5 py-4 font-semibold text-white">
              {whyIndiGTM.closing}
            </span>
          </li>
        </ol>
      </div>

      <Comparison />
    </DarkMomentBlock>
  );
}

type Status = "yes" | "partial" | "no";
// "Yes" / "No" are absolute; anything else ("Rarely", "Own network only", …) is a qualified answer.
const statusOf = (value: string): Status => (value === "Yes" ? "yes" : value === "No" ? "no" : "partial");

function StatusValue({ value, ours = false }: { value: string; ours?: boolean }) {
  const status = statusOf(value);
  const Icon = status === "yes" ? CheckCircle2 : status === "no" ? XCircle : CircleDashed;
  const tone = ours
    ? "text-white font-semibold"
    : status === "yes"
      ? "text-white/85"
      : status === "no"
        ? "text-white/35"
        : "text-white/65";
  const iconTone = ours ? "text-[var(--color-accent-to)]" : status === "no" ? "text-white/25" : status === "yes" ? "text-white/70" : "text-white/45";
  return (
    <span className={`inline-flex items-start gap-2 ${tone}`}>
      <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${iconTone}`} strokeWidth={2} aria-hidden="true" />
      {value}
    </span>
  );
}

function Comparison() {
  const { comparison } = whyIndiGTM;
  const ours = comparison.columns.length - 1;
  const others = comparison.columns.slice(0, ours);

  return (
    <div className="mt-20 text-left">
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <h3 id="comparison-heading" className="text-2xl font-bold !text-white sm:text-3xl">
          {comparison.caption}
        </h3>
        <p className="text-sm text-white/50">{comparison.note}</p>
      </div>

      {/* md and up: real table, IndiGTM column raised as a glowing pillar. */}
      <div className="hidden md:block">
        <table aria-labelledby="comparison-heading" className="w-full border-separate lg:table-fixed border-spacing-0 text-sm">
          <thead>
            <tr>
              <td className="w-[22%]" />
              {comparison.columns.map((col, i) => (
                <th
                  key={col}
                  scope="col"
                  className={`px-5 pb-4 pt-5 text-left align-bottom font-semibold ${
                    i === ours
                      ? "rounded-t-2xl border-x border-t border-[var(--color-accent-solid)]/50 bg-gradient-to-b from-[rgba(205,62,45,0.35)] to-[rgba(205,62,45,0.18)] text-base !text-white"
                      : "text-white/55"
                  }`}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map((row, r) => {
              const lastRow = r === comparison.rows.length - 1;
              return (
                <tr key={row.label} className="group">
                  <th
                    scope="row"
                    className={`py-4 pr-5 text-left font-medium text-white motion-safe:transition-colors group-hover:text-[var(--color-accent-to)] ${lastRow ? "" : "border-b border-white/10"}`}
                  >
                    {row.label}
                  </th>
                  {row.values.map((value, i) => (
                    <td
                      key={comparison.columns[i]}
                      className={`px-5 py-4 align-top ${
                        i === ours
                          ? `border-x border-[var(--color-accent-solid)]/50 bg-[rgba(205,62,45,0.18)] ${lastRow ? "rounded-b-2xl border-b shadow-[0_24px_48px_-24px_var(--color-accent-solid)]" : "border-b border-b-white/10"}`
                          : `motion-safe:transition-colors group-hover:bg-white/[0.03] ${lastRow ? "" : "border-b border-white/10"}`
                      }`}
                    >
                      <StatusValue value={value} ours={i === ours} />
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Below md: one card per capability, IndiGTM first, alternatives underneath. */}
      <ul className="grid gap-4 md:hidden" aria-labelledby="comparison-heading">
        {comparison.rows.map((row) => (
          <li key={row.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h4 className="mb-4 text-base font-semibold !text-white">{row.label}</h4>
            <div className="mb-3 flex items-center justify-between gap-3 rounded-xl border border-[var(--color-accent-solid)]/50 bg-[rgba(205,62,45,0.18)] px-4 py-3 text-sm">
              <span className="font-semibold text-white">{comparison.columns[ours]}</span>
              <StatusValue value={row.values[ours]} ours />
            </div>
            <dl className="space-y-2 px-1 text-sm">
              {others.map((col, i) => (
                <div key={col} className="flex items-start justify-between gap-3">
                  <dt className="text-white/50">{col}</dt>
                  <dd className="text-right">
                    <StatusValue value={row.values[i]} />
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
}
