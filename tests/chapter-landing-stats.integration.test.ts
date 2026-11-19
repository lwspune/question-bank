/**
 * Integration test: get_chapter_landing_stats (migration 0275) returns, for
 * every subject and kind, exactly what the three per-subject functions it
 * replaces returned: get_chapter_facets (question count), get_chapter_last_added
 * (newest question) and get_chapter_profile (years, papers, difficulty split).
 *
 * Read as a signed-out visitor (anon), the way the landing table reads it.
 * Skipped when env is missing.
 */
import { describe, it, expect, beforeAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

type StatsRow = {
  exam_id: string;
  subject_id: string;
  chapter_id: string;
  question_kind: "pyq" | "practice";
  q_count: number;
  last_added: string | null;
  min_year: number | null;
  max_year: number | null;
  sittings: number;
  easy_count: number;
  moderate_count: number;
  hard_count: number;
};

type Compared = {
  chapter_id: string;
  q_count: number;
  last_added: string | null;
  min_year: number | null;
  max_year: number | null;
  sittings: number;
  easy_count: number;
  moderate_count: number;
  hard_count: number;
};

type ProfileRow = {
  chapter_id: string;
  min_year: number | null;
  max_year: number | null;
  sittings: number;
  easy_count: number;
  moderate_count: number;
  hard_count: number;
};

describe.skipIf(!HAS_ENV)("get_chapter_landing_stats matches the per-subject functions", () => {
  let anon: SupabaseClient;
  let subjects: { id: string; exam_id: string }[];

  async function readStats(): Promise<StatsRow[]> {
    const res = await anon.rpc("get_chapter_landing_stats");
    if (res.error) throw new Error(res.error.message);
    return res.data as StatsRow[];
  }

  /** The three old functions for one subject and kind, in the new function's shape. */
  async function readOld(s: { id: string; exam_id: string }, kind: "pyq" | "practice"): Promise<Compared[]> {
    const [facets, last, profile] = await Promise.all([
      anon.rpc("get_chapter_facets", {
        p_exam_id: s.exam_id,
        p_subject_id: s.id,
        p_difficulties: null,
        p_pyq_years: null,
        p_q: null,
        p_kind: kind,
      }),
      anon.rpc("get_chapter_last_added", { p_subject_id: s.id, p_kind: kind }),
      anon.rpc("get_chapter_profile", { p_subject_id: s.id, p_kind: kind }),
    ]);
    expect(facets.error).toBeNull();
    expect(last.error).toBeNull();
    expect(profile.error).toBeNull();

    const lastBy = new Map(
      ((last.data ?? []) as { chapter_id: string; last_added: string }[]).map((r) => [r.chapter_id, r.last_added])
    );
    const profBy = new Map(((profile.data ?? []) as ProfileRow[]).map((r) => [r.chapter_id, r]));
    return ((facets.data ?? []) as { chapter_id: string | null; q_count: number }[])
      .filter((f): f is { chapter_id: string; q_count: number } => f.chapter_id !== null)
      .map((f) => {
        const p = profBy.get(f.chapter_id);
        return {
          chapter_id: f.chapter_id,
          q_count: f.q_count,
          last_added: lastBy.get(f.chapter_id) ?? null,
          min_year: p?.min_year ?? null,
          max_year: p?.max_year ?? null,
          sittings: p?.sittings ?? 0,
          easy_count: p?.easy_count ?? 0,
          moderate_count: p?.moderate_count ?? 0,
          hard_count: p?.hard_count ?? 0,
        };
      })
      .sort((a, b) => a.chapter_id.localeCompare(b.chapter_id));
  }

  function pickNew(stats: StatsRow[], s: { id: string; exam_id: string }, kind: "pyq" | "practice"): Compared[] {
    return stats
      .filter((r) => r.subject_id === s.id && r.question_kind === kind)
      .map((r) => {
        expect(r.exam_id).toBe(s.exam_id);
        return {
          chapter_id: r.chapter_id,
          q_count: r.q_count,
          last_added: r.last_added,
          min_year: r.min_year,
          max_year: r.max_year,
          sittings: r.sittings,
          easy_count: r.easy_count,
          moderate_count: r.moderate_count,
          hard_count: r.hard_count,
        };
      })
      .sort((a, b) => a.chapter_id.localeCompare(b.chapter_id));
  }

  beforeAll(async () => {
    anon = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
      auth: { persistSession: false },
    });
    const sub = await anon.from("subjects").select("id, exam_id").order("id");
    if (sub.error) throw new Error(sub.error.message);
    subjects = sub.data ?? [];
  });

  it("returns one row per exam, subject, chapter and kind", async () => {
    const stats = await readStats();
    expect(Array.isArray(stats)).toBe(true);
    expect(stats.length).toBeGreaterThan(0);
    const keys = stats.map((r) => `${r.exam_id}|${r.subject_id}|${r.chapter_id}|${r.question_kind}`);
    expect(new Set(keys).size).toBe(keys.length);
    expect(stats.every((r) => r.chapter_id !== null)).toBe(true);
  });

  it("agrees with the three old functions for every subject and kind", async () => {
    // Other test files add and delete questions in this shared database while
    // this runs, so a new read and the three old reads taken moments apart can
    // disagree for that reason alone (seen in the full suite on 2026-11-20:
    // 2 vs 3). Compare only inside a window where the data held still: read the
    // new function before AND after the old ones, and retry when they differ.
    let compared = 0;
    for (const s of subjects) {
      for (const kind of ["pyq", "practice"] as const) {
        for (let attempt = 1; ; attempt++) {
          const before = await readStats();
          const old = await readOld(s, kind);
          const after = await readStats();
          if (JSON.stringify(before) === JSON.stringify(after)) {
            expect(pickNew(before, s, kind)).toEqual(old);
            compared += old.length;
            break;
          }
          if (attempt >= 5) throw new Error(`data kept changing while comparing subject ${s.id} (${kind})`);
        }
      }
    }
    // A test that compares nothing proves nothing: the seed must reach some chapters.
    expect(compared).toBeGreaterThan(0);
  }, 120_000);
});
