/**
 * Reads behind a question page (QUESTION_PAGES_SPEC.md section 6). The rules
 * are the pure files beside this one; spec tests/question-pages.test.ts, the
 * SQL half tests/question-page-pool.integration.test.ts.
 *
 * Everything reads PUBLIC data through the anon client, so the page can be
 * cached and served to everyone. The one exception is the "% got this right"
 * tally (0304), a service-role function that returns only counts.
 *
 * Every part beyond the question itself is best-effort: a failed read leaves
 * that part off the page ("no wrong suggestions": a missing line, never a
 * guessed one), it never fails the page.
 */
import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createSupabaseAnonClient, createTypedAnonClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { readAllPages } from "@/lib/supabase/readAllPages";
import { listChapterLandings, landingHref, type ChapterLanding } from "@/lib/questions/landing";
import { queryQuestionsByIds, type QuestionRow } from "@/lib/questions/query";
import { publicPyqNote, sittingLabel } from "@/lib/questions/publicPyqNote";
import { loadRepeatGroups } from "@/lib/questions/repeatQuery";
import { pickRepeatGroup } from "@/lib/questions/repeatLine";
import { getPaperLinksForQuestions } from "@/lib/questions/paperLinks";
import { getTwinsForQuestions } from "@/lib/crossExam/query";
import type { TwinLink } from "@/lib/crossExam/summary";
import { loadChapterWeights } from "@/lib/me/startNextServer";
import { weightLine } from "@/lib/me/startNext";
import { loadPaperMarks } from "@/lib/chat/questionToolsServer";
import { marksLine } from "@/lib/chat/questionExtras";
import { loadRoomPctLines } from "@/lib/rooms/pctServer";
import { getQuestionResources } from "@/lib/links/questionResources";
import { MIN_SOLUTION_CHARS, QUESTION_PAGE_PILOT, isPilotQuestion, pilotEntryForExam, type PilotEntry } from "./pilot";
import { idRange, parseQuestionSegment, questionPageHref } from "./slug";
import { resolveQuestionRequest, type QuestionResolution } from "./resolve";
import { paperNeighbours } from "./neighbours";

/** How many questions the "similar" list shows. */
const SIMILAR_MAX = 6;

/** A question_page_pool row (migration 0305). */
export type PoolRow = {
  id: string;
  chapter_id: string;
  subtopic_id: string | null;
  pyq_year: number | null;
  question_number: string | null;
  stem: string;
};

type PoolFilters = {
  subjectId?: string;
  subtopicId?: string;
  pyqNote?: string;
  ids?: string[];
};

/** The pilot questions of one exam (or a slice of it), every page of them. */
export async function readPool(db: SupabaseClient, entry: PilotEntry, examId: string, f: PoolFilters = {}): Promise<PoolRow[]> {
  return readAllPages<PoolRow>((from, to) =>
    db
      .rpc("question_page_pool", {
        p_exam_id: examId,
        p_year: entry.year,
        p_min_solution: MIN_SOLUTION_CHARS,
        p_subject_id: f.subjectId ?? null,
        p_subtopic_id: f.subtopicId ?? null,
        p_pyq_note: f.pyqNote ?? null,
        p_ids: f.ids ?? null,
      })
      .range(from, to)
  );
}

async function landingsByChapter(): Promise<Map<string, ChapterLanding>> {
  return new Map((await listChapterLandings()).map((l) => [l.chapterId, l]));
}

/** A pool row's page, or null when its chapter has no landing page. */
function hrefOf(row: PoolRow, landings: ReadonlyMap<string, ChapterLanding>): string | null {
  const landing = landings.get(row.chapter_id);
  return landing ? questionPageHref(landingHref(landing), row.stem, row.id) : null;
}

/**
 * One pilot exam's page URLs, for the pilot's own sitemap. Per exam so each
 * cached list stays well under the data cache's 2 MB item limit (JEE alone is
 * ~10k URLs, ~1.1 MB). Throws on a failed read: a short list would be cached.
 */
export async function listQuestionPageUrls(examSlug: string): Promise<string[]> {
  const entry = QUESTION_PAGE_PILOT.find((p) => p.examSlug === examSlug);
  if (!entry) return [];
  const db = createSupabaseAnonClient();
  const [landings, exam] = await Promise.all([
    landingsByChapter(),
    db.from("exams").select("id").eq("name", entry.examName).maybeSingle(),
  ]);
  if (exam.error) throw new Error(`question pages: exam read failed: ${exam.error.message}`);
  if (!exam.data) throw new Error(`question pages: no exam row named ${entry.examName}`);
  const out: string[] = [];
  for (const row of await readPool(db, entry, exam.data.id as string)) {
    const href = hrefOf(row, landings);
    if (href) out.push(href);
  }
  return out;
}

/**
 * The chapter page's links: which of its shown questions have a page, and where.
 * Decided from the rows the chapter page already holds, so it costs no read.
 */
export function questionPageLinks(rows: readonly QuestionRow[], chapterHref: string): Map<string, string> {
  const out = new Map<string, string>();
  for (const q of rows) {
    if (isPilotQuestion({ examName: q.exam.name, questionKind: q.questionKind, pyqYear: q.pyqYear, solution: q.solution, cancelledNote: q.cancelledNote })) {
      out.set(q.id, questionPageHref(chapterHref, q.text, q.id));
    }
  }
  return out;
}

type Candidate = {
  id: string;
  text: string;
  exam_id: string;
  subject_id: string;
  chapter_id: string;
  question_kind: "pyq" | "practice";
  pyq_year: number | null;
  pyq_note: string | null;
  cancelled_note: string | null;
  solution: string | null;
  exam: { name: string } | { name: string }[] | null;
};

const one = <T,>(v: T | T[] | null): T | null => (Array.isArray(v) ? (v[0] ?? null) : v);

export type PageLink = { href: string; text: string };

export type QuestionPageData = {
  question: QuestionRow;
  landing: ChapterLanding;
  canonical: string;
  /** "25 Jun Shift 2", "June": the sitting as the title names it, or null. */
  sitting: string | null;
  /** The whole paper (a mock or a board paper), when we publish it. */
  paperHref: string | null;
  prev: PageLink | null;
  next: PageLink | null;
  /** Members of its repeat group, else more from its subtopic. */
  similar: { kind: "repeat" | "subtopic"; items: PageLink[] };
  twins: TwinLink[];
  /** "about 10 questions a paper · 24 of 300 marks (8%)" or the printed marks. */
  weight: string | null;
  /** "62% students got this right", 5+ answers only. */
  pct: string | null;
  notes: { href: string; label: string } | null;
};

export type QuestionPageResult =
  | { kind: "ok"; data: QuestionPageData }
  | Exclude<QuestionResolution, { kind: "ok" }>;

/** Best-effort read: a failure leaves the part off. */
async function soft<T>(label: string, fallback: T, read: () => Promise<T>): Promise<T> {
  try {
    return await read();
  } catch (err) {
    console.error(`[question page] ${label} failed`, err instanceof Error ? err.message : err);
    return fallback;
  }
}

export async function loadQuestionPage(params: {
  examSlug: string;
  subjectSlug: string;
  chapterSlug: string;
  questionSlug: string;
}): Promise<QuestionPageResult> {
  const prefix = parseQuestionSegment(params.questionSlug);
  if (!prefix) return { kind: "notfound" };

  const db = createSupabaseAnonClient();
  const { lo, hi } = idRange(prefix);
  const [landings, cand] = await Promise.all([
    landingsByChapter(),
    db
      .from("questions")
      .select("id, text, exam_id, subject_id, chapter_id, question_kind, pyq_year, pyq_note, cancelled_note, solution, exam:exams!exam_id(name)")
      .gte("id", lo)
      .lte("id", hi)
      .limit(10),
  ]);
  if (cand.error) throw new Error(`question page: candidates read failed: ${cand.error.message}`);
  const candidates = (cand.data ?? []) as Candidate[];

  const chapterHref = `/questions/${params.examSlug}/${params.subjectSlug}/${params.chapterSlug}`.toLowerCase();
  const resolved = resolveQuestionRequest({
    segment: params.questionSlug,
    chapterHref,
    candidates: candidates.map((c) => {
      const landing = landings.get(c.chapter_id);
      return {
        id: c.id,
        stem: c.text,
        chapterHref: landing ? landingHref(landing) : null,
        eligible: isPilotQuestion({
          examName: one(c.exam)?.name ?? "",
          questionKind: c.question_kind,
          pyqYear: c.pyq_year,
          solution: c.solution,
          cancelledNote: c.cancelled_note,
        }),
      };
    }),
  });
  if (resolved.kind !== "ok") return resolved;

  const raw = candidates.find((c) => c.id === resolved.id)!;
  const landing = landings.get(raw.chapter_id)!;
  const entry = pilotEntryForExam(one(raw.exam)?.name)!;

  const [question] = await queryQuestionsByIds(db, [raw.id], { withRepeatLines: true });
  if (!question) return { kind: "notfound" };

  const toLink = (r: PoolRow): PageLink | null => {
    const href = hrefOf(r, landings);
    return href ? { href, text: r.stem } : null;
  };

  const [paperLinks, sittingRows, similar, twins, weight, pct] = await Promise.all([
    soft("paper link", new Map<string, string>(), () => getPaperLinksForQuestions(db, [question])),
    raw.pyq_note
      ? soft("paper neighbours", [] as PoolRow[], () =>
          readPool(db, entry, raw.exam_id, { subjectId: raw.subject_id, pyqNote: raw.pyq_note! })
        ).then((rows) => rows.filter((r) => r.pyq_year === raw.pyq_year))
      : Promise.resolve([] as PoolRow[]),
    soft("similar", { kind: "subtopic" as const, items: [] as PageLink[] }, () => loadSimilar(db, entry, raw, question, toLink)),
    soft("twins", [] as TwinLink[], async () => (await getTwinsForQuestions(createTypedAnonClient(), [raw.id])).links[raw.id] ?? []),
    soft("weight", null as string | null, () => loadWeight(db, raw, landing)),
    soft("pct", null as string | null, async () => (await loadRoomPctLines(createSupabaseAdminClient(), [raw.id])).get(raw.id) ?? null),
  ]);

  const { prev, next } = paperNeighbours(
    sittingRows.map((r) => ({ id: r.id, questionNumber: r.question_number })),
    raw.id
  );
  const byId = new Map(sittingRows.map((r) => [r.id, r]));
  const neighbour = (id: string | null) => (id ? toLink(byId.get(id)!) : null);

  const notes = getQuestionResources({
    examName: question.exam.name,
    subjectName: question.subject.name,
    chapterName: question.chapter.name,
    subtopicName: question.subtopic?.name ?? null,
  }).notes;

  return {
    kind: "ok",
    data: {
      question,
      landing,
      canonical: questionPageHref(landingHref(landing), raw.text, raw.id),
      sitting: publicPyqNote(raw.pyq_note, raw.question_kind) ?? (raw.pyq_note ? sittingLabel(raw.pyq_note) : null),
      paperHref: paperLinks.get(raw.id) ?? null,
      prev: neighbour(prev),
      next: neighbour(next),
      similar,
      twins,
      weight,
      pct,
      notes: notes ? { href: notes.href, label: notes.label } : null,
    },
  };
}

/** Its repeat group's other questions that have a page; with none, more from its subtopic. */
async function loadSimilar(
  db: SupabaseClient,
  entry: PilotEntry,
  raw: Candidate,
  question: QuestionRow,
  toLink: (r: PoolRow) => PageLink | null
): Promise<QuestionPageData["similar"]> {
  const pick = (rows: PoolRow[]) =>
    rows
      .filter((r) => r.id !== raw.id)
      .sort((a, b) => (b.pyq_year ?? 0) - (a.pyq_year ?? 0) || a.id.localeCompare(b.id))
      .map(toLink)
      .filter((l): l is PageLink => l !== null)
      .slice(0, SIMILAR_MAX);

  const group = pickRepeatGroup((await loadRepeatGroups(db, [raw.id])).get(raw.id) ?? []);
  if (group) {
    const { data, error } = await db
      .from("homework_plan_group_questions")
      .select("question_id, group:homework_plan_groups!inner(plan:homework_plans!inner(slug))")
      .eq("n", group.n)
      .eq("group.plan.slug", group.planSlug)
      .eq("group.plan.published", true)
      .limit(200);
    if (error) throw new Error(error.message);
    const ids = [...new Set((data ?? []).map((r) => r.question_id as string))].filter((id) => id !== raw.id);
    const items = ids.length ? pick(await readPool(db, entry, raw.exam_id, { ids })) : [];
    if (items.length) return { kind: "repeat", items };
  }
  if (!question.subtopic) return { kind: "subtopic", items: [] };
  return { kind: "subtopic", items: pick(await readPool(db, entry, raw.exam_id, { subtopicId: question.subtopic.id })) };
}

/** The chapter's weight in the exam's published papers; for a board paper, the marks it printed. */
async function loadWeight(db: SupabaseClient, raw: Candidate, landing: ChapterLanding): Promise<string | null> {
  const weights = await loadChapterWeights(raw.exam_id);
  const w = weights.filter((x) => x.chapterId === landing.chapterId).sort((a, b) => b.marksPerPaper - a.marksPerPaper)[0];
  if (w) return `${landing.chapterName}: ${weightLine(w)}`;
  return marksLine(await loadPaperMarks(db, raw.id));
}
