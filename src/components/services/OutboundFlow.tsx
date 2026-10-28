import { CalendarCheck, CalendarDays, ChevronRight, Clock, Crown, Filter, Mail, Phone, Target, Users } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";

// Labels restate the channels and qualification criteria already named in the copy.
const CHANNELS = [
  { label: "Email", Icon: Mail },
  { label: "Phone", Icon: Phone },
  { label: "LinkedIn", Icon: Users },
  { label: "Trade events", Icon: CalendarDays },
];
const QUALIFIERS = [
  { label: "Authority", Icon: Crown },
  { label: "Need", Icon: Target },
  { label: "Timing", Icon: Clock },
];

export function OutboundFlow({ heading, body, background = "alt" }: { heading: string; body: string; background?: "bg" | "alt" }) {
  // shortcut: sentence 1 = channels, 2 = messaging, rest = qualification; recheck if the copy is rewritten.
  const [channelsText, messagingText, ...qualifyText] = body.split(/(?<=\.)\s+(?=[A-Z])/);

  const stages = [
    {
      step: "Reach",
      title: "Multichannel outreach",
      Icon: Mail,
      content: (
        <ul className="grid grid-cols-2 gap-2">
          {CHANNELS.map(({ label, Icon }) => (
            <li key={label} className="flex items-center gap-2 rounded-lg bg-[var(--color-alt)] px-3 py-2 text-sm font-medium text-[var(--color-heading)]">
              <Icon className="h-4 w-4 text-[var(--color-accent-solid)]" />
              {label}
            </li>
          ))}
        </ul>
      ),
      text: channelsText,
    },
    {
      step: "Qualify",
      title: "Filter before the meeting",
      Icon: Filter,
      content: (
        <ul className="flex flex-col gap-2">
          {QUALIFIERS.map(({ label, Icon }) => (
            <li key={label} className="flex items-center gap-3 rounded-lg bg-[var(--color-alt)] px-3 py-2 text-sm font-medium text-[var(--color-heading)]">
              <Icon className="h-4 w-4 text-[var(--color-accent-solid)]" />
              {label}
            </li>
          ))}
        </ul>
      ),
      text: qualifyText.join(" "),
    },
    {
      step: "Meet",
      title: "Qualified meeting with your team",
      Icon: CalendarCheck,
      content: (
        <div className="gradient-rule flex h-full flex-col justify-center gap-3 rounded-2xl p-6 text-white shadow-lg">
          <CalendarCheck className="h-8 w-8" />
          <p className="text-lg font-bold leading-snug">Qualified conversations, not activity volume</p>
          <p className="text-sm text-white/80">Interest is checked before the meeting reaches your team.</p>
        </div>
      ),
      text: undefined,
    },
  ];

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">How outreach works</p>
          <MaskedHeading text={heading} as="h2" className="mb-4 text-2xl font-bold sm:text-3xl" />
          {messagingText && <p className="leading-relaxed text-[var(--color-body)]">{messagingText}</p>}
        </div>

        <StaggerReveal className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          {stages.map(({ step, title, Icon, content, text }, i) => (
            <StaggerItem key={step} index={i} className="relative">
              {i > 0 && (
                <span
                  className="absolute -left-[1.5rem] top-10 z-10 hidden h-8 w-8 items-center justify-center rounded-full border border-black/5 bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-md lg:flex"
                  aria-hidden
                >
                  <ChevronRight className="h-4 w-4" />
                </span>
              )}
              <div className="flex h-full flex-col rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]">
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-bg)] text-[var(--color-accent-solid)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">
                      {String(i + 1).padStart(2, "0")} · {step}
                    </p>
                    <h3 className="text-lg font-bold leading-tight">{title}</h3>
                  </div>
                </div>
                <div className={text ? "mb-5" : "flex-1"}>{content}</div>
                {text && <p className="text-sm leading-relaxed text-[var(--color-body)]">{text}</p>}
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
