import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const SITE_URL = "https://indigtm.com";
const PSEO_DIR = path.join(process.cwd(), "src", "app", "pseo");
const PAGE_FILE = /^page\.(tsx|ts|jsx|js|mdx)$/;

// Generated at build time from the App Router routes under src/app/pseo,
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

// Use only the page's own structured-data dates, so layout/CSS/analytics changes never move them.
// No file-mtime fallback: mtime is checkout/build time and would rewrite dates on every deploy.
async function getLastModified(filePath: string) {
  const html = await readFile(filePath, "utf8");
  const modified = html.match(/\\?"dateModified\\?"\s*:\s*\\?"([^"\\]+)/)?.[1];
  const published = html.match(/\\?"datePublished\\?"\s*:\s*\\?"([^"\\]+)/)?.[1];
  return toValidDate(modified) ?? toValidDate(published);
}

// Recursively collect page files under src/app/pseo, mapping each to its URL path.
// Skips private (_x), dynamic ([x]) and parallel (@x) folders; route groups ((x)) add no segment.
async function findPageFiles(dir: string, segments: string[]): Promise<{ route: string; file: string }[]> {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return [];
  }

  const results: { route: string; file: string }[] = [];
  const pageFile = entries.find((entry) => entry.isFile() && PAGE_FILE.test(entry.name));
  if (pageFile) {
    results.push({ route: ["pseo", ...segments].join("/"), file: path.join(dir, pageFile.name) });
  }

  for (const entry of entries) {
    const name = entry.name;
    if (!entry.isDirectory() || /^[._@[]/.test(name)) continue;
    const isGroup = name.startsWith("(") && name.endsWith(")");
    results.push(...(await findPageFiles(path.join(dir, name), isGroup ? segments : [...segments, name])));
  }
  return results;
}

async function getPseoPages() {
  const byRoute = new Map<string, string>();
  for (const { route, file } of await findPageFiles(PSEO_DIR, [])) {
    if (!byRoute.has(route)) byRoute.set(route, file);
  }

  return Promise.all(
    [...byRoute.keys()].sort().map(async (route) => ({
      url: `${SITE_URL}/${route.split("/").map(encodeURIComponent).join("/")}`,
      lastModified: await getLastModified(byRoute.get(route)!),
    })),
  );
}

export async function GET() {
  const pages = await getPseoPages();

  const urls = pages
    .map(
      (page) =>
        `<url>\n<loc>${escapeXml(page.url)}</loc>\n${page.lastModified ? `<lastmod>${page.lastModified.toISOString()}</lastmod>\n` : ""}</url>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml" },
  });
}
