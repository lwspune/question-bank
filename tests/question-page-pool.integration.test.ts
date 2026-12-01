/**
 * Integration test: question_page_pool (migration 0305) returns exactly the
 * questions a question page may exist for, as the pure rule decides it
 * (lib/questionPages/pilot isPilotQuestion's SQL half): PUBLIC, past-year, not
 * cancelled, a solution of at least p_min_solution characters, the year when
 * one is given, and the optional subject / subtopic / sitting / id filters.
 *
 * The oracle is a plain read of the same exam's rows, filtered in JS. Read as
 * anon, the way the sitemap and the page read it. Skipped when env is missing.
 */
import { describe, it, expect, beforeAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { readAllPages } from "@/lib/supabase/readAllPages";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

type Row = {
  id: string;
  exam_id: string;
  subject_id: string;
  subtopic_id: string | null;
  chapter_id: string;
  visibility: string;
  question_kind: string;
  cancelled_note: string | null;
  solution: string | null;
  pyq_year: number | null;
  pyq_note: string | null;
  question_number: string | null;
  text: string;
};

type PoolRow = {
  id: string;
  chapter_id: string;
  subtopic_id: string | null;
  pyq_year: number | null;
  question_number: string | null;
  stem: string;
};

describe.skipIf(!HAS_ENV)("question_page_pool", () => {
  let anon: SupabaseClient;
  let rows: Row[];
  let examId: string;

  beforeAll(async () => {
    anon = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
    const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
    // The exam with the most questions carrying a solution: the richest oracle the seed offers.
    const { data: exams, error } = await admin.from("exams").select("id");
    if (error) throw new Error(error.message);
    let best = { id: "", n: -1 };
    for (const e of exams ?? []) {
      const { count } = await admin
        .from("questions")
        .select("id", { count: "exact", head: true })
        .eq("exam_id", e.id)
        .not("solution", "is", null);
      if ((count ?? 0) > best.n) best = { id: e.id, n: count ?? 0 };
    }
    examId = best.id;
    // Service role, so PRIVATE rows are in the oracle and must be filtered OUT by the function.
    rows = await readAllPages<Row>((from, to) =>
      admin
        .from("questions")
        .select("id, exam_id, subject_id, subtopic_id, chapter_id, visibility, question_kind, cancelled_note, solution, pyq_year, pyq_note, question_number, text")
        .eq("exam_id", examId)
        .order("id")
        .range(from, to)
    );
  });

  const expected = (min: number, year: number | null, extra: (r: Row) => boolean = () => true) =>
    rows
      .filter(
        (r) =>
          r.visibility === "PUBLIC" &&
          r.question_kind === "pyq" &&
          !r.cancelled_note &&
          (r.solution ?? "").length >= min &&
          (year === null || r.pyq_year === year) &&
          extra(r)
      )
      .map((r) => r.id)
      .sort();

  async function pool(args: Record<string, unknown>): Promise<PoolRow[]> {
    const out = await readAllPages<PoolRow>((from, to) =>
      anon
        .rpc("question_page_pool", {
          p_exam_id: examId,
          p_year: null,
          p_min_solution: 1,
          p_subject_id: null,
          p_subtopic_id: null,
          p_pyq_note: null,
          p_ids: null,
          p_chapter_id: null,
          ...args,
        })
        .range(from, to)
    );
    return out;
  }

  it("returns the exam's PUBLIC past-year questions with a long enough solution", async () => {
    const got = await pool({ p_min_solution: 1 });
    expect(rows.length).toBeGreaterThan(0);
    expect(got.map((r) => r.id).sort()).toEqual(expected(1, null));
  });

  it("applies the solution length, the year, and each optional filter", async () => {
    const withSolution = rows.find((r) => r.visibility === "PUBLIC" && r.question_kind === "pyq" && (r.solution ?? "").length > 0);
    expect(withSolution, "the seed needs one PUBLIC pyq with a solution").toBeTruthy();
    const q = withSolution!;

    expect((await pool({ p_min_solution: 150 })).map((r) => r.id).sort()).toEqual(expected(150, null));
    if (q.pyq_year !== null) {
      expect((await pool({ p_year: q.pyq_year })).map((r) => r.id).sort()).toEqual(expected(1, q.pyq_year));
    }
    expect((await pool({ p_subject_id: q.subject_id })).map((r) => r.id).sort()).toEqual(
      expected(1, null, (r) => r.subject_id === q.subject_id)
    );
    if (q.subtopic_id) {
      expect((await pool({ p_subtopic_id: q.subtopic_id })).map((r) => r.id).sort()).toEqual(
        expected(1, null, (r) => r.subtopic_id === q.subtopic_id)
      );
    }
    if (q.pyq_note) {
      expect((await pool({ p_pyq_note: q.pyq_note })).map((r) => r.id).sort()).toEqual(
        expected(1, null, (r) => r.pyq_note === q.pyq_note)
      );
    }
    expect((await pool({ p_ids: [q.id] })).map((r) => r.id)).toEqual([q.id]);
    // 0306: the chapter page's "more questions" list.
    expect((await pool({ p_chapter_id: q.chapter_id })).map((r) => r.id).sort()).toEqual(
      expected(1, null, (r) => r.chapter_id === q.chapter_id)
    );
  });

  it("carries the fields the lists need, the stem cut to 400 characters", async () => {
    const got = await pool({ p_ids: rows.filter((r) => r.visibility === "PUBLIC").slice(0, 20).map((r) => r.id) });
    for (const g of got) {
      const r = rows.find((x) => x.id === g.id)!;
      expect(g.chapter_id).toBe(r.chapter_id);
      expect(g.subtopic_id).toBe(r.subtopic_id);
      expect(g.pyq_year).toBe(r.pyq_year);
      expect(g.question_number).toBe(r.question_number);
      expect(g.stem).toBe(r.text.slice(0, 400));
    }
  });

  it("never returns a PRIVATE question", async () => {
    const privateIds = rows.filter((r) => r.visibility !== "PUBLIC").map((r) => r.id);
    if (privateIds.length === 0) return;
    expect(await pool({ p_ids: privateIds.slice(0, 50) })).toEqual([]);
  });
});
