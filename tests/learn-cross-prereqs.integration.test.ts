/**
 * Integration test for prerequisite links ACROSS Learn chapters (migration 0349), the edges the
 * knowledge-graph pilot adds on top of Concept Ladder's in-chapter graph (0192).
 *
 * Load-bearing properties:
 *  - a cross link must join two different chapters (an in-chapter link is Concept Ladder's);
 *  - no cycle can form across BOTH edge tables: refused when the cross link closes it, AND
 *    when a re-import's in-chapter link closes it through cross links (the seed then writes
 *    nothing);
 *  - a re-import cannot silently drop a concept a cross link names: the seed fails loudly;
 *  - learn_concept_ancestors_all follows both tables;
 *  - the table is server-only (anon reads nothing).
 *
 * Skipped when env is missing.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { testRunId } from "./helpers/runId";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const RUN = testRunId();
const UPPER = `learn-test-${RUN}-xup`;
const LOWER = `learn-test-${RUN}-xlo`;

function concept(code: string, prereqs: string[]) {
  return {
    code,
    slug: `concept-${code.toLowerCase()}`,
    title: `Concept ${code}`,
    one_liner: `What ${code} is`,
    grp: "g",
    tier: "core",
    ext: [],
    sources: [],
    prereqs,
    status: "draft",
    body: null,
    misconceptions: [],
    items: [],
    translations: [],
  };
}

function chapter(slug: string, concepts: ReturnType<typeof concept>[]) {
  return { slug, title: `Cross test ${slug}`, concepts };
}

describe.skipIf(!HAS_ENV)("Learn cross-chapter prerequisites (0349)", () => {
  let admin: SupabaseClient;
  let anon: SupabaseClient;
  const id = new Map<string, string>(); // "UPPER/C01" -> uuid

  async function seed(p: unknown) {
    return admin.rpc("learn_seed_chapter", { p });
  }

  async function link(skill: string, needs: string) {
    return admin.from("learn_concept_cross_prereqs").insert({ concept_id: id.get(skill), prereq_id: id.get(needs) });
  }

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    anon = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    for (const p of [
      chapter(UPPER, [concept("C01", []), concept("C02", ["C01"]), concept("C03", [])]),
      chapter(LOWER, [concept("C01", []), concept("C02", ["C01"])]),
    ]) {
      const { error } = await seed(p);
      if (error) throw new Error(`seed ${p.slug}: ${error.message}`);
    }
    const { data, error } = await admin
      .from("learn_concepts")
      .select("id, code, learn_chapters!inner(slug)")
      .in("learn_chapters.slug", [UPPER, LOWER]);
    if (error) throw new Error(error.message);
    for (const r of data as unknown as { id: string; code: string; learn_chapters: { slug: string } }[]) {
      id.set(`${r.learn_chapters.slug === UPPER ? "U" : "L"}/${r.code}`, r.id);
    }
    // U/C01 needs L/C02 (L/C02 needs L/C01 in its chapter).
    const { error: le } = await link("U/C01", "L/C02");
    if (le) throw new Error(`link: ${le.message}`);
  });

  afterAll(async () => {
    const ids = [...id.values()];
    if (ids.length) {
      await admin.from("learn_concept_cross_prereqs").delete().in("concept_id", ids);
      await admin.from("learn_concept_cross_prereqs").delete().in("prereq_id", ids);
    }
    await admin.from("learn_chapters").delete().like("slug", `learn-test-${RUN}%`);
  });

  it("refuses a link inside one chapter", async () => {
    const { error } = await link("U/C03", "U/C01");
    expect(error?.message).toMatch(/same chapter/);
  });

  it("refuses a cross link that closes a cycle", async () => {
    // L/C01 needing U/C02 closes U/C02 -> U/C01 -> L/C02 -> L/C01 -> U/C02.
    const { error } = await link("L/C01", "U/C02");
    expect(error?.message).toMatch(/cycle/);
  });

  it("refuses a re-import whose in-chapter link closes a cycle through cross links, writing nothing", async () => {
    // L/C02 needs U/C03; then U/C03 needing U/C01 (in-chapter) would close
    // U/C03 -> U/C01 -> L/C02 -> U/C03.
    const { error: le } = await link("L/C02", "U/C03");
    expect(le).toBeNull();
    const { error } = await seed(chapter(UPPER, [concept("C01", []), concept("C02", ["C01"]), concept("C03", ["C01"])]));
    expect(error?.message).toMatch(/cycle/);
    const { data } = await admin.from("learn_concept_prereqs").select("prereq_id").eq("concept_id", id.get("U/C03")!);
    expect(data).toEqual([]);
  });

  it("follows both tables when listing ancestors", async () => {
    const { data, error } = await admin.rpc("learn_concept_ancestors_all", { p_concept: id.get("U/C02") });
    expect(error).toBeNull();
    const got = new Set((data as { id: string }[]).map((r) => r.id));
    expect(got).toEqual(new Set([id.get("U/C01"), id.get("L/C02"), id.get("L/C01"), id.get("U/C03")]));
  });

  it("fails a re-import that would drop a concept a cross link names", async () => {
    const { error } = await seed(chapter(LOWER, [concept("C01", [])]));
    expect(error).not.toBeNull();
    const { data } = await admin.from("learn_concepts").select("id").eq("id", id.get("L/C02")!);
    expect(data).toHaveLength(1);
  });

  it("is server-only", async () => {
    const { data, error } = await anon.from("learn_concept_cross_prereqs").select("concept_id").limit(1);
    expect(error !== null || (data ?? []).length === 0).toBe(true);
  });
});
