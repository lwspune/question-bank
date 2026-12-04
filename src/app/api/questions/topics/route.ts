/**
 * GET /api/questions/topics (2026-12-04): a PYQs chapter page's topics for
 * the year button the student tapped (Last 5 years, Last 3 years, the latest
 * year), in the shape the page renders (ChapterTopics).
 *
 *   ?exam=<slug>&subject=<slug>&chapter=<slug>[&from=Y][&to=Y]
 *
 * All years is the page itself, so a year is required. Like the page and
 * /api/questions/topic: the chapter resolves from the cached landing table,
 * the anon client reads PUBLIC questions only, and the CDN keeps a response
 * for a day (four year buttons a chapter at most).
 */
import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import { getChapterLanding, landingHref } from "@/lib/questions/landing";
import { resolveResourcesById } from "@/lib/links/questionResources";
import { getPaperLinksForQuestions } from "@/lib/questions/paperLinks";
import { questionPageLinks } from "@/lib/questionPages/query";
import { loadChapterTopics } from "@/lib/pyqs/chapterServer";
import { topicLine } from "@/lib/pyqs/topics";
import { parseTopicYearsRequest } from "@/lib/pyqs/topicRequest";

const CACHE = "public, s-maxage=86400, stale-while-revalidate=3600";

export async function GET(request: NextRequest) {
  const req = parseTopicYearsRequest(request.nextUrl.searchParams);
  if (!req.ok) return NextResponse.json({ error: req.error }, { status: 400 });

  try {
    const landing = await getChapterLanding(req.examSlug, req.subjectSlug, req.chapterSlug);
    if (!landing) return NextResponse.json({ error: "Unknown chapter." }, { status: 404 });
    // A practice bank has no years to pick.
    if (landing.practiceOnly) return NextResponse.json({ error: "No years here." }, { status: 404 });

    const chapter = await loadChapterTopics(landing.chapterId, "pyq", { yearFrom: req.yearFrom, yearTo: req.yearTo });
    const rows = [...chapter.rows.values()];
    const paperLinks = await getPaperLinksForQuestions(createSupabaseAnonClient(), rows);
    const topics = chapter.topics.map((t, i) => ({
      subtopicId: t.subtopicId,
      name: t.name,
      // No per-paper estimate here: the chapter's weight is over all its years.
      line: topicLine({ count: t.count, chapterCount: 0, weight: null, noun: "PYQs" }),
      count: t.count,
      rows: t.questionIds.slice(0, chapter.plan[i]).flatMap((id) => chapter.rows.get(id) ?? []),
    }));
    return NextResponse.json(
      {
        topics,
        resourcesById: resolveResourcesById(rows),
        paperLinks: Object.fromEntries(paperLinks),
        pageLinks: Object.fromEntries(questionPageLinks(rows, landingHref(landing))),
      },
      { headers: { "Cache-Control": CACHE } }
    );
  } catch (e) {
    console.error("chapter topics by year failed", request.nextUrl.search, e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "Could not load these questions." }, { status: 500 });
  }
}
