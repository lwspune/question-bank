/**
 * The pages to compare before and after each step of CLOUDFLARE_MOVE_SPEC.md Phase 2 (the notes
 * move out of the code), so a step can be shown to change nothing a visitor or a search engine
 * reads. Feeds `npm run audit:page-weight -- --html-diff --pages=...` (Rule A of the SEO rule).
 *
 * Per notes subject: its page, its first and last chapter, the first topic of the first chapter
 * and the last topic of the last chapter. Plus every route the content-reach baseline names that
 * has no [param] in its path, as a URL. Routes with a [param] outside the notes subject pages
 * (formula, print, board, ...) are returned apart: pick their pages by hand.
 *
 * IMAT subjects live on the intl site (`site: "intl"`): returned apart, to fetch from that host.
 * Pure. scripts/notes/parity-pages.ts plugs in the generated index and the baseline.
 */
export type ParityChapter = { subjectRoute: string; chapterSlug: string; slugs: readonly string[] };

export type ParityPages = { www: string[]; intl: string[]; needParams: string[] };

/** src/app/<a>/<b>/page.tsx -> /<a>/<b>, route groups dropped; sitemap.ts -> /sitemap.xml. null for non-pages. */
export function routeFileToPath(file: string): string | null {
  const m = file.match(/^src\/app\/(.*?)(?:\/)?(page\.tsx|page\.ts|sitemap\.ts|robots\.ts)$/);
  if (!m) return null;
  const segs = m[1].split("/").filter((s) => s && !/^\(.*\)$/.test(s));
  const base = "/" + segs.join("/");
  if (m[2] === "sitemap.ts") return (segs.length ? base : "") + "/sitemap.xml";
  if (m[2] === "robots.ts") return "/robots.txt";
  return base === "/" ? "/" : base;
}

const isImat = (subjectRoute: string) => subjectRoute.startsWith("imat-");

export function parityPages(chapters: readonly ParityChapter[], reachingRoutes: readonly string[]): ParityPages {
  const www = new Set<string>(["/notes"]);
  const intl = new Set<string>();
  const needParams = new Set<string>();

  const bySubject = new Map<string, ParityChapter[]>();
  for (const c of chapters) {
    const list = bySubject.get(c.subjectRoute);
    if (list) list.push(c);
    else bySubject.set(c.subjectRoute, [c]);
  }
  for (const [s, list] of bySubject) {
    const into = isImat(s) ? intl : www;
    const first = list[0];
    const last = list[list.length - 1];
    into.add(`/notes/${s}`);
    into.add(`/notes/${s}/${first.chapterSlug}`);
    into.add(`/notes/${s}/${last.chapterSlug}`);
    if (first.slugs.length) into.add(`/notes/${s}/${first.chapterSlug}/${first.slugs[0]}`);
    if (last.slugs.length) into.add(`/notes/${s}/${last.chapterSlug}/${last.slugs[last.slugs.length - 1]}`);
  }

  for (const file of reachingRoutes) {
    const p = routeFileToPath(file);
    if (p === null) continue; // an API route, a layout or an image: no page of its own to compare
    if (p.includes("[")) {
      // Chapter and topic pages are covered above, by real chapters (one shared route since
      // ARCHITECTURE_SPEC.md 1.7); /notes/[slug] stays listed for its exam hubs.
      if (!/^\/notes\/\[slug\]\/\[chapterSlug\](\/\[subtopicSlug\])?$/.test(p)) needParams.add(p);
      continue;
    }
    if (/^\/notes\/imat-/.test(p)) intl.add(p);
    else www.add(p);
  }
  return { www: [...www].sort(), intl: [...intl].sort(), needParams: [...needParams].sort() };
}
