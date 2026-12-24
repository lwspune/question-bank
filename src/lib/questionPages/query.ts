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
import { listChapterLandings, landingHref, loadLandingSubtopics, type ChapterLanding } from "@/lib/questions/landing";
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
import { nextQuestion } from "./nextQuestion";
import { moreQuestionLinks, pickTraps, subtopicWeightLine, topWrongPick, wrongPickLine, type PageTrap } from "./extras";
import { NOTES_CHAPTER_INDEX } from "@/lib/notes/chapterIndex.generated";
import { loadChapterContent } from "@/lib/notes/chapterSource";
import type { ChapterWeight } from "@/lib/me/startNext";

/** How many questions the "similar" list shows. */
const SIMILAR_MAX = 6;

/**
 * The common-traps fallback (spec section 6) waits on the owner's launch rule:
 * read 50 random pilot pages and switch it on only if 10% or fewer of the traps
 * miss their question. Off until that read is done and recorded.
 */
export const CONCEPT_TRAPS_ON = false;

/** A question_page_pool row (migrations 0305, 0306). */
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
  chapterId?: string;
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
        p_chapter_id: f.chapterId ?? null,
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
 * The chapter page's "More questions with full solutions": the chapter's
 * questions with a page that the page does not show (its first 50 are by
 * subtopic, then date added, so SSC CGL's 2025 rows were linked from nowhere).
 * Best-effort: a failed read shows no list.
 */
export async function loadMoreQuestionLinks(landing: ChapterLanding, shownIds: ReadonlySet<string>): Promise<{ href: string; text: string }[]> {
  const entry = QUESTION_PAGE_PILOT.find((p) => p.examSlug === landing.examSlug);
  if (!entry) return [];
  return soft("more questions", [] as { href: string; text: string }[], async () =>
    moreQuestionLinks(
      await readPool(createSupabaseAnonClient(), entry, landing.examId, { chapterId: landing.chapterId }),
      shownIds,
      landingHref(landing)
    )
  );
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
  /** The Next question button (lib/questionPages/nextQuestion): the next page of its topic, else of its chapter. */
  nextInChapter: (PageLink & { sameTopic: boolean }) | null;
  twins: TwinLink[];
  /** "about 10 questions a paper · 24 of 300 marks (8%)" or the printed marks. */
  weight: string | null;
  /** "62% students got this right", 5+ answers only. */
  pct: string | null;
  /** "Most students who miss this pick B.", 5+ wrong picks with one option clearly ahead. */
  wrongPick: string | null;
  /** "Ellipse: about 3 marks a paper (1%)", subtopics of 10+ questions only. */
  subtopicWeight: string | null;
  /** The common-traps fallback, at most 2 (CONCEPT_TRAPS_ON). */
  traps: PageTrap[];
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

  const correctLabels = question.options.filter((o) => o.isCorrect).map((o) => o.label);
  const [paperLinks, sittingRows, similar, twins, weights, pct, wrongPick, subtopics, traps, chapterRows] = await Promise.all([
    soft("paper link", new Map<string, string>(), () => getPaperLinksForQuestions(db, [question])),
    raw.pyq_note
      ? soft("paper neighbours", [] as PoolRow[], () =>
          readPool(db, entry, raw.exam_id, { subjectId: raw.subject_id, pyqNote: raw.pyq_note! })
        ).then((rows) => rows.filter((r) => r.pyq_year === raw.pyq_year))
      : Promise.resolve([] as PoolRow[]),
    soft("similar", { kind: "subtopic" as const, items: [] as PageLink[] }, () => loadSimilar(db, entry, raw, question, toLink)),
    soft("twins", [] as TwinLink[], async () => (await getTwinsForQuestions(createTypedAnonClient(), [raw.id])).links[raw.id] ?? []),
    soft("weight", { line: null, chapter: null } as WeightRead, () => loadWeight(db, raw, landing)),
    soft("pct", null as string | null, async () => (await loadRoomPctLines(createSupabaseAdminClient(), [raw.id])).get(raw.id) ?? null),
    question.questionFormat === "mcq" || question.questionFormat === undefined
      ? soft("wrong pick", null as string | null, () => loadWrongPick(raw.id, correctLabels))
      : Promise.resolve(null),
    question.subtopic ? soft("subtopics", [] as { name: string; count: number }[], () => loadLandingSubtopics(landing)) : Promise.resolve([]),
    CONCEPT_TRAPS_ON ? soft("traps", [] as PageTrap[], () => loadQuestionTraps(raw.id)) : Promise.resolve([] as PageTrap[]),
    soft("chapter pages", [] as PoolRow[], () => readPool(db, entry, raw.exam_id, { chapterId: raw.chapter_id })),
  ]);
  const subtopicCount = subtopics.find((t) => t.name === question.subtopic?.name)?.count ?? 0;

  const { prev, next } = paperNeighbours(
    sittingRows.map((r) => ({ id: r.id, questionNumber: r.question_number })),
    raw.id
  );
  const byId = new Map(sittingRows.map((r) => [r.id, r]));
  const neighbour = (id: string | null) => (id ? toLink(byId.get(id)!) : null);

  // Next question skips copies of this question in other papers: they are listed below it already.
  const repeatHrefs = new Set(similar.kind === "repeat" ? similar.items.map((l) => l.href) : []);
  const chapterLinks = new Map(chapterRows.map((r) => [r.id, toLink(r)]));
  const skip = new Set(chapterRows.filter((r) => repeatHrefs.has(chapterLinks.get(r.id)?.href ?? "")).map((r) => r.id));
  const nextPick = nextQuestion(chapterRows, raw.id, skip);
  const nextLink = nextPick ? chapterLinks.get(nextPick.id) ?? null : null;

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
      nextInChapter: nextPick && nextLink ? { ...nextLink, sameTopic: nextPick.sameTopic } : null,
      twins,
      weight: weights.line,
      pct,
      wrongPick,
      subtopicWeight: question.subtopic
        ? subtopicWeightLine({
            subtopicName: question.subtopic.name,
            subtopicCount,
            chapterCount: landing.questionCount,
            chapterWeight: weights.chapter,
          })
        : null,
      traps,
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

type WeightRead = { line: string | null; chapter: ChapterWeight | null };

/** The chapter's weight in the exam's published papers; for a board paper, the marks it printed. */
async function loadWeight(db: SupabaseClient, raw: Candidate, landing: ChapterLanding): Promise<WeightRead> {
  const weights = await loadChapterWeights(raw.exam_id);
  const w = weights.filter((x) => x.chapterId === landing.chapterId).sort((a, b) => b.marksPerPaper - a.marksPerPaper)[0];
  if (w) return { line: `${landing.chapterName}: ${weightLine(w)}`, chapter: w };
  return { line: marksLine(await loadPaperMarks(db, raw.id)), chapter: null };
}

/** question_wrong_picks (0306, service role: counts only) through topWrongPick. */
async function loadWrongPick(questionId: string, correctLabels: readonly string[]): Promise<string | null> {
  const { data, error } = await createSupabaseAdminClient().rpc("question_wrong_picks", { p_question_ids: [questionId] });
  if (error) throw new Error(error.message);
  const picks = ((data ?? []) as { label: string; picks: number }[]).map((r) => ({ label: r.label, n: r.picks }));
  const label = topWrongPick(picks, correctLabels);
  return label ? wrongPickLine(label) : null;
}

/**
 * The traps of the question's tagged notes concepts (question_concept_tags),
 * at most 2. Subtopic slugs are unique across every notes chapter, so the
 * generated chapter index finds each one's chapter, and only those chapters'
 * content is read.
 */
export async function loadQuestionTraps(questionId: string): Promise<PageTrap[]> {
  const { data, error } = await createSupabaseAnonClient()
    .from("question_concept_tags")
    .select("subtopic_slug, concept_slug")
    .eq("question_id", questionId)
    .order("tagged_at");
  if (error) throw new Error(error.message);
  const tags = (data ?? []).map((t) => ({ subtopicSlug: t.subtopic_slug as string, conceptSlug: t.concept_slug as string }));
  const traps = new Map<string, { href: string; traps: { title: string; body: string }[] }>();
  for (const subtopicSlug of new Set(tags.map((t) => t.subtopicSlug))) {
    const meta = NOTES_CHAPTER_INDEX.find((c) => c.slugs.includes(subtopicSlug));
    if (!meta) continue;
    const content = await loadChapterContent(meta.subjectRoute, meta.chapterSlug);
    const note = content.notes[subtopicSlug];
    for (const concept of note?.concepts ?? []) {
      traps.set(`${subtopicSlug}/${concept.slug}`, {
        href: `/notes/${meta.subjectRoute}/${meta.chapterSlug}/${subtopicSlug}#${concept.slug}`,
        traps: (concept.traps ?? []).map((t) => ({ title: t.title, body: t.body })),
      });
    }
  }
  return pickTraps(tags, traps);
}
