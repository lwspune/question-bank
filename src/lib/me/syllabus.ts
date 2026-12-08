/**
 * Home's syllabus bars (2026-12-08, owner): how far a student has got in each
 * exam, in place of the "Fix N mistakes" lead on the Today card. Pure. Spec:
 * tests/me-syllabus.test.ts.
 *
 * THE DENOMINATOR is every chapter of the exam that has a question (the PYQs
 * pages' daily chapter index), not only the chapters the student touched, which
 * is what the Map tab shows. So a bar says how much of the whole syllabus is
 * left, which the Map cannot.
 *
 * THE BANDS ARE THE MAP'S. Mastered is `bandOf` from masteryMap.ts (70%+ over
 * 3+ judged answers) applied to the chapter row; practising is any judged
 * answer short of that; not started is the rest. A chapter the student has
 * answered that the index does not hold (renamed, private) is left out, so the
 * three counts always add up to the total.
 *
 * Not a vanity count: a bar fills green only when the student gets better.
 */
import { getExamBySlug } from "@/lib/exam/examContext";
import { bandOf } from "@/lib/performance/masteryMap";

export type ChapterStatus = "mastered" | "practising" | "notStarted";

type ChapterEvidence = { chapter: string; judged: number; weightedScore: number };
type LaneEvidence = { exam: string; subject: string; chapters: readonly ChapterEvidence[] };
type IndexChapter = { examSlug: string; examName: string; subjectName: string; chapterName: string };

export type SyllabusRow = {
  key: string;
  label: string;
  href: string;
  mastered: number;
  practising: number;
  notStarted: number;
  total: number;
  /** Mastered + practising as a share of the track, 0-100. */
  filledPct: number;
};

export type SyllabusBars = {
  /** "exams" with All in focus, "subjects" with one exam. */
  scope: "exams" | "subjects";
  /** The focused exam's display name; null with All. */
  examLabel: string | null;
  rows: SyllabusRow[];
};

export function chapterStatus(row: ChapterEvidence | undefined): ChapterStatus {
  if (!row || row.judged <= 0) return "notStarted";
  return bandOf(row) === "mastered" ? "mastered" : "practising";
}

const keyOf = (exam: string, subject: string, chapter: string) => `${exam}\u0000${subject}\u0000${chapter}`;

function evidenceOf(lanes: readonly LaneEvidence[]): Map<string, ChapterEvidence> {
  const evidence = new Map<string, ChapterEvidence>();
  for (const lane of lanes) {
    for (const c of lane.chapters) evidence.set(keyOf(lane.exam, lane.subject, c.chapter), c);
  }
  return evidence;
}

const statusIn = (c: IndexChapter, evidence: Map<string, ChapterEvidence>) =>
  chapterStatus(evidence.get(keyOf(c.examName, c.subjectName, c.chapterName)));

function tally(chapters: readonly IndexChapter[], evidence: Map<string, ChapterEvidence>) {
  let mastered = 0;
  let practising = 0;
  for (const c of chapters) {
    const s = statusIn(c, evidence);
    if (s === "mastered") mastered++;
    else if (s === "practising") practising++;
  }
  const total = chapters.length;
  const filled = mastered + practising;
  const filledPct = filled === 0 ? 0 : Math.max(2, Math.round((filled / total) * 1000) / 10);
  return { mastered, practising, notStarted: total - filled, total, filledPct };
}

const mapHref = (exam: string, subject?: string) =>
  `/me/map?exam=${encodeURIComponent(exam)}${subject ? `&subject=${encodeURIComponent(subject)}` : ""}`;

export function buildSyllabusBars(input: {
  lanes: readonly LaneEvidence[];
  chapters: readonly IndexChapter[];
  /** The student's exams (slugs), in their chosen order. */
  exams: readonly string[];
  /** The exam in focus (slug); null for All. */
  focus: string | null;
}): SyllabusBars | null {
  const evidence = evidenceOf(input.lanes);
  const answered = [...evidence.values()].some((c) => c.judged > 0);
  // A student with nothing judged anywhere keeps the card's mock lead.
  if (!answered) return null;

  const bySlug = new Map<string, IndexChapter[]>();
  for (const c of input.chapters) {
    const list = bySlug.get(c.examSlug) ?? [];
    list.push(c);
    bySlug.set(c.examSlug, list);
  }
  const labelOf = (slug: string, fallback: string) => getExamBySlug(slug)?.displayName ?? fallback;

  if (input.focus) {
    const chapters = bySlug.get(input.focus) ?? [];
    if (chapters.length === 0) return null;
    const subjects = new Map<string, IndexChapter[]>();
    for (const c of chapters) {
      const list = subjects.get(c.subjectName) ?? [];
      list.push(c);
      subjects.set(c.subjectName, list);
    }
    const examName = chapters[0].examName;
    // Most chapters first (NDA's Mathematics, SSC's Quantitative Aptitude),
    // then by name: the index itself is alphabetical.
    const ordered = [...subjects.entries()].sort(
      ([a, la], [b, lb]) => lb.length - la.length || a.localeCompare(b)
    );
    const rows = ordered.map(([subject, list]) => ({
      key: subject,
      label: subject,
      href: mapHref(examName, subject),
      ...tally(list, evidence),
    }));
    return { scope: "subjects", examLabel: labelOf(input.focus, examName), rows };
  }

  const rows: SyllabusRow[] = [];
  for (const slug of input.exams) {
    const chapters = bySlug.get(slug);
    if (!chapters || chapters.length === 0) continue;
    const examName = chapters[0].examName;
    rows.push({ key: slug, label: labelOf(slug, examName), href: mapHref(examName), ...tally(chapters, evidence) });
  }
  return rows.length === 0 ? null : { scope: "exams", examLabel: null, rows };
}

/**
 * One subject's chapter line on the Map tab (2026-12-08): Home's subject row,
 * by the same tally, plus the chapters it counts as not started, so the Map's
 * "Not started" list is exactly the line's number. Null when the index holds
 * no chapter of that subject (intl, a failed read, a renamed subject).
 */
export function subjectSyllabus<C extends IndexChapter>(input: {
  lanes: readonly LaneEvidence[];
  chapters: readonly C[];
  /** The exam by name, as lanes carry it. */
  exam: string;
  subject: string;
}): (Omit<SyllabusRow, "key" | "label" | "href"> & { notStartedChapters: C[] }) | null {
  const chapters = input.chapters.filter((c) => c.examName === input.exam && c.subjectName === input.subject);
  if (chapters.length === 0) return null;
  const evidence = evidenceOf(input.lanes);
  return {
    ...tally(chapters, evidence),
    notStartedChapters: chapters.filter((c) => statusIn(c, evidence) === "notStarted"),
  };
}
