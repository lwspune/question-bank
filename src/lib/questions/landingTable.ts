/**
 * Assemble the chapter landing table from bulk reads: pure, no database.
 *
 * listChapterLandings (landing.ts) reads exams, subjects, chapters and ONE
 * stats call (get_chapter_landing_stats, migration 0275), then hands them here.
 * The rules are the ones the old per-subject loop applied, unchanged:
 *   - exams in registry order; an exam missing from the database is skipped;
 *   - subjects and chapters in the order the database returned them (by name),
 *     the first of any two whose names make the same slug kept;
 *   - a practice-only exam counts its practice questions, any other exam its
 *     past-year questions;
 *   - a chapter needs `minQuestions` PUBLIC questions of that kind for a page.
 * Spec: tests/landing-table.test.ts.
 */
import { slugifyName, dedupeBySlug } from "@/lib/questions/slugs";
import type { ChapterProfile } from "@/lib/questions/landingSummary";

export type ChapterLanding = {
  examSlug: string;
  subjectSlug: string;
  chapterSlug: string;
  examName: string;
  subjectName: string;
  chapterName: string;
  examId: string;
  subjectId: string;
  chapterId: string;
  questionCount: number;
  /** Practice-only exams (textbook/worksheet banks) have no PYQ corpus. */
  practiceOnly: boolean;
  /**
   * A PYQ chapter's PUBLIC practice questions, for the page's "Practice
   * questions" link (2026-12-04), from the same stats call. 0 on a
   * practice-only exam, whose page is its practice bank. Optional because a
   * table cached before it was added has none: read it as `?? 0`.
   */
  practiceCount?: number;
  /**
   * ISO timestamp of the newest PUBLIC question in this chapter. This is the
   * page's honest last-modified date: a landing page changes when questions are
   * ingested into its chapter.
   *
   * `questions` has no `updated_at` column, so an EDIT to an existing question
   * (a key flip, a solution rewrite) does not move this. That under-claims
   * rather than over-claims, which is the safe direction — see
   * src/lib/seo/lastmod.ts.
   */
  lastAdded: string | null;
  /** Years covered, distinct papers and the difficulty split (migrations 0126, 0275). */
  profile: ChapterProfile | null;
};

/** One row of get_chapter_landing_stats (migration 0275). */
export type LandingStatsRow = {
  exam_id: string;
  subject_id: string;
  chapter_id: string;
  question_kind: "pyq" | "practice";
  q_count: number;
  last_added: string | null;
  min_year: number | null;
  max_year: number | null;
  sittings: number;
  easy_count: number;
  moderate_count: number;
  hard_count: number;
};

export type LandingExam = { slug: string; examName: string; practiceOnly: boolean };
export type LandingSubject = { id: string; name: string; exam_id: string };
export type LandingChapter = { id: string; name: string; subject_id: string };

export type LandingTableInput = {
  exams: readonly LandingExam[];
  examIdByName: ReadonlyMap<string, string>;
  /** Ordered by name, as the database returned them. */
  subjects: readonly LandingSubject[];
  /** Ordered by name, as the database returned them. */
  chapters: readonly LandingChapter[];
  stats: readonly LandingStatsRow[];
  minQuestions: number;
};

function groupBy<T>(rows: readonly T[], key: (row: T) => string): Map<string, T[]> {
  const out = new Map<string, T[]>();
  for (const row of rows) {
    const k = key(row);
    const list = out.get(k);
    if (list) list.push(row);
    else out.set(k, [row]);
  }
  return out;
}

export function buildChapterLandings(input: LandingTableInput): ChapterLanding[] {
  const subjectsByExam = groupBy(input.subjects, (s) => s.exam_id);
  const chaptersBySubject = groupBy(input.chapters, (c) => c.subject_id);
  const statsByKey = new Map(
    input.stats.map((r) => [`${r.exam_id}|${r.subject_id}|${r.chapter_id}|${r.question_kind}`, r])
  );

  const landings: ChapterLanding[] = [];

  for (const exam of input.exams) {
    const examId = input.examIdByName.get(exam.examName);
    if (!examId) continue; // Registered in code but not yet seeded in the DB.
    const kind = exam.practiceOnly ? "practice" : "pyq";

    for (const subject of dedupeBySlug(subjectsByExam.get(examId) ?? [])) {
      for (const chapter of dedupeBySlug(chaptersBySubject.get(subject.id) ?? [])) {
        const row = statsByKey.get(`${examId}|${subject.id}|${chapter.id}|${kind}`);
        const questionCount = row?.q_count ?? 0;
        if (!row || questionCount < input.minQuestions) continue;
        landings.push({
          examSlug: exam.slug,
          subjectSlug: slugifyName(subject.name),
          chapterSlug: slugifyName(chapter.name),
          examName: exam.examName,
          subjectName: subject.name,
          chapterName: chapter.name,
          examId,
          subjectId: subject.id,
          chapterId: chapter.id,
          questionCount,
          practiceOnly: exam.practiceOnly,
          practiceCount: exam.practiceOnly
            ? 0
            : (statsByKey.get(`${examId}|${subject.id}|${chapter.id}|practice`)?.q_count ?? 0),
          lastAdded: row.last_added,
          profile: {
            minYear: row.min_year,
            maxYear: row.max_year,
            sittings: row.sittings,
            easy: row.easy_count,
            moderate: row.moderate_count,
            hard: row.hard_count,
          },
        });
      }
    }
  }

  return landings;
}
