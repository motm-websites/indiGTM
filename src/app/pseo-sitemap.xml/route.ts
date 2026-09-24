import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const SITE_URL = "https://indigtm.com";
const PSEO_DIR = path.join(process.cwd(), "pseo-pages");

// Generated at build time from whatever .html files exist in /pseo-pages,
// so every deploy picks up newly published PSEO pages automatically.
export const dynamic = "force-static";

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toValidDate(value: string | undefined) {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

// Prefer the page's own structured-data dates (stable across git checkouts),
// falling back to the file's modification time.
async function getLastModified(filePath: string) {
  const html = await readFile(filePath, "utf8");
  const modified = html.match(/"dateModified"\s*:\s*"([^"]+)"/)?.[1];
  const published = html.match(/"datePublished"\s*:\s*"([^"]+)"/)?.[1];
  return toValidDate(modified) ?? toValidDate(published) ?? (await stat(filePath)).mtime;
}

async function getPseoPages() {
  let entries;
  try {
    entries = await readdir(PSEO_DIR, { withFileTypes: true });
  } catch {
    return [];
  }

  const files = [
    ...new Set(
      entries
        .filter((entry) => entry.isFile() && !entry.name.startsWith(".") && entry.name.toLowerCase().endsWith(".html"))
        .map((entry) => entry.name),
    ),
  ].sort();

  return Promise.all(
    files.map(async (file) => ({
      url: `${SITE_URL}/pseo-pages/${encodeURIComponent(file)}`,
      lastModified: await getLastModified(path.join(PSEO_DIR, file)),
    })),
  );
}

export async function GET() {
  const pages = await getPseoPages();

  const urls = pages
    .map(
      (page) =>
        `<url>\n<loc>${escapeXml(page.url)}</loc>\n<lastmod>${page.lastModified.toISOString()}</lastmod>\n</url>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml" },
  });
}
