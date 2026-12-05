import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { blogPosts } from "@/content/blog";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { ArticleByline } from "@/components/blog/ArticleByline";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { RelatedContent } from "@/components/blog/RelatedContent";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: { absolute: post.metaTitle ?? `${post.title} | IndiGTM Blog` },
    description: post.metaDescription,
    alternates: { canonical: `/blog/${slug}` },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.date,
    dateModified: post.date,
    articleSection: post.category,
    author: { "@type": "Organization", name: "IndiGTM Editorial" },
    publisher: { "@type": "Organization", name: "IndiGTM" },
    mainEntityOfPage: `https://www.indigtm.com/blog/${slug}`,
  };

  const faqSchema = post.faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      }
    : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }} />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
        />
      )}

      <article>
        <section className="px-6 pb-14 pt-16">
          <div className="mx-auto max-w-3xl text-center">
            <Link
              href="/blog"
              className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-body)] hover:text-[var(--color-accent-solid)]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>
            <p className="eyebrow mb-4">{post.category}</p>
            <MaskedHeading
              text={post.title}
              as="h1"
              className="mb-8 text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-[1.2]"
            />
            <ArticleByline date={post.date} readTime={post.readTime} reviewer={post.reviewer} />
          </div>
        </section>

        <section className="px-6 pb-24">
          <div className="mx-auto max-w-2xl">
            <ArticleBody blocks={post.body} faq={post.faq} />
          </div>
        </section>

        <RelatedContent links={post.related} />
      </article>
    </>
  );
}
