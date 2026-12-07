/**
 * find_paper's reads (2026-12-07): every published board paper (the day-cached
 * /question-papers list) and every whole past-paper mock (a slim list read here,
 * day-cached too). The full mock list is ~720 KB with its sections and marking;
 * this reads five columns of the past papers only, so a search costs no
 * database read once the cache is warm.
 *
 * Each site sees its own exams' papers (lib/sites/siteScope.ts), filtered on
 * the DB exam name before the entries are built.
 */
import { unstable_cache } from "next/cache";
import type { SupabaseClient } from "@supabase/supabase-js";
import { readAllPages } from "@/lib/supabase/readAllPages";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import { singleFlight } from "@/lib/cache/singleFlight";
import { buildFailureMemoMs } from "@/lib/cache/buildPhase";
import { getExamByName } from "@/lib/exam/examContext";
import { onSite } from "@/lib/sites/siteScope";
import { getPublishedPapers, listPublishedPapers } from "@/lib/questionPapers/query";
import {
  boardPaperEntries,
  mockPaperEntries,
  type BoardPaperRow,
  type MockPaperRow,
  type PaperEntry,
  type PaperExamInfo,
} from "./paperSearch";

function paperExamOf(examName: string): PaperExamInfo | null {
  const e = getExamByName(examName);
  return e ? { slug: e.slug, displayName: e.displayName } : null;
}

/**
 * The whole past papers among the published mocks, five columns each. Paged:
 * there are over 1,000 published mocks and the cap is silent. THROWS on a
 * failed read, so a cache never keeps an empty list.
 */
export async function readMockPaperRows(db: SupabaseClient): Promise<MockPaperRow[]> {
  const rows = await readAllPages<Record<string, unknown>>((from, to) =>
    db
      .from("mock_tests")
      .select("slug, title, pyq_year, pyq_month, scope, source, exam:exams(name)")
      .eq("status", "published")
      .eq("scope", "full")
      .eq("source", "pyq")
      .not("pyq_year", "is", null)
      .order("id", { ascending: true })
      .range(from, to)
  );
  return rows.map((r) => {
    const exam = (Array.isArray(r.exam) ? r.exam[0] : r.exam) as { name: string } | null;
    return {
      examName: exam?.name ?? "",
      slug: r.slug as string,
      title: r.title as string,
      pyqYear: (r.pyq_year as number | null) ?? null,
      pyqMonth: (r.pyq_month as string | null) ?? null,
      scope: r.scope as string,
      source: r.source as string,
    };
  });
}

const cachedMockPaperRows = unstable_cache(async () => readMockPaperRows(createSupabaseAnonClient()), ["v-paper-mocks-v1"], {
  revalidate: 86400,
});

/** One site's paper pages, from the two lists. */
export function buildPaperEntries(board: readonly BoardPaperRow[], mocks: readonly MockPaperRow[], intl: boolean): PaperEntry[] {
  return [
    ...boardPaperEntries(board.filter((p) => onSite(p.examName, intl)), paperExamOf),
    ...mockPaperEntries(mocks.filter((m) => onSite(m.examName, intl)), paperExamOf),
  ];
}

/** The cached lists, as V reads them in the app. */
export async function listPaperEntries(intl: boolean): Promise<PaperEntry[]> {
  const [board, mocks] = await Promise.all([
    getPublishedPapers(),
    singleFlight("v-paper-mocks", cachedMockPaperRows, { rememberFailureMs: buildFailureMemoMs() }),
  ]);
  return buildPaperEntries(board, mocks, intl);
}

/** The same lists read straight from the database, for a script outside Next (scripts/chat/eval/run.ts). */
export async function readPaperEntriesUncached(db: SupabaseClient, intl: boolean): Promise<PaperEntry[]> {
  const [board, mocks] = await Promise.all([listPublishedPapers(db), readMockPaperRows(db)]);
  return buildPaperEntries(board, mocks, intl);
}
