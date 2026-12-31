/**
 * The exam chips shared by the post-signup onboarding (/welcome) and the
 * /account profile form. Both built this list independently and identically
 * before, which is exactly how two copies drift — so it lives here once.
 *
 * GROUPING IS PRESENTATION ONLY. The `value` of every chip is still the exam
 * slug persisted to `student_profiles.target_exams`, so no stored profile
 * changes meaning and no migration is involved. What changes is that the six
 * (board, class) exams stop reading as six unrelated entries with inconsistent
 * names — "MH State Board 9 / MH SSC 10 / MH State Board 11 / MH HSC 12" — and
 * render as classes under their board.
 *
 * This stays a flat multi-select rather than the two-step control /browse uses:
 * a student may legitimately target CBSE Class 11 AND Class 12, so there is
 * nothing to nest and no single selection to resolve.
 */
import { PYQVAULT_EXAMS, type ExamEntry, type ExamSlug } from "@/lib/exam/examContext";
import { classLabelFor, groupExamFamilies } from "@/lib/exam/examFamily";
import type { ChipOption } from "@/components/ProfileChips";
import { tierOfStage, type Stage } from "@/lib/profile/onboarding";
import { searchExams } from "@/lib/pyqs/examIndex";

/**
 * Ungrouped chips first, then each board's classes in numeric order.
 *
 * The ungrouped-first ordering matters: the chips render as one unlabelled row
 * followed by a labelled row per board, so interleaving would split the
 * entrance exams across two separate blocks.
 *
 * AN EXAM WITH NO PUBLIC CONTENT IS DROPPED FIRST, before grouping. What a
 * student picks here is persisted to `student_profiles.target_exams` and then
 * steers `/drill`, the mock recommendations and the report email, so offering
 * an empty exam sets a target that resolves to nothing everywhere — which is
 * exactly what `isc-12` did until it was flagged. See `noPublicContent` in the
 * registry for why the fact is declared rather than counted.
 *
 * FILTERING BEFORE GROUPING IS LOAD-BEARING, not tidiness. Drop a member after
 * `groupExamFamilies` has run and its rule 2 — a family of one degrades to a
 * flat chip — has already been decided on the unfiltered list, so a board left
 * with one live class would render as a one-option group.
 *
 * Takes the registry as an argument so the guard is testable against a
 * synthetic list: asserting only against the real registry would pass
 * vacuously whenever nothing happens to be flagged.
 */
export function buildExamChips(entries: readonly ExamEntry[]): ChipOption[] {
  const nodes = groupExamFamilies<ExamEntry>(
    entries.filter((e) => !e.noPublicContent),
    (e) => e
  );
  const flat: ChipOption[] = [];
  const grouped: ChipOption[] = [];

  for (const node of nodes) {
    if (node.kind === "flat") {
      flat.push({ value: node.item.slug, label: node.item.displayName });
      continue;
    }
    for (const cls of node.members) {
      grouped.push({
        value: cls.item.slug,
        label: cls.label,
        // A family with a stage level (MPSC) groups per stage, so the chips
        // read "MPSC · Prelims" and "MPSC · Mains" rather than one mixed row.
        group: node.stages.length && cls.stage ? `${node.label} · ${cls.stage}` : node.label,
      });
    }
  }

  return [...flat, ...grouped];
}

export const EXAM_CHIP_OPTIONS: readonly ChipOption[] = buildExamChips(PYQVAULT_EXAMS);

/** The classes whose board exams fit each stage; null = no narrowing. */
const BOARD_STDS: Record<Stage, readonly number[]> = {
  "class-9-10": [6, 7, 8, 9, 10], // the school answer, "Class 4–10"
  "class-11": [11],
  "class-12": [12],
  dropper: [], // boards are done; they are re-sitting an entrance exam
  college: [],
};

/** "Maharashtra State Board (HSC)", "CBSE": the board, and the name students
 *  use for that year where there is one, without the class number. */
function boardOnlyLabel(e: ExamEntry): string {
  const year = e.classLabel?.match(/\(([^)]+)\)/)?.[1];
  return year ? `${e.board} (${year})` : String(e.board);
}

/** A board's everyday short name, for chips that also carry the class. */
function shortBoard(e: ExamEntry): string {
  return e.board === "Maharashtra State Board" ? "Maharashtra" : String(e.board);
}

/** Does this exam fit the stated class: a board exam of that class, or an
 *  exam whose typical stage (registry `tier`) is the class's. */
function fitsStage(stage: Stage, e: ExamEntry): boolean {
  return e.board ? BOARD_STDS[stage].includes(Number(e.std)) : e.tier === tierOfStage(stage);
}

/** Entrance exams (with their families, IPMAT and MPSC) before board exams. */
function entranceFirst(list: readonly ExamEntry[]): ChipOption[] {
  return [...buildExamChips(list.filter((e) => !e.board)), ...buildExamChips(list.filter((e) => e.board))];
}

/**
 * The /welcome and /account exam chips for a stated class (2026-10-05).
 * Spec: tests/exam-choices.test.ts.
 *
 * - The class question already says the class, so for Class 11 and 12 the
 *   board chips show the BOARD only, in a "Board exam" row ("Maharashtra State
 *   Board (HSC)", "CBSE") instead of asking "Class 11 · Class 12" again. Class
 *   9-10 keeps the class on the chip, since 9 and 10 share one answer. Someone
 *   repeating a year, or at college, gets no board chips.
 * - Entrance exams come first, IPMAT and MPSC rows included (IPMAT used to
 *   sit below the boards); everything outside the class sits behind "Show all
 *   exams" (`hidden`), and a pick outside the class stays in `shown`.
 * - Worksheet banks (registry `course`) are listed apart as `courses`, never
 *   as exam chips.
 */
export function examChipsForStage(
  stage: Stage | null,
  selected: readonly string[],
  entries: readonly ExamEntry[]
): { shown: ChipOption[]; hidden: ChipOption[]; courses: ChipOption[] } {
  const live = entries.filter((e) => !e.noPublicContent);
  const allCourses = live.filter((e) => e.course);
  const exams = live.filter((e) => !e.course);
  if (stage === null) {
    return { shown: entranceFirst(exams), hidden: [], courses: buildExamChips(allCourses) };
  }

  const picked = new Set(selected);
  const tier = tierOfStage(stage);
  const stds = BOARD_STDS[stage];
  const fits = (e: ExamEntry) => fitsStage(stage, e);
  const inView = (e: ExamEntry) => fits(e) || picked.has(e.slug);

  const entrance = buildExamChips(exams.filter((e) => !e.board && inView(e)));
  const boards = exams.filter((e) => e.board && inView(e));
  // One class (11 or 12): the board alone. School: board + class, since
  // the answer covers several classes. Either way all of them share one row.
  const oneClass = stds.length === 1;
  const boardChips = [
    ...boards
      .filter(fits)
      // By board, then class number: the same order for every class (registry
      // order put CBSE first for 11, last for 12), and Class 9 before 10.
      .sort((a, b) => String(a.board).localeCompare(String(b.board)) || Number(a.std) - Number(b.std))
      .map((e) => ({
        value: e.slug,
        // Several classes share one chip row, so the class stays; the board is
        // shortened so "Maharashtra Class 10 (SSC)" fits one line on a phone.
        label: oneClass ? boardOnlyLabel(e) : `${shortBoard(e)} ${classLabelFor(e)}`,
        group: "Board exam",
      })),
    // A pick from another class keeps its class on the chip.
    ...buildExamChips(boards.filter((e) => !fits(e))),
  ];

  // Only the class's own course shows; the other waits under "Show all exams",
  // labelled as a course (a Class 9-10 student was offered "Worksheets 11+12").
  const courseInView = (e: ExamEntry) => e.tier === tier || picked.has(e.slug);
  const otherCourses = buildExamChips(allCourses.filter((e) => !courseInView(e))).map((c) => ({
    ...c,
    group: "Practice courses",
  }));

  return {
    shown: [...entrance, ...boardChips],
    hidden: [...entranceFirst(exams.filter((e) => !inView(e))), ...otherCourses],
    courses: buildExamChips(allCourses.filter(courseInView)),
  };
}

/**
 * THE /welcome SHORT LISTS (2026-12-22). After the class question, /welcome
 * shows at most 8 chips: the boards and the exams students in that class most
 * often pick, and a search box for every other exam (searchWelcomeExams). The
 * full tiered list (examChipsForStage) had shown 18-36 chips, plus 46-64 more
 * behind "Show all exams", and pushed Continue more than two screens down.
 *
 * Measured, not guessed: target_exams of students who gave a class, 90 days to
 * 2026-12-22 (2,401 students). The top 8 cover every pick of 91% of Class 12,
 * 87% of Class 11 and Class 4-10, 81% of those repeating a year and 69% of
 * College (its picks spread across SSC and MPSC papers, which is why search
 * matters most there). Order = most picked first. Those picks were made from
 * the old list, whose order (NDA first) shaped them a little.
 *
 * FIXED IN CODE ON PURPOSE: counting picks live would put a query on the
 * sign-up path. Re-check every few months with the same query (in the
 * 2026-12-22 Decisions entry) and edit these lists.
 *
 * /account keeps the full list (examChipsForStage): it is where a student goes
 * to change their exams, so completeness matters more than length there.
 */
export const WELCOME_SHORTLISTS: Record<
  Stage,
  { boards: readonly ExamSlug[]; exams: readonly ExamSlug[]; examsLegend: string }
> = {
  "class-9-10": {
    boards: ["mh-ssc-10", "cbse-10", "mh-sb-9"],
    exams: ["homi-bhabha-9", "aissee-9", "mh-scholarship-7", "rimc", "foundation-course"],
    examsLegend: "Scholarship and entrance exams",
  },
  "class-11": {
    boards: ["mh-sb-11", "cbse-11"],
    exams: ["mht-cet", "jee-mains", "nda", "neet", "worksheets-11-12"],
    examsLegend: "Entrance exams",
  },
  "class-12": {
    boards: ["mh-hsc-12", "cbse-12", "up-board-12"],
    exams: ["mht-cet", "jee-mains", "neet", "nda", "worksheets-11-12"],
    examsLegend: "Entrance exams",
  },
  dropper: {
    boards: [],
    exams: ["jee-mains", "mht-cet", "nda", "neet", "uceed", "worksheets-11-12"],
    examsLegend: "Entrance exams",
  },
  college: {
    boards: [],
    exams: [
      "ssc-cgl",
      "ssc-cgl-tier-2",
      "cds",
      "upsc-cse",
      "mpsc-group-b-c",
      "mpsc-state-services-prelims",
      "mpsc-state-services-mains",
      "afcat",
    ],
    examsLegend: "Exams",
  },
};

/** The /welcome rows for a class: its short list, then anything else already picked (a search pick joins its row). */
export function welcomeExamRows(
  stage: Stage | null,
  selected: readonly string[],
  entries: readonly ExamEntry[]
): { boards: ChipOption[]; exams: ChipOption[]; examsLegend: string } {
  const bySlug = new Map(entries.filter((e) => !e.noPublicContent).map((e) => [e.slug as string, e]));
  const list = stage ? WELCOME_SHORTLISTS[stage] : { boards: [], exams: [], examsLegend: "Your exams" };
  const stds = stage ? BOARD_STDS[stage] : [];
  const boardLabel = (e: ExamEntry) =>
    stds.length === 1 && stds.includes(Number(e.std)) ? boardOnlyLabel(e) : `${shortBoard(e)} ${classLabelFor(e)}`;

  const seen = new Set<string>();
  const order = [...list.boards, ...list.exams, ...selected];
  const boards: ChipOption[] = [];
  const exams: ChipOption[] = [];
  for (const slug of order) {
    const e = bySlug.get(slug);
    if (!e || seen.has(slug)) continue;
    seen.add(slug);
    if (e.board) boards.push({ value: e.slug, label: boardLabel(e) });
    else exams.push({ value: e.slug, label: e.displayName });
  }
  return { boards, exams, examsLegend: list.examsLegend };
}

export type WelcomeSearchHit = { value: string; label: string; kind: "Board exam" | "Practice course" | "Exam" };

/**
 * The /welcome search box: every exam with questions, matched on any part of
 * its short name, full name, family ("Sainik & Military Schools"), board or
 * class label, so students find it by the name they use. The PYQs page's own
 * search (searchExams) does the matching and ordering; then the exams of the
 * stated class move to the top (a Class 12 student typing "bih" wants Bihar
 * Class 12 before Class 10), before the list is cut to `limit`.
 */
export function searchWelcomeExams(
  query: string,
  entries: readonly ExamEntry[],
  { stage = null, limit = 8 }: { stage?: Stage | null; limit?: number } = {}
): WelcomeSearchHit[] {
  const pool = entries
    .filter((e) => !e.noPublicContent)
    .map((e) => ({
      slug: e.slug as string,
      name: [e.displayName, e.examName, e.family, e.board, e.classLabel].filter(Boolean).join(" "),
      entry: e,
    }));
  const hits = searchExams(pool, query);
  const ordered = stage === null ? hits : [...hits.filter((h) => fitsStage(stage, h.entry)), ...hits.filter((h) => !fitsStage(stage, h.entry))];
  return ordered
    .slice(0, limit)
    .map(({ entry: e }) => ({
      value: e.slug,
      label: e.displayName,
      kind: e.board ? "Board exam" : e.course ? "Practice course" : "Exam",
    }));
}
