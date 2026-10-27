import type { ReactNode } from "react";
import Link from "next/link";

// split() with two capture groups yields [text, label, href, text, label, href, ..., text].
const INLINE_LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

/** Renders content-file text containing links written as [label](/href). */
export function withLinks(text: string): ReactNode {
  const parts = text.split(INLINE_LINK);
  if (parts.length === 1) return text;
  return parts.map((part, i) => {
    if (i % 3 === 1) {
      return (
        <Link key={i} href={parts[i + 1]} className="underline underline-offset-4">
          {part}
        </Link>
      );
    }
    return i % 3 === 2 ? null : part;
  });
}
