/**
 * Data layer for the public `/questions/<exam>/<subject>/<chapter>` landing pages.
 *
 * WHY THESE PAGES EXIST — two problems, one fix:
 *   1. COST. `/browse` reads `searchParams`, which in the App Router forces a
 *      fresh server render on every single hit, forever. It is the busiest route
 *      on the site and can never be cached. These pages take their filters from
 *      the PATH instead, so each one is built once and then served from cache.
 *   2. DISCOVERY. Every question in the bank currently sits behind a query string
 *      full of UUIDs, and the sitemap contains exactly one `/browse` URL. Google
 *      has ~one page to rank for a bank of ~24k questions. These give it ~250
 *      real, keyword-bearing pages instead.
 *
 * `/browse` is untouched and remains the interactive tool (all filters, private
 * questions for staff, the download dialog). These are read-only shop windows.
 *
 * VISIBILITY: everything here reads through the ANON client, so only PUBLIC
 * questions are ever counted or shown. That is correct by construction for a
 * public landing page — and it is also what makes the pages cacheable, since a
 * cookie-bound client cannot be used inside `unstable_cache`.
 */
import { unstable_cache } from "next/cache";
import { singleFlight } from "@/lib/cache/singleFlight";
import { buildFailureMemoMs } from "@/lib/cache/buildPhase";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import { EXAM_REGISTRY, isPracticeOnlyExam } from "@/lib/exam/examContext";
import { queryQuestions, type QueryResult } from "@/lib/questions/query";
import { parseFilters } from "@/lib/questions/filters";
import type { LandingSubtopic } from "@/lib/questions/landingSummary";
import { readAllPages } from "@/lib/supabase/readAllPages";
import {
  buildChapterLandings,
  type ChapterLanding,
  type LandingChapter,
  type LandingStatsRow,
  type LandingSubject,
} from "@/lib/questions/landingTable";

// The landing threshold lives in landingMin.ts so pure code (shortChapters.ts) can read it without this module.
import { MIN_QUESTIONS_FOR_LANDING } from "@/lib/questions/landingMin";
export { MIN_QUESTIONS_FOR_LANDING };

/** How many questions each landing page renders before pointing at /browse. */
export const LANDING_PAGE_SIZE = 50;

/** Cached for a day — new chapters arrive via ingest, not by the minute. */
const LANDING_TTL_SECONDS = 86400;

export type { ChapterLanding } from "@/lib/questions/landingTable";

/**
 * Build the full routing table: every chapter with enough PUBLIC questions to
 * deserve a page, addressed by slug.
 *
 * Five bulk reads, then pure assembly (buildChapterLandings): exams, subjects,
 * chapters (paged: past 1000 rows) and ONE stats call,
 * get_chapter_landing_stats (migration 0275), which returns every chapter's
 * count, newest question, years, papers and difficulty split as one jsonb array
 * (jsonb because ~3,450 rows would pass PostgREST's 1000-row cap silently).
 *
 * It used to ask about each of ~321 subjects in turn, four calls each: 36.6 s
 * and about 7 GB of pages read per build, ~40 builds on 2026-11-19, the day the
 * database ran out of disk budget and stopped answering. The guard in
 * tests/landing-table.test.ts fails if the per-subject calls come back.
 *
 * A failed read THROWS rather than returning a short table: unstable_cache
 * keeps the previous table on a throw, whereas a short table would be cached
 * for a day and drop every landing page and sitemap entry it lost.
 *
 * Shared while in progress (`listChapterLandings` below): every /questions and
 * /notes page calls this, a build starts hundreds of them at once, and the
 * cache fills only after the first load finishes. Unshared, the ~475-request
 * table ran ~9 times per healthy build and ~58 times when the database was
 * slow (2026-10-06), two thirds of that build's requests.
 */
/** The routing table, uncached: for scripts outside Next (no incremental cache). Pages use listChapterLandings. */
export async function readChapterLandingsUncached(
  minQuestions: number = MIN_QUESTIONS_FOR_LANDING
): Promise<ChapterLanding[]> {
  const db = createSupabaseAnonClient();

  const [examRes, subjects, chapters, statsRes] = await Promise.all([
    db.from("exams").select("id, name"),
    readAllPages<LandingSubject>((from, to) =>
      db.from("subjects").select("id, name, exam_id").order("name").order("id").range(from, to)
    ),
    readAllPages<LandingChapter>((from, to) =>
      db.from("chapters").select("id, name, subject_id").order("name").order("id").range(from, to)
    ),
    db.rpc("get_chapter_landing_stats"),
  ]);
  if (examRes.error) throw new Error(`[landing] exams read failed: ${examRes.error.message}`);
  if (statsRes.error) throw new Error(`[landing] chapter stats read failed: ${statsRes.error.message}`);

  return buildChapterLandings({
    exams: EXAM_REGISTRY.map((exam) => ({
      slug: exam.slug,
      examName: exam.examName,
      practiceOnly: isPracticeOnlyExam(exam.examName),
    })),
    examIdByName: new Map((examRes.data ?? []).map((e) => [e.name, e.id])),
    subjects,
    chapters,
    stats: (statsRes.data ?? []) as LandingStatsRow[],
    minQuestions,
  });
}

const loadChapterLandings = unstable_cache(readChapterLandingsUncached, ["questions-landing", "chapter-index-v2"], {
  revalidate: LANDING_TTL_SECONDS,
});

export function listChapterLandings(): Promise<ChapterLanding[]> {
  return singleFlight("questions-landing", loadChapterLandings, {
    rememberFailureMs: buildFailureMemoMs(),
  });
}

/**
 * EVERY chapter with at least one question, for the PYQs exam page
 * (/questions/<exam>, 2026-12-04), which lists the small chapters too: they
 * link to the question tool rather than to a page (lib/pyqs/examChapters).
 *
 * The same five bulk reads as the landing table, with no 15-question floor,
 * under a cache of its own: the landing list, the sitemap and their cache are
 * untouched. Slim rows, so the cached copy stays well under the data cache's
 * 2 MB entry limit (~3,450 chapters).
 */
export type ExamChapterIndexRow = Pick<
  ChapterLanding,
  "examSlug" | "examName" | "subjectSlug" | "subjectName" | "chapterSlug" | "chapterName" | "chapterId" | "examId" | "questionCount" | "practiceOnly"
> & { minYear: number | null; maxYear: number | null };

async function readAllChapterRowsUncached(): Promise<ExamChapterIndexRow[]> {
  return (await readChapterLandingsUncached(1)).map((l) => ({
    examSlug: l.examSlug,
    examName: l.examName,
    subjectSlug: l.subjectSlug,
    subjectName: l.subjectName,
    chapterSlug: l.chapterSlug,
    chapterName: l.chapterName,
    chapterId: l.chapterId,
    examId: l.examId,
    questionCount: l.questionCount,
    practiceOnly: l.practiceOnly,
    minYear: l.profile?.minYear ?? null,
    maxYear: l.profile?.maxYear ?? null,
  }));
}

const loadAllChapterRows = unstable_cache(readAllChapterRowsUncached, ["questions-landing", "all-chapter-index"], {
  revalidate: LANDING_TTL_SECONDS,
});

/** One exam's chapters, every one with a question, from the shared daily copy. */
export async function listExamChapters(examSlug: string): Promise<ExamChapterIndexRow[]> {
  const all = await singleFlight("questions-all-chapters", loadAllChapterRows, {
    rememberFailureMs: buildFailureMemoMs(),
  });
  return all.filter((r) => r.examSlug === examSlug.toLowerCase());
}

/** Every exam's chapters, every one with a question: the PYQs index's exam cards (2026-12-04). */
export function listAllChapterRows(): Promise<ExamChapterIndexRow[]> {
  return singleFlight("questions-all-chapters", loadAllChapterRows, {
    rememberFailureMs: buildFailureMemoMs(),
  });
}

/** The exams with at least one chapter, for the exam pages' static build. */
export async function listExamsWithChapters(): Promise<string[]> {
  const all = await singleFlight("questions-all-chapters", loadAllChapterRows, {
    rememberFailureMs: buildFailureMemoMs(),
  });
  return [...new Set(all.map((r) => r.examSlug))];
}

/**
 * Resolve a URL back to its chapter. The routing table above IS the lookup —
 * one cached read resolves all three segments, so a request costs no extra
 * taxonomy queries.
 */
export async function getChapterLanding(
  examSlug: string,
  subjectSlug: string,
  chapterSlug: string
): Promise<ChapterLanding | null> {
  const all = await listChapterLandings();
  return (
    all.find(
      (l) =>
        l.examSlug === examSlug.toLowerCase() &&
        l.subjectSlug === subjectSlug.toLowerCase() &&
        l.chapterSlug === chapterSlug.toLowerCase()
    ) ?? null
  );
}

/** Sibling chapters in the same subject — the crawl path between landing pages. */
export async function getSiblingLandings(
  landing: ChapterLanding
): Promise<ChapterLanding[]> {
  const all = await listChapterLandings();
  return all.filter(
    (l) =>
      l.examSlug === landing.examSlug &&
      l.subjectSlug === landing.subjectSlug &&
      l.chapterSlug !== landing.chapterSlug
  );
}

/**
 * The ONE definition of "which questions is this landing page about".
 *
 * Both the page's own query and its "open in the full tool" link are derived
 * from this, so the two can never disagree — a student who clicks through sees
 * exactly the set they were just looking at, plus the rest.
 */
export function landingFilterParams(landing: ChapterLanding): URLSearchParams {
  return new URLSearchParams({
    examId: landing.examId,
    subjectId: landing.subjectId,
    chapterIds: landing.chapterId,
    kind: landing.practiceOnly ? "practice" : "pyq",
  });
}

/**
 * The chapter's questions. PUBLIC only (anon client) and capped — a landing page
 * is a shop window, not the whole tool; the rest are one click away in /browse.
 * Filters run through the same `parseFilters` the tool uses, so there is no
 * second interpretation of the same URL.
 */
export async function loadLandingQuestions(
  landing: ChapterLanding
): Promise<QueryResult> {
  return queryQuestions(
    createSupabaseAnonClient(),
    null,
    parseFilters(landingFilterParams(landing)),
    LANDING_PAGE_SIZE,
    { withRepeatLines: true }
  );
}

/**
 * The chapter's subtopics with their PUBLIC counts — the "most-asked
 * subtopics" line of the header. Counts come from the facet aggregate (never
 * from row payloads); names from one small `subtopics` read. Best-effort: a
 * failure returns [] and the header simply omits the line.
 */
export async function loadLandingSubtopics(
  landing: ChapterLanding
): Promise<LandingSubtopic[]> {
  const db = createSupabaseAnonClient();
  const { data: facets, error } = await db.rpc("get_subtopic_facets", {
    p_chapter_ids: [landing.chapterId],
    p_exam_id: landing.examId,
    p_subject_id: landing.subjectId,
    p_difficulties: null,
    p_pyq_years: null,
    p_q: null,
    p_kind: landing.practiceOnly ? "practice" : "pyq",
  });
  if (error) {
    console.warn(`[landing] subtopic facets failed for ${landing.chapterName}: ${error.message}`);
    return [];
  }
  const rows = (facets ?? []) as { subtopic_id: string; q_count: number }[];
  if (rows.length === 0) return [];

  const { data: names } = await db
    .from("subtopics")
    .select("id, name")
    .in(
      "id",
      rows.map((r) => r.subtopic_id)
    );
  const nameById = new Map((names ?? []).map((s) => [s.id as string, s.name as string]));
  return rows
    .filter((r) => nameById.has(r.subtopic_id))
    .map((r) => ({ name: nameById.get(r.subtopic_id)!, count: r.q_count }));
}

/** Deep link into the interactive tool with this chapter's filters pre-applied. */
export function browseHrefFor(landing: ChapterLanding): string {
  return `/browse?${landingFilterParams(landing).toString()}`;
}

/** Canonical path for a landing page. One place, so links and sitemap agree. */
export function landingHref(landing: ChapterLanding): string {
  return `/questions/${landing.examSlug}/${landing.subjectSlug}/${landing.chapterSlug}`;
}
