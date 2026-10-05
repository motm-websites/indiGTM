import { CoverageGrid } from "@/components/services/CoverageGrid";
import { proofSection } from "@/content/homepage";

export function ProofSection() {
  return (
    <CoverageGrid
      heading={proofSection.heading}
      intro={proofSection.intro}
      items={proofSection.items}
      background="alt"
    />
  );
}
