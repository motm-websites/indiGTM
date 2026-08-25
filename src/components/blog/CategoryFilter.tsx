import type { ArticleCategory } from "@/content/blog";

type CategoryFilterProps = {
  categories: ArticleCategory[];
  active: ArticleCategory | "All";
  onChange: (category: ArticleCategory | "All") => void;
};

export function CategoryFilter({ categories, active, onChange }: CategoryFilterProps) {
  const options: (ArticleCategory | "All")[] = ["All", ...categories];

  return (
    <div className="flex flex-wrap justify-center gap-2.5">
      {options.map((option) => {
        const isActive = option === active;
        return (
          <button
            key={option}
            onClick={() => onChange(option)}
            aria-pressed={isActive}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              isActive
                ? "border-transparent text-white gradient-rule"
                : "border-black/10 bg-white/70 text-[var(--color-body)] hover:border-[var(--color-accent-solid)] hover:text-[var(--color-accent-solid)]"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
