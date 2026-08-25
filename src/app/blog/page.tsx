import type { Metadata } from "next";
import Link from "next/link";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { DriftingOrbs } from "@/components/effects/DriftingOrbs";
import { BlogGrid } from "@/components/blog/BlogGrid";
import { blogHubMeta, blogHero, blogPosts, articleCategories } from "@/content/blog";

export const metadata: Metadata = {
  title: { absolute: blogHubMeta.title },
  description: blogHubMeta.description,
  alternates: { canonical: "/blog" },
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: blogHubMeta.title,
  description: blogHubMeta.description,
  url: "https://www.indigtm.com/blog",
};

export default function BlogPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />

      <section className="relative overflow-hidden px-6 py-28">
        <DriftingOrbs />
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="eyebrow mb-4">{blogHero.eyebrow}</p>
            <MaskedHeading
              text={blogHero.h1}
              as="h1"
              className="mb-6 text-4xl font-bold sm:text-5xl"
              gradientWords={["Insight"]}
            />
            <p className="text-lg text-[var(--color-body)]">
              Timely commentary on India market entry and distributor-market shifts — for evergreen tools, see{" "}
              <Link href="/resources" className="font-medium text-[var(--color-accent-solid)] hover:underline">
                Resources
              </Link>{" "}
              instead.
            </p>
          </div>

          <BlogGrid posts={blogPosts} categories={articleCategories} />
        </div>
      </section>
    </>
  );
}
