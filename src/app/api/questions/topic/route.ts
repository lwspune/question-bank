/**
 * GET /api/questions/topic (2026-12-04): the next 10 questions of one topic on
 * a PYQs chapter page, for its "Show more" button (ChapterTopics).
 *
 *   ?exam=<slug>&subject=<slug>&chapter=<slug>&topic=<uuid|none>&offset=N[&from=Y][&to=Y]
 *
 * from / to: the year button the student picked (2026-12-04).
 *
 * The chapter resolves from the cached landing table, so an unknown one costs
 * no read. The anon client: PUBLIC questions only, nothing personal, so the
 * CDN keeps a response for a day like the chapter page itself. Each row comes
 * with its notes/guide chips resolved here, on the server (the client must not
 * import the notes registry: QuestionListView's header), and its paper and
 * question-page links.
 */
import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import { getChapterLanding, landingHref } from "@/lib/questions/landing";
import { resolveResourcesById } from "@/lib/links/questionResources";
import { getPaperLinksForQuestions } from "@/lib/questions/paperLinks";
import { questionPageLinks } from "@/lib/questionPages/query";
import { loadTopicMore } from "@/lib/pyqs/chapterServer";
import { parseTopicMoreRequest } from "@/lib/pyqs/topicRequest";

const CACHE = "public, s-maxage=86400, stale-while-revalidate=3600";

export async function GET(request: NextRequest) {
  const req = parseTopicMoreRequest(request.nextUrl.searchParams);
  if (!req.ok) return NextResponse.json({ error: req.error }, { status: 400 });

  try {
    const landing = await getChapterLanding(req.examSlug, req.subjectSlug, req.chapterSlug);
    if (!landing) return NextResponse.json({ error: "Unknown chapter." }, { status: 404 });

    const rows = await loadTopicMore({
      chapterId: landing.chapterId,
      kind: landing.practiceOnly ? "practice" : "pyq",
      subtopicId: req.subtopicId,
      offset: req.offset,
      yearFrom: req.yearFrom,
      yearTo: req.yearTo,
    });
    const paperLinks = await getPaperLinksForQuestions(createSupabaseAnonClient(), rows);
    return NextResponse.json(
      {
        rows,
        resourcesById: resolveResourcesById(rows),
        paperLinks: Object.fromEntries(paperLinks),
        pageLinks: Object.fromEntries(questionPageLinks(rows, landingHref(landing))),
      },
      { headers: { "Cache-Control": CACHE } }
    );
  } catch (e) {
    console.error("topic more read failed", request.nextUrl.search, e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "Could not load these questions." }, { status: 500 });
  }
}
