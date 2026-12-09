/**
 * Loaders for /question-papers (migration 0146). Anon client: only PUBLISHED
 * papers and PUBLIC questions are readable, so one cached copy can be served to
 * everyone.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { unstable_cache } from "next/cache";
import { singleFlight } from "@/lib/cache/singleFlight";
import { buildFailureMemoMs } from "@/lib/cache/buildPhase";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import { BOARD_QUESTION_COLUMNS, mapBoardQuestion, type BoardQuestion, type RawBoardQuestion } from "@/lib/board/query";
import { assemblePaper, type PaperItemRow, type PaperListing, type PaperViewItem } from "./listing";
import { listWithFreshOnMiss } from "./freshOnMiss";
import type { PaperLangRow } from "./paperLanguages";
import { isAltLangCode } from "@/lib/i18n/bilingual";

const PAPER_COLUMNS =
  "id, exam_id, subject_id, slug, group_slug, set_number, year, sitting, paper_code, title, total_marks, duration_minutes, exams(name), subjects(name)";

type RawPaper = {
  id: string;
  exam_id: string;
  subject_id: string;
  slug: string;
  group_slug: string;
  set_number: number | null;
  year: number;
  sitting: string | null;
  paper_code: string | null;
  title: string;
  total_marks: number;
  duration_minutes: number | null;
  sections?: { key: string; title: string; note: string }[];
  exams: { name: string } | { name: string }[] | null;
  subjects: { name: string } | { name: string }[] | null;
};

export type PaperListingWithExam = PaperListing & { examName: string };

function one<T>(v: T | T[] | null): T | null {
  return Array.isArray(v) ? v[0] ?? null : v;
}

function toListing(r: RawPaper): PaperListingWithExam {
  return {
    id: r.id,
    examId: r.exam_id,
    examName: one(r.exams)?.name ?? "",
    subjectId: r.subject_id,
    subjectName: one(r.subjects)?.name ?? "",
    slug: r.slug,
    groupSlug: r.group_slug,
    setNumber: r.set_number,
    year: r.year,
    sitting: r.sitting,
    paperCode: r.paper_code,
    title: r.title,
    totalMarks: Number(r.total_marks),
    durationMinutes: r.duration_minutes,
  };
}

/**
 * Every published paper (no items). Paged: PostgREST stops at 1000 rows
 * without an error. THROWS on a failed read, so a cache never keeps an empty
 * list (the 2026-10-08 homepage lesson).
 */
export async function listPublishedPapers(client: SupabaseClient): Promise<PaperListingWithExam[]> {
  const out: PaperListingWithExam[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await client
      .from("board_papers")
      .select(PAPER_COLUMNS)
      .eq("published", true)
      .order("year", { ascending: false })
      .order("slug")
      .range(from, from + 999);
    if (error) throw new Error(`board papers: ${error.message}`);
    out.push(...((data ?? []) as unknown as RawPaper[]).map(toListing));
    if (!data || data.length < 1000) return out;
  }
}

const cachedPublishedPapers = unstable_cache(
  () => listPublishedPapers(createSupabaseAnonClient()),
  // Bump this key when a publish must show at once. The cache outlives a
  // deploy, and each page route can hold its own copy of an old list: on
  // 2026-10-09 the exam page listed Maharashtra while its subject pages 404'd.
  ["board-papers-list-v15"],
  { revalidate: 86400 }
);

/** The published list, cached for a day and shared by every list page. */
export function getPublishedPapers(): Promise<PaperListingWithExam[]> {
  return singleFlight("board-papers-list", cachedPublishedPapers, { rememberFailureMs: buildFailureMemoMs() });
}

/**
 * The published list for a page that 404s without its papers: re-read from the
 * database once when the cached copy has none (see freshOnMiss).
 */
export function getPublishedPapersFor(
  wanted: (p: PaperListingWithExam) => boolean
): Promise<PaperListingWithExam[]> {
  return listWithFreshOnMiss(getPublishedPapers, () => listPublishedPapers(createSupabaseAnonClient()), wanted);
}

/**
 * The fully translated papers (migration 0326), for their second URL. ~100
 * rows, read in one call; THROWS on a failed read so a cache never keeps an
 * empty list.
 */
export async function listPaperLanguages(client: SupabaseClient): Promise<PaperLangRow[]> {
  const out: PaperLangRow[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await client.rpc("board_paper_languages").range(from, from + 999);
    if (error) throw new Error(`board paper languages: ${error.message}`);
    const rows = (data ?? []) as { exam_id: string; subject_id: string; group_slug: string; lang: string }[];
    for (const r of rows) {
      if (isAltLangCode(r.lang)) {
        out.push({ examId: r.exam_id, subjectId: r.subject_id, groupSlug: r.group_slug, lang: r.lang });
      }
    }
    if (rows.length < 1000) return out;
  }
}

const cachedPaperLanguages = unstable_cache(
  () => listPaperLanguages(createSupabaseAnonClient()),
  ["board-paper-languages-v1"],
  { revalidate: 86400 }
);

/** The translated-paper list, cached for a day like the paper list itself. */
export function getPaperLanguages(): Promise<PaperLangRow[]> {
  return singleFlight("board-paper-languages", cachedPaperLanguages, { rememberFailureMs: buildFailureMemoMs() });
}

export type PaperView = PaperListingWithExam & {
  sections: { key: string; title: string; note: string }[];
  /** Null when a question has gone (see assemblePaper). */
  items: PaperViewItem[] | null;
};

type RawItem = {
  paper_id: string;
  position: number;
  printed_number: string;
  section: string;
  marks: number | null;
  alternative_to: number | null;
  part_of: number | null;
  case_key: string | null;
  question_id: string;
};

/** Board questions by id, each with its options. Also read by a homework day page. */
export async function loadBoardQuestions(client: SupabaseClient, ids: string[]): Promise<BoardQuestion[]> {
  const out: BoardQuestion[] = [];
  const unique = [...new Set(ids)];
  // .in() puts the list in the URL: chunk it.
  for (let i = 0; i < unique.length; i += 150) {
    const { data, error } = await client
      .from("questions")
      .select(BOARD_QUESTION_COLUMNS)
      .in("id", unique.slice(i, i + 150));
    if (error) throw new Error(`paper questions: ${error.message}`);
    for (const r of (data ?? []) as unknown as RawBoardQuestion[]) out.push(mapBoardQuestion(r));
  }
  return out;
}

/**
 * One page: a paper group's published sets, each with its items.
 * `publishedOnly: false` is for the smoke script (service role) only; for a
 * visitor's client RLS hides unpublished papers whatever this says.
 */
export async function getPaperGroup(
  client: SupabaseClient,
  examId: string,
  groupSlug: string,
  {
    publishedOnly = true,
    subjectId,
  }: {
    publishedOnly?: boolean;
    /** A Maharashtra group slug ("2026-june") is shared by every subject sat
     *  that month, so a page names its subject; a CBSE group carries it. */
    subjectId?: string;
  } = {}
): Promise<PaperView[]> {
  let query = client
    .from("board_papers")
    .select(`${PAPER_COLUMNS}, sections`)
    .eq("exam_id", examId)
    .eq("group_slug", groupSlug);
  if (subjectId) query = query.eq("subject_id", subjectId);
  if (publishedOnly) query = query.eq("published", true);
  const { data: papers, error } = await query.order("set_number");
  if (error) throw new Error(`board paper group: ${error.message}`);
  const rows = (papers ?? []) as unknown as RawPaper[];
  if (rows.length === 0) return [];

  const { data: items, error: itemErr } = await client
    .from("board_paper_items")
    .select("paper_id, position, printed_number, section, marks, alternative_to, part_of, case_key, question_id")
    .in(
      "paper_id",
      rows.map((r) => r.id)
    )
    .order("position")
    .range(0, 999);
  if (itemErr) throw new Error(`board paper items: ${itemErr.message}`);
  const allItems = (items ?? []) as RawItem[];
  const questions = await loadBoardQuestions(
    client,
    allItems.map((i) => i.question_id)
  );

  return rows.map((r) => {
    const mine: PaperItemRow[] = allItems
      .filter((i) => i.paper_id === r.id)
      .map((i) => ({
        position: i.position,
        printedNumber: i.printed_number,
        section: i.section,
        marks: i.marks === null ? null : Number(i.marks),
        alternativeTo: i.alternative_to,
        partOf: i.part_of,
        caseKey: i.case_key,
        questionId: i.question_id,
      }));
    return { ...toListing(r), sections: r.sections ?? [], items: assemblePaper(mine, questions) };
  });
}

/**
 * One published paper as a download needs it: its title, sections and items
 * (no questions; the route fetches those with the download's own client).
 * Null when the exam or paper is unknown or unpublished.
 */
export async function getBoardPaperForExport(
  client: SupabaseClient,
  examName: string,
  slug: string
): Promise<{
  id: string;
  title: string;
  /** The paper page's address parts (/question-papers/<exam>/<subject>/<groupSlug>). */
  groupSlug: string;
  subjectName: string;
  sections: { key: string; title: string; note: string }[];
  items: PaperItemRow[];
} | null> {
  const { data: exam, error: examErr } = await client.from("exams").select("id").eq("name", examName).maybeSingle();
  if (examErr) throw new Error(`board paper exam: ${examErr.message}`);
  if (!exam) return null;
  const { data: paper, error } = await client
    .from("board_papers")
    .select("id, title, sections, group_slug, subjects(name)")
    .eq("exam_id", exam.id)
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  if (error) throw new Error(`board paper: ${error.message}`);
  if (!paper) return null;
  const { data: items, error: itemErr } = await client
    .from("board_paper_items")
    .select("position, printed_number, section, marks, alternative_to, part_of, case_key, question_id")
    .eq("paper_id", paper.id)
    .order("position");
  if (itemErr) throw new Error(`board paper items: ${itemErr.message}`);
  return {
    id: paper.id as string,
    title: paper.title as string,
    groupSlug: paper.group_slug as string,
    subjectName: one((paper as { subjects: RawPaper["subjects"] }).subjects)?.name ?? "",
    sections: (paper.sections ?? []) as { key: string; title: string; note: string }[],
    items: ((items ?? []) as Omit<RawItem, "paper_id">[]).map((i) => ({
      position: i.position,
      printedNumber: i.printed_number,
      section: i.section,
      marks: i.marks === null ? null : Number(i.marks),
      alternativeTo: i.alternative_to,
      partOf: i.part_of,
      caseKey: i.case_key,
      questionId: i.question_id,
    })),
  };
}
