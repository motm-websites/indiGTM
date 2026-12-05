import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ArticleBlock, FaqItem } from "@/content/blog";
import { withLinks } from "@/lib/inlineLinks";

// split() with one capture group yields [text, bold, text, bold, ..., text].
const BOLD = /\*\*([^*]+)\*\*/g;

/** Renders **bold** spans and [label](/href) links in content text. */
function formatInline(text: string): ReactNode {
  const parts = text.split(BOLD);
  if (parts.length === 1) return withLinks(text);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-[var(--color-heading)]">
        {withLinks(part)}
      </strong>
    ) : (
      <span key={i}>{withLinks(part)}</span>
    )
  );
}

export function ArticleBody({ blocks, faq }: { blocks: ArticleBlock[]; faq?: FaqItem[] }) {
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
                    <span>{formatInline(item)}</span>
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="flex flex-col gap-3 pl-1">
                {block.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full gradient-rule text-xs font-semibold text-white">
                      {j + 1}
                    </span>
                    <span>{formatInline(item)}</span>
                  </li>
                ))}
              </ol>
            );
          case "table":
            return (
              <div
                key={i}
                className="overflow-x-auto rounded-[1.25rem] border border-black/[0.06] bg-[var(--color-card)]"
              >
                <table className="w-full min-w-[32rem] border-collapse text-left text-base">
                  <thead>
                    <tr className="bg-[var(--color-dark)] text-white">
                      {block.headers.map((header, j) => (
                        <th key={j} scope="col" className="px-4 py-3 text-sm font-semibold">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr key={r} className="border-t border-black/[0.06] align-top">
                        {row.map((cell, c) =>
                          c === 0 && block.rowHeaders ? (
                            <th
                              key={c}
                              scope="row"
                              className="px-4 py-3 font-semibold text-[var(--color-heading)]"
                            >
                              {formatInline(cell)}
                            </th>
                          ) : (
                            <td key={c} className="px-4 py-3">
                              {formatInline(cell)}
                            </td>
                          )
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "callout":
            return (
              <aside
                key={i}
                className="mt-4 rounded-[1.25rem] border border-black/[0.06] bg-[var(--color-card)] p-7"
              >
                <p className="mb-2 text-xl font-semibold text-[var(--color-heading)]">{block.title}</p>
                <p className="mb-6">{formatInline(block.text)}</p>
                <div className="flex flex-wrap gap-3">
                  {block.links.map((link, j) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={j === 0 ? "btn-primary" : "btn-secondary"}
                    >
                      {link.label}
                      {j === 0 && <ArrowRight className="h-4 w-4" />}
                      {j === 0 && <span className="btn-shine" />}
                    </Link>
                  ))}
                </div>
              </aside>
            );
          case "p":
          default:
            return (
              <p key={i} className={block.italic ? "italic" : undefined}>
                {formatInline(block.text)}
              </p>
            );
        }
      })}

      {faq && faq.length > 0 && (
        <>
          <h2 className="mt-6 text-2xl font-bold text-[var(--color-heading)]">Frequently Asked Questions</h2>
          {faq.map((item) => (
            <div key={item.question} className="flex flex-col gap-2">
              <h3 className="mt-2 text-xl font-semibold text-[var(--color-heading)]">{item.question}</h3>
              <p>{item.answer}</p>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
