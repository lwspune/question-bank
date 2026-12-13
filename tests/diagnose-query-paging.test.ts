/**
 * loadSkills reads every concept of the chapters asked for, however many there are.
 *
 * The seed script reads every subject's chapters in one call: NDA Maths, HSC Physics and HSC
 * Chemistry together passed 1,000 concepts on 2026-12-13, and PostgREST stops a result at 1,000
 * rows without saying so. A fake client here applies the same cap to each request, so a read that
 * is not paged can only return 1,000 of the 1,050 concepts.
 */
import { describe, expect, it } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import { loadSkills } from "@/lib/diagnose/query";

const CAP = 1000;
type Row = Record<string, unknown>;

/** Just the query builder calls loadSkills makes, over in-memory tables, 1,000 rows a request. */
function fakeDb(tables: Record<string, Row[]>): SupabaseClient {
  const from = (table: string) => {
    let rows = [...(tables[table] ?? [])];
    let range: [number, number] | null = null;
    const q = {
      select: () => q,
      in: (col: string, vals: string[]) => ((rows = rows.filter((r) => vals.includes(r[col] as string))), q),
      eq: (col: string, val: unknown) => ((rows = rows.filter((r) => r[col] === val)), q),
      order: () => q,
      limit: () => q,
      range: (a: number, b: number) => ((range = [a, b]), q),
      then: (resolve: (v: { data: Row[]; error: null }) => unknown) => {
        const page = range ? rows.slice(range[0], range[1] + 1) : rows;
        return Promise.resolve({ data: page.slice(0, CAP), error: null }).then(resolve);
      },
    };
    return q;
  };
  return { from } as unknown as SupabaseClient;
}

describe("loadSkills", () => {
  it("reads past 1,000 concepts across many chapters", async () => {
    const chapters = Array.from({ length: 105 }, (_, i) => ({ id: `ch${i}`, slug: `chapter-${i}` }));
    const concepts = chapters.flatMap((ch) =>
      Array.from({ length: 10 }, (_, k) => ({
        id: `${ch.id}-k${k}`,
        chapter_id: ch.id,
        code: `C${String(k + 1).padStart(2, "0")}`,
        slug: `${ch.slug}-c${k}`,
        title: `Concept ${k}`,
        status: "approved",
      })),
    );
    const db = fakeDb({ learn_chapters: chapters, learn_concepts: concepts });

    const loaded = await loadSkills(db, chapters.map((c) => c.slug));

    expect(loaded.concepts.size).toBe(1050);
    expect(loaded.concepts.get("chapter-104/C10" as never)?.title).toBe("Concept 9");
  });
});
