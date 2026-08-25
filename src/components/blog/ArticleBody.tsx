import type { ArticleBlock } from "@/content/blog";

export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="flex flex-col gap-5 text-lg leading-relaxed text-[var(--color-body)]">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return (
              <h2 key={i} className="mt-6 text-2xl font-bold text-[var(--color-heading)]">
                {block.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="mt-2 text-xl font-semibold text-[var(--color-heading)]">
                {block.text}
              </h3>
            );
          case "ul":
            return (
              <ul key={i} className="flex flex-col gap-2.5 pl-1">
                {block.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full gradient-rule" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
          case "p":
          default:
            return <p key={i}>{block.text}</p>;
        }
      })}
    </div>
  );
}
