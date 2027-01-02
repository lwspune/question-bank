/**
 * The record of every question picture (migration 0411): the database writes
 * it, each new version points at the one before, and a version that something
 * replaced cannot be dropped from the record.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { testRunId } from "./helpers/runId";

const HAS_ENV = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY && !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const RUN = testRunId();
const p = (name: string) => `pictures-${RUN}/${name}.png`;

describe.skipIf(!HAS_ENV)("question_pictures (migration 0411)", () => {
  let db: SupabaseClient;
  let orgId = "", questionId = "", optionId = "";

  const row = async (path: string) => {
    const { data, error } = await db.from("question_pictures").select("path, origin, replaces, source").eq("path", path).maybeSingle();
    if (error) throw new Error(error.message);
    return data;
  };
  const set = async (patch: Record<string, string | null>) => {
    const { error } = await db.from("questions").update(patch).eq("id", questionId);
    if (error) throw new Error(error.message);
  };

  beforeAll(async () => {
    db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    const org = await db.from("organizations").insert({ name: `Pictures ${RUN}` }).select("id").single();
    if (org.error) throw new Error(org.error.message);
    orgId = org.data.id;
    const ch = await db.from("chapters").select("id, subject_id, subjects!inner(exam_id)").limit(1).single();
    if (ch.error) throw new Error(ch.error.message);
    const exam = (ch.data.subjects as unknown as { exam_id: string }).exam_id;
    // created_by is required: borrow the seed bank's author.
    const author = await db.from("questions").select("created_by").order("created_at", { ascending: true }).limit(1).single();
    if (author.error) throw new Error(author.error.message);
    const q = await db.from("questions").insert({
      created_by: author.data.created_by,
      org_id: orgId, exam_id: exam, subject_id: ch.data.subject_id, chapter_id: ch.data.id, text: `Picture ${RUN}`, difficulty: "EASY",
      content_hash: `pictures-${RUN}`, source_file: `pictures-${RUN}.pdf`, source_row: 1, visibility: "PRIVATE", image_url: p("v1"),
    }).select("id").single();
    if (q.error) throw new Error(q.error.message);
    questionId = q.data.id;
    const o = await db.from("options").insert({ question_id: questionId, label: "A", text: "a", is_correct: true, image_url: p("opt1") }).select("id").single();
    if (o.error) throw new Error(o.error.message);
    optionId = o.data.id;
  });

  afterAll(async () => {
    if (questionId) await db.from("questions").delete().eq("id", questionId);
    for (const name of ["v3", "v2", "v1", "opt2", "opt1", "sol1"]) await db.from("question_pictures").delete().eq("path", p(name));
    if (orgId) await db.from("organizations").delete().eq("id", orgId);
  });

  it("records a new question's picture, and an option's, with the source", async () => {
    expect(await row(p("v1"))).toEqual({ path: p("v1"), origin: "unknown", replaces: null, source: `pictures-${RUN}.pdf` });
    expect((await row(p("opt1")))?.source).toBe(`pictures-${RUN}.pdf`);
  });

  it("links each new version to the one before it", async () => {
    await set({ image_url: p("v2") });
    await set({ image_url: p("v3") });
    expect((await row(p("v2")))?.replaces).toBe(p("v1"));
    expect((await row(p("v3")))?.replaces).toBe(p("v2"));
    await db.from("options").update({ image_url: p("opt2") }).eq("id", optionId);
    expect((await row(p("opt2")))?.replaces).toBe(p("opt1"));
  });

  it("does not link a solution's first picture to the question's", async () => {
    await set({ solution_image_url: p("sol1") });
    expect((await row(p("sol1")))?.replaces).toBeNull();
  });

  it("reads a full address and a bucket path as the same picture", async () => {
    await set({ image_url: `https://x.supabase.co/storage/v1/object/public/question-images/${p("v3")}` });
    expect((await row(p("v3")))?.replaces).toBe(p("v2"));
  });

  it("keeps the history when an old picture is put back or the picture is cleared", async () => {
    await set({ image_url: p("v1") });
    expect((await row(p("v1")))?.replaces).toBeNull();
    await set({ image_url: null });
    expect(await row(p("v3"))).not.toBeNull();
  });

  it("refuses to drop a version that a newer one replaced", async () => {
    const { error } = await db.from("question_pictures").delete().eq("path", p("v1"));
    expect(error?.code).toBe("23503");
  });

  it("is closed to a visitor", async () => {
    const anon = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    const { data, error } = await anon.from("question_pictures").select("path").limit(1);
    expect(error !== null || (data ?? []).length === 0).toBe(true);
  });
});
