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

describe.skipIf(!HAS_ENV)("get_chapter_landing_stats matches the per-subject functions", () => {
  let anon: SupabaseClient;
  let stats: StatsRow[];
  let subjects: { id: string; exam_id: string }[];

  beforeAll(async () => {
    anon = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
      auth: { persistSession: false },
    });
    const res = await anon.rpc("get_chapter_landing_stats");
    if (res.error) throw new Error(res.error.message);
    stats = res.data as StatsRow[];
    const sub = await anon.from("subjects").select("id, exam_id").order("id");
    if (sub.error) throw new Error(sub.error.message);
    subjects = sub.data ?? [];
  });

  it("returns one row per exam, subject, chapter and kind", () => {
    expect(Array.isArray(stats)).toBe(true);
    expect(stats.length).toBeGreaterThan(0);
    const keys = stats.map((r) => `${r.exam_id}|${r.subject_id}|${r.chapter_id}|${r.question_kind}`);
    expect(new Set(keys).size).toBe(keys.length);
    expect(stats.every((r) => r.chapter_id !== null)).toBe(true);
  });

  it("agrees with the three old functions for every subject and kind", async () => {
    let compared = 0;
    for (const s of subjects) {
      for (const kind of ["pyq", "practice"] as const) {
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
        const profBy = new Map(
          ((profile.data ?? []) as {
            chapter_id: string;
            min_year: number | null;
            max_year: number | null;
            sittings: number;
            easy_count: number;
            moderate_count: number;
            hard_count: number;
          }[]).map((r) => [r.chapter_id, r])
        );
        const expected = ((facets.data ?? []) as { chapter_id: string | null; q_count: number }[])
          .filter((f) => f.chapter_id !== null)
          .map((f) => {
            const p = profBy.get(f.chapter_id!)!;
            return {
              chapter_id: f.chapter_id,
              q_count: f.q_count,
              last_added: lastBy.get(f.chapter_id!) ?? null,
              min_year: p.min_year,
              max_year: p.max_year,
              sittings: p.sittings,
              easy_count: p.easy_count,
              moderate_count: p.moderate_count,
              hard_count: p.hard_count,
            };
          })
          .sort((a, b) => a.chapter_id!.localeCompare(b.chapter_id!));

        const actual = stats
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

        expect(actual).toEqual(expected);
        compared += expected.length;
      }
    }
    // A test that compares nothing proves nothing: the seed must reach some chapters.
    expect(compared).toBeGreaterThan(0);
  });
});
