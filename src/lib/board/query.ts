import { slugify } from "@/lib/slug";
import type { SupabaseClient } from "@supabase/supabase-js";
import { paperKeyFor } from "./papers";
import { translationsFromRows, type Bilingual, type Translation } from "@/lib/i18n/bilingual";
import { usableVisual } from "@/lib/visuals/visual";
import { formatNumericKey } from "@/lib/questions/formatKey";

/**
 * Data layer for the `/board` reader — the book-faithful, exercise-by-exercise
 * view of a school-board textbook chapter. Ordering + grouping ride the
 * section_* columns (migration 0043): questions read in `(section_seq,
 * source_row)` order, blocks group by `section_label`, and blocks with the same
 * `section_group` sit under one book-section header (e.g. all of "2.2 Inverse of
 * a Matrix"). This is orthogonal to the conceptual `subtopic` axis used by
 * /browse + /notes — see scripts/stateboard/sections.ts + migration 0043.
 *
 * Anon client + RLS → PUBLIC rows only. A chapter is "on /board" once it has at
 * least one row with a non-null section_seq (i.e. it's been backfilled).
 */

export type SectionKind = "solved_example" | "exercise" | "miscellaneous";

export type BoardOption = {
  label: string;
  text: string;
  isCorrect: boolean;
  imageUrl: string | null;
};

export type BoardQuestion = {
  id: string;
  questionNumber: string | null;
  text: string;
  context: string | null;
  solution: string | null;
  imageUrl: string | null;
  solutionImageUrl: string | null;
  format: "mcq" | "subjective" | "msq";
  setId: string | null;
  options: BoardOption[];
  /** The board's Marathi-medium print of the same question (migration 0118).
   *  Absent on an English-only question, so its view-model is unchanged. */
  translations?: { mr?: Translation };
  /** Animated solution (migration 0184), already through usableVisual(). Absent
   *  when there is none that checks, so those questions read exactly as before. */
  solutionVisual?: unknown;
};

/** A block = one book sub-section (a run of Solved Examples, one Exercise, or a
 *  Miscellaneous part), its questions in book order. */
export type BoardBlock = {
  seq: number;
  label: string;
  kind: SectionKind;
  questions: BoardQuestion[];
};

/** A group = one numbered book section header spanning its blocks (e.g. "2.2
 *  Inverse of a Matrix" → its Solved Examples + Exercise). */
export type BoardSectionGroup = {
  group: string;
  blocks: BoardBlock[];
};

/**
 * Does this group draw any sub-headings of its own?
 *
 * A block whose label repeats its group's name gets NO heading in the reader —
 * the group header already names it (e.g. "Exercise 8.1", one block, same
 * string).
 */
export function groupHasSubHeaders(group: BoardSectionGroup): boolean {
  return group.blocks.some((b) => b.label !== group.group);
}

/**
 * Which groups the reader opens on load, in order.
 *
 * The reader opens as an OUTLINE, so a group is folded only when folding it
 * actually uncovers something:
 *   • has sub-headings → OPEN, revealing them (they are the outline).
 *   • no sub-headings, but sibling groups exist → CLOSED. Open, it would draw an
 *     expanded chevron above a heading-less run of questions, which reads as a
 *     bug; closed, it is one line of a real table of contents.
 *   • no sub-headings AND the chapter's only group → OPEN. Measured on the live
 *     bank (2026-09-02): 71 of 168 board chapters are shaped this way — one
 *     group called "Exercise" holding one identically-named block, the MH SSC 10
 *     and MH SB 9 humanities shape. Folding those hides the WHOLE chapter behind
 *     a click and shows no outline in return, because there are no siblings to
 *     reveal. That is strictly worse than not folding at all.
 */
export function defaultOpenGroups(groups: BoardSectionGroup[]): boolean[] {
  return groups.map((g) => groups.length === 1 || groupHasSubHeaders(g));
}

export type BoardChapter = {
  examName: string;
  subjectName: string;
  chapterName: string;
  total: number;
  groups: BoardSectionGroup[];
};

/** URL slug from a taxonomy name (the shared rule in lib/slug, re-exported for this module's importers). */
export { slugify };

type SectionedQuestion = BoardQuestion & {
  sectionSeq: number;
  sectionGroup: string;
  sectionLabel: string;
  sectionKind: SectionKind;
};

/**
 * Fold section-ordered questions into the reader's two-level shape
 * (group → block → questions). PURE. Input MUST already be sorted by
 * `(sectionSeq, source_row)`; a new block starts when `sectionSeq` changes, a
 * new group when `sectionGroup` changes. Contiguity is guaranteed by the
 * backfill (each block's rows are contiguous; a group's blocks are consecutive
 * in seq — verified against the source PDF).
 */
export function groupBoardSections(items: SectionedQuestion[]): BoardSectionGroup[] {
  const groups: BoardSectionGroup[] = [];
  let curGroup: BoardSectionGroup | null = null;
  let curBlock: BoardBlock | null = null;

  for (const q of items) {
    if (!curGroup || curGroup.group !== q.sectionGroup) {
      curGroup = { group: q.sectionGroup, blocks: [] };
      groups.push(curGroup);
      curBlock = null;
    }
    if (!curBlock || curBlock.seq !== q.sectionSeq) {
      curBlock = { seq: q.sectionSeq, label: q.sectionLabel, kind: q.sectionKind, questions: [] };
      curGroup.blocks.push(curBlock);
    }
    curBlock.questions.push({
      id: q.id,
      questionNumber: q.questionNumber,
      text: q.text,
      context: q.context,
      solution: q.solution,
      imageUrl: q.imageUrl,
      solutionImageUrl: q.solutionImageUrl,
      format: q.format,
      setId: q.setId,
      options: q.options,
      ...(q.solutionVisual ? { solutionVisual: q.solutionVisual } : {}),
    });
  }
  return groups;
}

type RawOption = {
  label: string;
  text: string;
  is_correct: boolean;
  image_url: string | null;
  option_translations?: { lang: string; text: string }[] | null;
};

/** The columns every PYQ/past-paper reader loads, Marathi included. A loader
 *  that drops the two translation embeds silently shows English only, so
 *  tests/board-map-question.test.ts pins them. */
export const BOARD_QUESTION_COLUMNS =
  "id, question_number, text, context, solution, image_url, solution_image_url, solution_visual, question_format, set_id, " +
  "numeric_answer, numeric_answer_max, " +
  "options(label, text, is_correct, image_url, option_translations(lang, text)), " +
  "question_translations(lang, text, context, solution)";

export type RawBoardQuestion = {
  id: string;
  question_number: string | null;
  text: string;
  context: string | null;
  solution: string | null;
  image_url: string | null;
  solution_image_url: string | null;
  solution_visual?: unknown;
  /** A JEE Section B row is "numeric" (2026-11-06): the reader shows it as written. */
  question_format: "mcq" | "subjective" | "numeric" | "msq";
  numeric_answer?: number | null;
  numeric_answer_max?: number | null;
  set_id: string | null;
  options: RawOption[] | null;
  question_translations?: { lang: string; text: string; context: string | null; solution: string | null }[] | null;
};

/** A board question in the shape the bilingual islands read (components/i18n). */
export function asBilingual(q: BoardQuestion): Bilingual {
  return {
    text: q.text,
    context: q.context,
    options: q.options.map((o) => ({ label: o.label as Bilingual["options"][number]["label"], text: o.text })),
    translations: q.translations,
  };
}

/**
 * A numeric (JEE Section B) question's reveal: the value, then the worked
 * solution. The reader has no number input, so like the mock paper page
 * (lib/mocks/paperPage.ts) it is shown as a written question (2026-11-06).
 */
function numericSolution(r: RawBoardQuestion): string | null {
  const key = formatNumericKey(r.numeric_answer ?? null, r.numeric_answer_max ?? null);
  const parts = [key === null ? null : `**Answer: ${key}**`, r.solution?.trim() ? r.solution : null].filter((p): p is string => p !== null);
  return parts.length ? parts.join("\n\n") : null;
}

/** One row → the reader's question, options in A-D order, Marathi attached when printed. */
export function mapBoardQuestion(r: RawBoardQuestion): BoardQuestion {
  const translations = translationsFromRows(r.question_translations, r.options);
  const visual = usableVisual(r.solution_visual);
  const numeric = r.question_format === "numeric";
  return {
    id: r.id,
    questionNumber: r.question_number,
    text: r.text,
    context: r.context,
    solution: numeric ? numericSolution(r) : r.solution,
    imageUrl: r.image_url,
    solutionImageUrl: r.solution_image_url,
    format: r.question_format === "numeric" ? "subjective" : r.question_format,
    setId: r.set_id,
    options: (r.options ?? [])
      .map((o) => ({ label: o.label, text: o.text, isCorrect: o.is_correct, imageUrl: o.image_url }))
      .sort((a, b) => a.label.localeCompare(b.label)),
    ...(translations ? { translations } : {}),
    ...(visual ? { solutionVisual: visual } : {}),
  };
}
type RawRow = {
  id: string;
  question_number: string | null;
  text: string;
  context: string | null;
  solution: string | null;
  image_url: string | null;
  solution_image_url: string | null;
  solution_visual?: unknown;
  question_format: "mcq" | "subjective" | "msq";
  set_id: string | null;
  section_seq: number;
  section_group: string;
  section_label: string;
  section_kind: SectionKind;
  options: RawOption[] | null;
};

function mapRow(r: RawRow): SectionedQuestion {
  return {
    ...mapBoardQuestion(r),
    sectionSeq: r.section_seq,
    sectionGroup: r.section_group,
    sectionLabel: r.section_label,
    sectionKind: r.section_kind,
  };
}

/** Resolve an (examName, subjectRoute, chapterSlug) URL triple to DB rows. Slug
 *  match happens in JS (taxonomy names aren't stored as slugs). Returns null if
 *  the exam, subject, or a backfilled chapter isn't found. */
export async function resolveBoardChapter(
  client: SupabaseClient,
  examName: string,
  subjectRoute: string,
  chapterSlug: string
): Promise<{ examId: string; subjectId: string; chapterId: string; subjectName: string; chapterName: string } | null> {
  const { data: exam } = await client.from("exams").select("id").eq("name", examName).maybeSingle();
  if (!exam) return null;

  const { data: subjects } = await client
    .from("subjects")
    .select("id, name")
    .eq("exam_id", (exam as { id: string }).id);
  const subject = (subjects ?? []).find((s) => slugify((s as { name: string }).name) === subjectRoute) as
    | { id: string; name: string }
    | undefined;
  if (!subject) return null;

  const { data: chapters } = await client
    .from("chapters")
    .select("id, name")
    .eq("subject_id", subject.id);
  const chapter = (chapters ?? []).find((c) => slugify((c as { name: string }).name) === chapterSlug) as
    | { id: string; name: string }
    | undefined;
  if (!chapter) return null;

  return {
    examId: (exam as { id: string }).id,
    subjectId: subject.id,
    chapterId: chapter.id,
    subjectName: subject.name,
    chapterName: chapter.name,
  };
}

/** The columns the chapter reader loads. Pinned by tests/board-solution-visual.test.ts:
 *  dropping solution_visual here hides every animated solution on /board. */
export const BOARD_CHAPTER_COLUMNS = `id, question_number, text, context, solution, image_url, solution_image_url, solution_visual,
       question_format, set_id, section_seq, section_group, section_label, section_kind,
       options(label, text, is_correct, image_url)`;

/** Load one chapter's book-ordered sections for the reader. Returns null when
 *  the chapter has no backfilled (section_seq) PUBLIC rows. */
export async function getBoardChapter(
  client: SupabaseClient,
  opts: { examId: string; chapterId: string; examName: string; subjectName: string; chapterName: string }
): Promise<BoardChapter | null> {
  const { data, error } = await client
    .from("questions")
    .select(BOARD_CHAPTER_COLUMNS)
    .eq("exam_id", opts.examId)
    .eq("chapter_id", opts.chapterId)
    .not("section_seq", "is", null)
    .order("section_seq", { ascending: true })
    .order("source_row", { ascending: true, nullsFirst: false })
    .order("id", { ascending: true });
  if (error) throw new Error(`board chapter query: ${error.message}`);

  const rows = (data ?? []) as RawRow[];
  if (rows.length === 0) return null;

  return {
    examName: opts.examName,
    subjectName: opts.subjectName,
    chapterName: opts.chapterName,
    total: rows.length,
    groups: groupBoardSections(rows.map(mapRow)),
  };
}

export type BoardChapterLink = {
  name: string;
  chapterSlug: string;
  subjectRoute: string;
  count: number;
  /**
   * Chapter UUID. The hub page does not use it; the sitemap loader does, to key
   * the get_chapter_last_added() dates onto each chapter (migration 0073). Kept
   * here rather than in a parallel query so the sitemap and the hub can only
   * ever advertise the same chapter set — a second query would be free to drift.
   */
  chapterId: string;
};

/** List the backfilled chapters for a board exam (for the exam hub), grouped by
 *  subject in the subject's `order_index` then chapter `order_index`. Only
 *  chapters with section-structured PUBLIC rows appear.
 *
 *  `{ pyqs: true }` counts the exam's board past questions instead (a state
 *  board's hub, lib/board/stateBoard.ts): those rows have no book position. */
export async function listBoardChapters(
  client: SupabaseClient,
  examName: string,
  opts: { pyqs?: boolean } = {}
): Promise<
  { subjectId: string; subjectName: string; subjectRoute: string; chapters: BoardChapterLink[] }[]
> {
  const { data: exam } = await client.from("exams").select("id").eq("name", examName).maybeSingle();
  if (!exam) return [];

  // Page through in 1000-row windows and aggregate. PostgREST caps a raw select
  // at 1000 rows, so a single unpaged select silently DROPS whole chapters once
  // an exam's total backfilled rows exceed 1000 (MH-HSC-12 crossed 1000 in
  // 2026-07 and lost 3 chapters from this index). We only need the DISTINCT set +
  // per-chapter counts, so accumulate across pages until a short page.
  const PAGE = 1000;
  const data: { chapter: unknown; subject: unknown }[] = [];
  for (let from = 0; ; from += PAGE) {
    const base = client
      .from("questions")
      .select(
        `chapter:chapters!chapter_id(id, name, order_index),
         subject:subjects!subject_id(id, name)`
      )
      .eq("exam_id", (exam as { id: string }).id);
    // Ordered by id so the windows neither overlap nor skip a row.
    const { data: page, error } = await (opts.pyqs
      ? base.eq("question_kind", "pyq")
      : base.not("section_seq", "is", null)
    )
      .order("id", { ascending: true })
      .range(from, from + PAGE - 1);
    if (error) throw new Error(`board chapter list: ${error.message}`);
    const rows = (page ?? []) as { chapter: unknown; subject: unknown }[];
    data.push(...rows);
    if (rows.length < PAGE) break;
  }

  const flat = (v: unknown): { id: string; name: string; order_index?: number | null } | null => {
    const x = Array.isArray(v) ? v[0] : v;
    return (x as { id: string; name: string }) ?? null;
  };

  // Aggregate counts per (subject, chapter) from the fully-paged row set.
  const bySubject = new Map<
    string,
    {
      subjectId: string;
      subjectName: string;
      subjectRoute: string;
      chapters: Map<string, BoardChapterLink & { order: number }>;
    }
  >();
  for (const r of (data ?? []) as { chapter: unknown; subject: unknown }[]) {
    const ch = flat(r.chapter);
    const sub = flat(r.subject);
    if (!ch || !sub) continue;
    const subjectRoute = slugify(sub.name);
    let s = bySubject.get(sub.id);
    if (!s) {
      s = { subjectId: sub.id, subjectName: sub.name, subjectRoute, chapters: new Map() };
      bySubject.set(sub.id, s);
    }
    const link = s.chapters.get(ch.id);
    if (link) link.count++;
    else
      s.chapters.set(ch.id, {
        name: ch.name,
        chapterSlug: slugify(ch.name),
        subjectRoute,
        count: 1,
        chapterId: ch.id,
        order: ch.order_index ?? 0,
      });
  }

  return [...bySubject.values()].map((s) => ({
    subjectId: s.subjectId,
    subjectName: s.subjectName,
    subjectRoute: s.subjectRoute,
    chapters: [...s.chapters.values()]
      .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name))
      .map(({ order: _order, ...link }) => link),
  }));
}

/**
 * One subject's chapters in the class page's order, for the next-chapter link
 * at the end of a chapter. The same chapter set and sort as listBoardChapters,
 * read as one row per chapter instead of every question of the exam.
 */
export async function listSubjectChapters(
  client: SupabaseClient,
  subjectId: string,
  opts: { pyqs?: boolean } = {}
): Promise<{ name: string; chapterSlug: string }[]> {
  const base = client
    .from("chapters")
    .select("name, order_index, questions!chapter_id!inner(id)")
    .eq("subject_id", subjectId)
    .limit(1, { referencedTable: "questions" });
  const { data, error } = await (opts.pyqs
    ? base.eq("questions.question_kind", "pyq")
    : base.not("questions.section_seq", "is", null));
  if (error) throw new Error(`board subject chapters: ${error.message}`);
  return ((data ?? []) as { name: string; order_index: number | null }[])
    .sort((a, b) => (a.order_index ?? 0) - (b.order_index ?? 0) || a.name.localeCompare(b.name))
    .map((c) => ({ name: c.name, chapterSlug: slugify(c.name) }));
}

/* ------------------------------------------------------------------ *
 * Board PYQs — the SECOND corpus on a board chapter.
 *
 * A board past-year question sits in the same chapter as the textbook rows but
 * has NO position in the book, so it carries no section_* fields and never
 * touches the section_seq axis (board:lint exempts question_kind='pyq' for
 * exactly this reason). Its native axis is the SITTING it was asked in, which
 * every board PYQ already carries as (pyq_year, pyq_month) — so this whole
 * surface is derived at read time, with no migration and no backfill.
 * ------------------------------------------------------------------ */

export type BoardPyqQuestion = BoardQuestion & {
  pyqYear: number;
  pyqMonth: string | null;
  sourceRow: number | null;
  /** Which source document this row came from — the PAPER key. `pyq_month` is
   *  absent or unreliable on two of the three boards, so per-paper counting
   *  rides this instead; see src/lib/board/papers.ts. */
  sourceFile: string | null;
  /** The conceptual axis, and the one honest bridge back to the textbook half:
   *  a PYQ has exactly ONE subtopic, whereas a book section spans several — so
   *  the link reads PYQ → subtopic, never section → PYQs (measured: that
   *  direction duplicates ~3.3x and buries 42 of 50 under a closing problem set). */
  subtopicName: string | null;
};

/** One sitting of the board exam — "March 2026", or a bare "2024" where the
 *  paper's month was never recorded. NOT one per year: see MONTH_RANK. */
export type BoardPyqSitting = {
  key: string;
  label: string;
  year: number;
  month: string | null;
  questions: BoardPyqQuestion[];
};

/**
 * Rank a stored month name so sittings sort chronologically.
 *
 * Keyed on the first three letters because the bank spells months BOTH ways —
 * "Apr" and "April" are both live, as are "Sep" and "September" — so a
 * full-name lookup would silently drop half of them to rank 0 and scramble the
 * order. 0 means undated or unrecognised, which sorts LAST within its year: an
 * undated row declares no sitting, so it is the least specific thing there.
 */
const MONTH_RANK: Record<string, number> = {
  jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6,
  jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12,
};

function monthRank(month: string | null): number {
  return MONTH_RANK[(month ?? "").trim().slice(0, 3).toLowerCase()] ?? 0;
}

/**
 * Name a sitting. PURE.
 *
 * Degrades to the bare year when no month is stored — which is not an edge
 * case: CBSE Class 12 carries pyq_month NULL on all 1,766 of its board PYQs,
 * so a naive `${month} ${year}` would print "undefined 2024" on every CBSE
 * block. The month is printed VERBATIM rather than normalised, so a label can
 * never disagree with the row it came from.
 */
export function pyqSittingLabel(year: number, month: string | null): string {
  const m = (month ?? "").trim();
  return m ? `${m} ${year}` : String(year);
}

/**
 * Fold board PYQs into sittings, newest first. PURE — and unlike
 * groupBoardSections this does its OWN sorting rather than trusting the caller,
 * because month order cannot be expressed in SQL (the column holds a name, not
 * a number).
 *
 * The sitting key is (year, month), never year alone: MH SSC 10 really does
 * hold two sittings in one year — July AND March 2020, April AND March 2022 —
 * and MH HSC 12 holds February AND March. Keying on the year would merge two
 * different question papers into one block, which no count downstream would
 * reveal.
 */
export function groupBoardPyqSittings(rows: BoardPyqQuestion[]): BoardPyqSitting[] {
  const bySitting = new Map<string, BoardPyqSitting>();

  for (const r of rows) {
    const key = `${r.pyqYear}-${r.pyqMonth ?? ""}`;
    let sitting = bySitting.get(key);
    if (!sitting) {
      sitting = {
        key,
        label: pyqSittingLabel(r.pyqYear, r.pyqMonth),
        year: r.pyqYear,
        month: r.pyqMonth,
        questions: [],
      };
      bySitting.set(key, sitting);
    }
    sitting.questions.push(r);
  }

  const sittings = [...bySitting.values()];
  sittings.sort(
    (a, b) =>
      b.year - a.year ||
      monthRank(b.month) - monthRank(a.month) ||
      a.label.localeCompare(b.label)
  );
  // Within a sitting, the paper's own order. A row with no source_row goes last
  // rather than first — nullsFirst is the wrong default for a question paper.
  for (const s of sittings) {
    s.questions.sort(
      (a, b) =>
        (a.sourceRow ?? Number.POSITIVE_INFINITY) - (b.sourceRow ?? Number.POSITIVE_INFINITY) ||
        a.id.localeCompare(b.id)
    );
  }
  return sittings;
}

/**
 * Questions per YEAR for the recurrence strip, oldest first so it reads left to
 * right as a timeline. Both sittings of a year fold into one bar — the question
 * the strip answers is "does the board come back to this chapter", which is a
 * per-year question.
 *
 * Reports OBSERVED years only and never zero-fills the gaps. The March 2021 SSC
 * exams were cancelled, so a 2021 bar would assert a paper this chapter was
 * absent from — the opposite of true.
 */
export function pyqYearCounts(sittings: BoardPyqSitting[]): { year: number; count: number }[] {
  const byYear = new Map<number, number>();
  for (const s of sittings) byYear.set(s.year, (byYear.get(s.year) ?? 0) + s.questions.length);
  return [...byYear.entries()]
    .map(([year, count]) => ({ year, count }))
    .sort((a, b) => a.year - b.year);
}

type RawPyqRow = RawBoardQuestion & {
  pyq_year: number;
  pyq_month: string | null;
  source_row: number | null;
  source_file: string | null;
  subtopic: { name: string } | { name: string }[] | null;
};

/** One year of a subject's board papers, for the /board recurrence strip. A
 *  PLAIN ARRAY, not a Map: this crosses the server→client boundary into
 *  BoardReader, and a Map is not serialisable in the RSC payload. */
export type BoardPaperCount = { year: number; papers: number };

/**
 * How many whole papers a SUBJECT sat in each year.
 *
 * The divisor for the recurrence strip, and it is loaded per SUBJECT rather
 * than derived from the chapter because a chapter's own rows can only see the
 * papers that asked about it — see boardPyqPaperStats for what that would do to
 * a sparse chapter.
 *
 * Paged for the usual reason: PostgREST truncates a raw select at 1000 and the
 * biggest subject here holds 1,766 PYQ rows, so an unpaged read would silently
 * lose whole papers and inflate every bar in the subject.
 *
 * Filters mirror getBoardChapterPyqs exactly (PUBLIC via RLS, solved, dated) so
 * the divisor counts the same corpus the numerator comes from. If a paper's
 * questions were all unsolved it would drop out of BOTH — which is right: the
 * reader would not be showing it either.
 */
export async function getSubjectPaperCounts(
  client: SupabaseClient,
  opts: { examId: string; subjectId: string; examName: string }
): Promise<BoardPaperCount[]> {
  const PAGE = 1000;
  const byYear = new Map<number, Set<string>>();
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await client
      .from("questions")
      .select("pyq_year, source_file")
      .eq("exam_id", opts.examId)
      .eq("subject_id", opts.subjectId)
      .eq("question_kind", "pyq")
      .not("pyq_year", "is", null)
      .not("solution", "is", null)
      .neq("solution", "")
      .range(from, from + PAGE - 1);
    if (error) throw new Error(`board paper counts: ${error.message}`);
    const rows = (data ?? []) as { pyq_year: number; source_file: string | null }[];
    for (const r of rows) {
      const key = paperKeyFor(opts.examName, r.source_file, r.pyq_year);
      if (key === null) continue;
      let papers = byYear.get(r.pyq_year);
      if (!papers) {
        papers = new Set();
        byYear.set(r.pyq_year, papers);
      }
      papers.add(key);
    }
    if (rows.length < PAGE) break;
  }
  return [...byYear.entries()]
    .map(([year, papers]) => ({ year, papers: papers.size }))
    .sort((a, b) => a.year - b.year);
}

/**
 * Load one chapter's board PYQs, grouped into sittings. Returns [] when the
 * chapter has none, which today means one thing only: the chapter belongs to a
 * board exam with no PYQ corpus at all (CBSE 10/11, MH SB 9/11 — `practiceOnly`
 * in EXAM_REGISTRY, so their textbook rows are all /board has). Measured
 * 2026-09-23: on the three boards that DO carry PYQs, every single board
 * chapter has some — CBSE Class 12 37/37, MH HSC 12 47/47, MH SSC 10 56/56.
 * An earlier version of this comment said 24 of CBSE's 37 chapters were empty
 * because their Physics and Chemistry corpora were ingested but still PRIVATE;
 * both corpora are PUBLIC and fully solved now.
 *
 * Two filters carry weight:
 *  • anon client + RLS ⇒ PUBLIC only, so a staged corpus cannot leak here.
 *  • `solution` must be present. Every PUBLIC board PYQ is solved today
 *    (5,012 CBSE 12 / 1,459 MH SSC 10 / 1,225 MH HSC 12), so this changes
 *    nothing now; it exists so a future partial flip hides unsolved rows from a
 *    SOLUTIONS reader rather than shipping questions with blank answers. It is
 *    also what made the Physics + Chemistry tabs appear CHAPTER BY CHAPTER as
 *    their solutions landed, rather than all at once on the visibility flip.
 *
 * Deliberately unpaged, matching getBoardChapter: PostgREST caps a raw select
 * at 1000 and the largest chapter in the bank holds 242 board PYQs (CBSE
 * Application of Integrals), growing by at most ~50 a year.
 */
export async function getBoardChapterPyqs(
  client: SupabaseClient,
  opts: { examId: string; chapterId: string }
): Promise<BoardPyqSitting[]> {
  const { data, error } = await client
    .from("questions")
    .select(
      `${BOARD_QUESTION_COLUMNS}, pyq_year, pyq_month, source_row, source_file,
       subtopic:subtopics!subtopic_id(name)`
    )
    .eq("exam_id", opts.examId)
    .eq("chapter_id", opts.chapterId)
    .eq("question_kind", "pyq")
    .not("pyq_year", "is", null)
    .not("solution", "is", null)
    .neq("solution", "");
  if (error) throw new Error(`board chapter PYQs: ${error.message}`);

  const rows = (data ?? []) as RawPyqRow[];
  return groupBoardPyqSittings(
    rows.map((r) => {
      const sub = Array.isArray(r.subtopic) ? r.subtopic[0] : r.subtopic;
      return {
        ...mapBoardQuestion(r),
        pyqYear: r.pyq_year,
        pyqMonth: r.pyq_month,
        sourceRow: r.source_row,
        sourceFile: r.source_file,
        subtopicName: sub?.name ?? null,
      };
    })
  );
}
