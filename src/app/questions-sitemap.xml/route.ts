import { unstable_cache } from "next/cache";
import { SITE_URL } from "@/lib/brand";
import { sitemapXml } from "@/lib/sites/intlSitemap";
import { listQuestionPageUrls } from "@/lib/questionPages/query";
import { QUESTION_PAGE_PILOT } from "@/lib/questionPages/pilot";

/**
 * The question-page pilot's own sitemap (QUESTION_PAGES_SPEC.md section 5):
 * ~15k URLs, one per pilot question. Bing first (owner, 2026-12-01): it is
 * submitted to Bing Webmaster Tools and IndexNow by hand, and deliberately NOT
 * listed in robots.txt or the main sitemap, which Google reads. Add it there
 * when GOOGLE_INDEXES_QUESTION_PAGES flips.
 *
 * Dynamic, so the build never reads production for it (a build that read
 * production took the database down twice); the list itself is cached a day.
 */
export const dynamic = "force-dynamic";

/** One cached list per exam (see listQuestionPageUrls: the 2 MB item limit). */
const cachedUrls = (examSlug: string) =>
  unstable_cache(() => listQuestionPageUrls(examSlug), ["question-pages-sitemap", examSlug], { revalidate: 86400 })();

export async function GET() {
  try {
    const paths = (await Promise.all(QUESTION_PAGE_PILOT.map((p) => cachedUrls(p.examSlug)))).flat();
    const xml = sitemapXml(paths.map((p) => ({ url: `${SITE_URL}${p}` })));
    return new Response(xml, {
      headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=86400" },
    });
  } catch (err) {
    console.error("[question pages] sitemap failed", err instanceof Error ? err.message : err);
    return new Response("Sitemap unavailable", { status: 503 });
  }
}
