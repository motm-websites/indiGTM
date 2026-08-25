import { ComingSoon } from "@/components/ui/ComingSoon";

export function ServiceProof({ title, description }: { title: string; description: string }) {
  return (
    <section className="section-alt px-6 py-20">
      <div className="mx-auto max-w-2xl">
        <ComingSoon title={title} description={description} />
      </div>
    </section>
  );
}
