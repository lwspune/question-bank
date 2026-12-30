/**
 * The reads behind Home's syllabus bars (2026-12-08). The rules are
 * lib/me/syllabus.ts.
 *
 * The student's side is the Map tab's chain (buildPerformance, then their
 * practice answers through withPractice), read with their own JWT; the staff
 * view of a student's Home passes the service-role client and reads that
 * student's. The chapter totals come from the PYQs pages' shared daily copy of
 * every chapter with a question (lib/questions/landing.ts), so no per-student
 * taxonomy read.
 */
import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getOwnPerformance } from "@/lib/performance/service";
import { fetchStudentPerformance } from "@/lib/performance/query";
import { fetchOwnPracticeEvidence, fetchStudentPracticeEvidence } from "@/lib/performance/practiceQuery";
import { buildPerformance, type Lane } from "@/lib/performance/compute";
import { withPractice } from "@/lib/performance/practice";
import { EMPTY_PRACTICE } from "@/lib/performance/types";
import { listAllChapterRows, type ExamChapterIndexRow } from "@/lib/questions/landing";
import type { Focus } from "./focus";
import { buildSyllabusBars, type SyllabusBars } from "./syllabus";

export async function loadSyllabusBars(
  db: SupabaseClient,
  userId: string,
  focus: Pick<Focus, "options" | "selected">,
  now: Date,
  opts: { staffView?: boolean } = {}
): Promise<{ bars: SyllabusBars | null; lanes: Lane[]; chapters: ExamChapterIndexRow[] } | null> {
  if (focus.options.length === 0) return null;
  const exams = new Set<string>(focus.options);
  const [payload, practice, index] = await Promise.all([
    opts.staffView ? fetchStudentPerformance(db, userId) : getOwnPerformance(),
    // A failed practice read shows what the mocks alone show, as the Map does.
    (opts.staffView ? fetchStudentPracticeEvidence(db, userId) : fetchOwnPracticeEvidence(db)).catch((e) => {
      console.error("syllabus practice read failed", e instanceof Error ? e.message : e);
      return EMPTY_PRACTICE;
    }),
    listAllChapterRows(),
  ]);
  if (!payload) return null;
  const lanes = withPractice(payload, buildPerformance(payload, now), practice, now).lanes;
  const chapters = index.filter((c) => exams.has(c.examSlug));
  // The bars, and what they were counted from: Home's "Next in" list
  // (lib/me/nextIn) is built from the same rows, so the two always agree.
  return {
    bars: buildSyllabusBars({ lanes, chapters, exams: focus.options, focus: focus.selected }),
    lanes,
    chapters,
  };
}
