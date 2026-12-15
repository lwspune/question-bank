import { unstable_cache } from "next/cache";
import { SITE_URL } from "@/lib/brand";
import { sitemapXml } from "@/lib/sites/intlSitemap";
import { listQuestionPageUrls } from "@/lib/questionPages/query";
import { QUESTION_PAGE_PILOT } from "@/lib/questionPages/pilot";
import { parseQuestionSitemapFile } from "@/lib/questionPages/sitemap";

/**
 * One live exam's question pages, /questions-sitemap/<exam>.xml, listed by the
 * index at /questions-sitemap.xml (QUESTION_PAGES_SPEC.md section 9). An exam
 * that is not live is a 404, so a wave stays unlisted until it is released.
 *
 * Dynamic, so the build never reads production for it (a build that read
 * production took the database down twice); the list itself is cached a day,
 * one entry per exam to stay under the data cache's 2 MB item limit.
 */
export const dynamic = "force-dynamic";

const cachedUrls = (examSlug: string) =>
  unstable_cache(() => listQuestionPageUrls(examSlug), ["question-pages-sitemap", examSlug], { revalidate: 86400 })();

export async function GET(_req: Request, ctx: { params: Promise<{ file: string }> }) {
  const examSlug = parseQuestionSitemapFile((await ctx.params).file);
  if (!examSlug || !QUESTION_PAGE_PILOT.some((p) => p.examSlug === examSlug)) {
    return new Response("Not found", { status: 404 });
  }
  try {
    const paths = await cachedUrls(examSlug);
    const xml = sitemapXml(paths.map((p) => ({ url: `${SITE_URL}${p}` })));
    return new Response(xml, {
      headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=86400" },
    });
  } catch (err) {
    console.error("[question pages] sitemap failed", examSlug, err instanceof Error ? err.message : err);
    return new Response("Sitemap unavailable", { status: 503 });
  }
}
