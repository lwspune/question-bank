/**
 * Which exam and subject the Map tab (/me/map) opens on, and the pills it
 * offers. Pure. Spec: tests/me-map-syllabus.test.ts.
 *
 * Built on buildLaneNav (the lanes the student answered in) plus the chapter
 * index of their exams (every chapter with a question, the PYQs pages' daily
 * copy). Before 2026-12-08 the Map knew the lanes alone, so Home's
 * "Biology 0 of 15" row, which links to `?exam=NDA&subject=Biology`, opened on
 * the student's busiest subject instead: Biology had no lane to match. A
 * subject or exam from the index now opens with no lane, and the page shows
 * its chapter line and its not-started list.
 *
 * Answered subjects and exams come first, in buildLaneNav's own order; the
 * rest follow. With no index (intl, or a failed read) this is buildLaneNav.
 * With no lanes at all the page keeps its empty state, as before.
 */
import type { Lane } from "@/lib/performance/compute";
import { buildLaneNav } from "@/lib/performance/laneNav";

type IndexChapter = { examName: string; subjectName: string };

export type MapSubject = { subject: string; lane: Lane | null };

export type MapNav = {
  /** Exam names: answered ones busiest first, then the rest by name. */
  exams: string[];
  selectedExam: string | null;
  subjects: MapSubject[];
  selected: MapSubject | null;
};

export function buildMapNav(input: {
  lanes: Lane[];
  latestExam: string | null;
  want: { exam?: string; subject?: string };
  /** The chapter index, already narrowed to the student's exams. */
  index: readonly IndexChapter[];
}): MapNav {
  const { lanes, latestExam, want, index } = input;
  if (lanes.length === 0) return { exams: [], subjects: [], selected: null, selectedExam: null };

  const laneNav = buildLaneNav(lanes, latestExam, want);
  const laneExams = laneNav.exams.map((e) => e.exam);
  const indexExams = [...new Set(index.map((c) => c.examName))]
    .filter((e) => !laneExams.includes(e))
    .sort((a, b) => a.localeCompare(b));
  const exams = [...laneExams, ...indexExams];

  const selectedExam = want.exam && indexExams.includes(want.exam) ? want.exam : laneNav.selectedExam;
  const laneSubjects = selectedExam === laneNav.selectedExam ? laneNav.subjects : [];

  const counts = new Map<string, number>();
  for (const c of index) {
    if (c.examName !== selectedExam) continue;
    counts.set(c.subjectName, (counts.get(c.subjectName) ?? 0) + 1);
  }
  const answered = new Set(laneSubjects.map((l) => l.subject));
  const others = [...counts.entries()]
    .filter(([s]) => !answered.has(s))
    .sort(([a, na], [b, nb]) => nb - na || a.localeCompare(b))
    .map(([subject]) => ({ subject, lane: null }));

  const subjects: MapSubject[] = [...laneSubjects.map((l) => ({ subject: l.subject, lane: l })), ...others];
  const selected = subjects.find((s) => s.subject === want.subject) ?? subjects[0] ?? null;
  return { exams, selectedExam, subjects, selected };
}

/**
 * The exam the Map opens on when no link names one: the nav's own pick if it
 * is in Focus, else the first Focus exam the map has (owner, 2026-12-14). With
 * no Focus list, or none of it here, the nav's own pick.
 */
export function focusDefaultExam(input: {
  navExams: readonly string[];
  /** The student's Focus exams, by database name. Empty: no Focus list. */
  focusExams: readonly string[];
  selectedExam: string | null;
}): string | null {
  const { navExams, focusExams, selectedExam } = input;
  if (selectedExam && focusExams.includes(selectedExam)) return selectedExam;
  return navExams.find((e) => focusExams.includes(e)) ?? selectedExam;
}
