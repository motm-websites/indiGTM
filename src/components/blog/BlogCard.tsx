import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Compass, ShieldCheck, Network, Newspaper, BarChart3 } from "lucide-react";
import { ArticleThumbnail } from "./ArticleThumbnail";
import type { ArticleCategory, BlogPost } from "@/content/blog";

const categoryIcons: Record<ArticleCategory, typeof Compass> = {
  "Market Entry": Compass,
  "Regulation & Compliance": ShieldCheck,
  "Distributor Management": Network,
  "Industry News": Newspaper,
  "Case Studies": BarChart3,
};

export function BlogCard({ post }: { post: BlogPost }) {
  const CategoryIcon = categoryIcons[post.category];
  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Link href={`/blog/${post.slug}`} className="premium-card group flex h-full flex-col overflow-hidden">
      {post.image ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <Image
            src={post.image.src}
            alt={post.image.alt}
            fill
            sizes="(min-width: 1024px) 368px, (min-width: 640px) 50vw, 100vw"
            className="premium-card-image object-cover object-center"
          />
        </div>
      ) : (
        <ArticleThumbnail variant={post.thumbnail} className="premium-card-image" />
      )}

      <div className="flex flex-1 flex-col p-7">
        <div className="mb-3 flex items-center gap-3">
          <span className="chip gap-1.5 !border-[var(--color-accent-solid)]/20 !bg-[var(--color-bg)] !text-[var(--color-accent-solid)]">
            <CategoryIcon className="h-3.5 w-3.5 shrink-0" />
            {post.category}
          </span>
          <span className="flex items-center gap-1.5 text-sm text-[var(--color-body)]/70">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
        </div>

        <p className="mb-2 text-xs text-[var(--color-body)]/60">{formattedDate}</p>

        <h2 className="mb-2 text-lg font-semibold leading-snug text-[var(--color-heading)]">{post.title}</h2>
        <p className="mb-6 flex-1 text-sm text-[var(--color-body)]">{post.excerpt}</p>

        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent-solid)]">
          Read article
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
