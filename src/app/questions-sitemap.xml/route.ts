import { SITE_URL } from "@/lib/brand";
import { QUESTION_PAGE_PILOT } from "@/lib/questionPages/pilot";
import { questionSitemapPath, sitemapIndexXml } from "@/lib/questionPages/sitemap";

/**
 * The question pages' sitemap index (QUESTION_PAGES_SPEC.md section 9): one
 * file per live exam, /questions-sitemap/<exam>.xml. Bing first (owner,
 * 2026-12-01): it is submitted to Bing Webmaster Tools and IndexNow by hand,
 * and deliberately NOT listed in robots.txt or the main sitemap, which Google
 * reads. Add it there when GOOGLE_INDEXES_QUESTION_PAGES flips.
 *
 * It reads no database: the live exams are a constant. Each exam's own file
 * reads its list (app/questions-sitemap/[file]/route.ts).
 */
export const dynamic = "force-dynamic";

export function GET() {
  const xml = sitemapIndexXml(QUESTION_PAGE_PILOT.map((p) => `${SITE_URL}${questionSitemapPath(p.examSlug)}`));
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=86400" },
  });
}
