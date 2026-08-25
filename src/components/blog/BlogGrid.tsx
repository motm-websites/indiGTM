"use client";

import { useMemo, useState } from "react";
import { Newspaper } from "lucide-react";
import { CategoryFilter } from "./CategoryFilter";
import { BlogCard } from "./BlogCard";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import type { ArticleCategory, BlogPost } from "@/content/blog";

export function BlogGrid({ posts, categories }: { posts: BlogPost[]; categories: ArticleCategory[] }) {
  const [active, setActive] = useState<ArticleCategory | "All">("All");

  const filtered = useMemo(
    () => (active === "All" ? posts : posts.filter((p) => p.category === active)),
    [posts, active]
  );

  return (
    <div>
      <div className="mb-12">
        <CategoryFilter categories={categories} active={active} onChange={setActive} />
      </div>

      {filtered.length > 0 ? (
        <StaggerReveal className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post, i) => (
            <StaggerItem key={post.slug} index={i}>
              <BlogCard post={post} />
            </StaggerItem>
          ))}
        </StaggerReveal>
      ) : (
        <div className="premium-card mx-auto flex max-w-lg flex-col items-center gap-3 p-10 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-bg)]">
            <Newspaper className="h-5 w-5 text-[var(--color-accent-solid)]" strokeWidth={1.75} />
          </span>
          <p className="text-[var(--color-body)]">No articles in this category yet — check back soon.</p>
        </div>
      )}
    </div>
  );
}
