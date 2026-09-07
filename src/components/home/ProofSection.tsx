import { CoverageGrid } from "@/components/services/CoverageGrid";
import { ServiceProof } from "@/components/services/ServiceProof";
import { proofSection } from "@/content/homepage";

export function ProofSection() {
  return (
    <>
      <CoverageGrid
        heading={proofSection.heading}
        intro={proofSection.intro}
        items={proofSection.items}
        background="alt"
      />
      <ServiceProof {...proofSection.proof} />
    </>
  );
}
