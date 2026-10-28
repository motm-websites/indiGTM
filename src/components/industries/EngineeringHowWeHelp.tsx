import { B2bHowWeHelp } from "@/components/industries/B2bSections";

// The copy lists four activities in one sentence; each maps to a service card (titles must match B2bHowWeHelp's links).
const ACTIVITIES = [
  { title: "Market Research", description: "Assess demand in your engineering discipline." },
  { title: "India GTM Strategy", description: "Build a GTM approach around tender and project-bidding processes." },
  { title: "Distributor & Partner Search", description: "Identify potential joint-venture or EPC partners." },
  { title: "Customer Acquisition", description: "Target developers and contractors that may be sourcing relevant expertise." },
];

export function EngineeringHowWeHelp({ heading, body, background }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  // First sentence becomes the intro; the activity sentence is shown as the cards.
  const intro = body[0]?.split(/(?<=\.)\s+(?=[A-Z])/)[0];
  return <B2bHowWeHelp heading={heading} intro={intro} items={ACTIVITIES} background={background} />;
}
