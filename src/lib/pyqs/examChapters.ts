/**
 * The PYQs exam page (/questions/<exam>): an exam's chapters, one tab per
 * subject, in order of what each is worth in a real paper (owner, 2026-12-04).
 *
 * The weights are the same ones Home's "Start next" reads
 * (get_chapter_paper_weights, migration 0242: each chapter's questions and
 * their own marks averaged over the exam's published past papers), and the
 * row's words are its format: "24 of 300 marks a paper (8%)". An exam with no
 * published past paper has no weights, so its chapters go by question count.
 *
 * Pure. Spec: tests/pyqs-core.test.ts.
 */
import { marksLine, questionsLine, type ChapterWeight } from "@/lib/me/startNext";

/** One chapter of the exam, with the link it opens: its /questions page, or the question tool when it is too small for one. */
export type ExamChapterInput = {
  chapterId: string;
  name: string;
  subjectName: string;
  /** PUBLIC questions of the exam's corpus (PYQ, or practice on a practice-only exam). */
  count: number;
  href: string;
};

export type ExamChapter = ExamChapterInput & {
  /** Its biggest paper's weight; null when no published paper asked it. */
  weight: ChapterWeight | null;
};

export type ExamSubject = {
  subjectName: string;
  /** The paper most of this subject's marks come from; null with no published papers. */
  paper: { code: string; marks: number } | null;
  orderedBy: "marks" | "count";
  chapters: ExamChapter[];
};

/** A chapter's heaviest paper, so a chapter two papers ask is listed once, at its highest weight (as Start next does). */
function heaviest(weights: readonly ChapterWeight[]): Map<string, ChapterWeight> {
  const best = new Map<string, ChapterWeight>();
  for (const w of weights) {
    const have = best.get(w.chapterId);
    if (!have || w.marksPerPaper > have.marksPerPaper) best.set(w.chapterId, w);
  }
  return best;
}

function byWorth(a: ExamChapter, b: ExamChapter): number {
  if (a.weight && !b.weight) return -1;
  if (!a.weight && b.weight) return 1;
  const marks = (b.weight?.marksPerPaper ?? 0) - (a.weight?.marksPerPaper ?? 0);
  return marks || b.count - a.count || a.name.localeCompare(b.name);
}

/** Subjects worth the same marks go in the order students know (owner, 2026-12-04); any other subject after them. */
const SCHOOL_ORDER = ["physics", "chemistry", "mathematics", "maths", "biology"];

function schoolRank(subjectName: string): number {
  const i = SCHOOL_ORDER.indexOf(subjectName.toLowerCase());
  return i < 0 ? SCHOOL_ORDER.length : i;
}

export function buildExamSubjects(chapters: readonly ExamChapterInput[], weights: readonly ChapterWeight[]): ExamSubject[] {
  const best = heaviest(weights);
  const orderedBy = best.size > 0 ? "marks" : "count";
  const bySubject = new Map<string, ExamChapter[]>();
  for (const c of chapters) {
    const list = bySubject.get(c.subjectName) ?? [];
    list.push({ ...c, weight: best.get(c.chapterId) ?? null });
    bySubject.set(c.subjectName, list);
  }

  const subjects: (ExamSubject & { marks: number; total: number })[] = [];
  for (const [subjectName, list] of bySubject) {
    list.sort(byWorth);
    const marksByPaper = new Map<string, { marks: number; paperMarks: number }>();
    for (const c of list) {
      if (!c.weight) continue;
      const have = marksByPaper.get(c.weight.paperCode) ?? { marks: 0, paperMarks: c.weight.paperMarks };
      have.marks += c.weight.marksPerPaper;
      marksByPaper.set(c.weight.paperCode, have);
    }
    let paper: ExamSubject["paper"] = null;
    let top = -1;
    for (const [code, p] of marksByPaper) {
      if (p.marks > top) {
        top = p.marks;
        paper = { code, marks: Math.round(p.paperMarks) };
      }
    }
    subjects.push({
      subjectName,
      paper,
      orderedBy,
      chapters: list,
      marks: Math.max(0, top),
      total: list.reduce((n, c) => n + c.count, 0),
    });
  }

  // Whole marks: JEE's three subjects come out 100.02 / 100.00 / 99.98 of 300,
  // and a hundredth of a mark must not decide which tab a student sees first.
  subjects.sort(
    (a, b) =>
      Math.round(b.marks) - Math.round(a.marks) ||
      schoolRank(a.subjectName) - schoolRank(b.subjectName) ||
      b.total - a.total ||
      a.subjectName.localeCompare(b.subjectName)
  );
  return subjects.map(({ marks: _marks, total: _total, ...s }) => s);
}

/** How often a paper asks for it, below one question a paper: "about 1 question every 3 papers". */
function rareLine(qPerPaper: number): string {
  const every = Math.max(2, Math.round(1 / qPerPaper));
  return `about 1 question every ${every} papers`;
}

/** The row's two lines, or null for a chapter no published paper asked. */
export function chapterWeightLines(weight: ChapterWeight | null): { marks: string; questions: string } | null {
  if (!weight) return null;
  return {
    marks: marksLine(weight),
    questions: weight.qPerPaper >= 0.5 ? `${questionsLine(weight)} a paper` : rareLine(weight.qPerPaper),
  };
}

/** The chapter after this one in its subject's list: the chapter page's "Next chapter by marks". */
export function nextChapterByMarks(subjects: readonly ExamSubject[], chapterId: string): ExamChapter | null {
  for (const s of subjects) {
    const i = s.chapters.findIndex((c) => c.chapterId === chapterId);
    if (i >= 0) return s.chapters[i + 1] ?? null;
  }
  return null;
}

/** One chapter of the exam as the routing table reads it (landing.ts listExamChapters). */
export type ExamChapterRow = {
  examSlug: string;
  subjectSlug: string;
  subjectName: string;
  chapterSlug: string;
  chapterName: string;
  chapterId: string;
  questionCount: number;
};

/**
 * Each chapter with its link: its /questions page when it has one (minLanding
 * questions or more), else /go/chapter/..., which opens it filtered in the
 * question tool (lib/questions/shortChapters). A chapter with no questions is left out.
 */
export function toExamChapterInputs(rows: readonly ExamChapterRow[], minLanding: number): ExamChapterInput[] {
  return rows
    .filter((r) => r.questionCount > 0)
    .map((r) => ({
      chapterId: r.chapterId,
      name: r.chapterName,
      subjectName: r.subjectName,
      count: r.questionCount,
      href:
        r.questionCount >= minLanding
          ? `/questions/${r.examSlug}/${r.subjectSlug}/${r.chapterSlug}`
          : `/go/chapter/${r.examSlug}/${r.subjectSlug}/${r.chapterSlug}`,
    }));
}

/** The parts of a past paper's facts (lib/mocks/pastPapersPage PaperFact) the strip reads. */
export type PaperStripFact = {
  codes: string[];
  label: string;
  questions: number;
  marks: number;
  marking: { kind: "one"; line: string } | { kind: "by-section" };
};

/** "Paper I, Mathematics" · "300 marks · 120 questions" · its marking; null when the subject has no paper we can name. */
export function paperStrip(
  paper: ExamSubject["paper"],
  facts: readonly PaperStripFact[]
): { title: string; line: string; marking: string | null } | null {
  if (!paper) return null;
  const fact = facts.find((f) => f.codes.includes(paper.code));
  if (!fact) return null;
  return {
    title: fact.label,
    line: `${fact.marks} marks · ${fact.questions} questions`,
    marking: fact.marking.kind === "one" ? fact.marking.line : null,
  };
}
