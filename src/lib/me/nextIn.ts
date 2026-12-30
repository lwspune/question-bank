/**
 * "Next in Maths" on Home (2026-12-30): the chapters not started in the subject
 * the student is studying, worth the most first. Pure. Spec:
 * tests/me-next-in.test.ts.
 *
 * It is the Map tab's "Not started" list (the same chapters, by the same rule
 * and order), because that list's Start button got 957 taps in 14 days against
 * 30 on Home's "Start next", which ranked the whole exam: only 3 of 16 busy
 * students saw their own subject first, and exams with no published paper
 * (HSC, CBSE) got no list at all.
 */
import { getExamBySlug } from "@/lib/exam/examContext";
import type { StudyingPlace } from "./continue";
import { rankNotStarted, type ChapterWeight, type NotStartedChapter } from "./startNext";
import { subjectSyllabus } from "./syllabus";

export type NextIn = StudyingPlace & {
  /** The exam as the student reads it; `exam` is its name in the bank. */
  examLabel: string;
  chapters: NotStartedChapter[];
};

type IndexChapter = {
  examSlug: string;
  examName: string;
  subjectName: string;
  chapterName: string;
  chapterId: string;
  questionCount: number;
};

export function nextInSubject(input: {
  place: StudyingPlace | null;
  lanes: Parameters<typeof subjectSyllabus>[0]["lanes"];
  chapters: readonly IndexChapter[];
  /** The exam's chapter weights; empty with no published paper. */
  weights: readonly ChapterWeight[];
}): NextIn | null {
  const { place, lanes, chapters, weights } = input;
  if (!place) return null;
  const line = subjectSyllabus({ lanes, chapters, exam: place.exam, subject: place.subject });
  if (!line || line.notStartedChapters.length === 0) return null;
  const slug = line.notStartedChapters[0].examSlug;
  return {
    ...place,
    examLabel: getExamBySlug(slug)?.displayName ?? place.exam,
    chapters: rankNotStarted(line.notStartedChapters, weights.filter((w) => w.subject === place.subject)),
  };
}
