/**
 * The notes tables against the TEST database (migration 0376, ARCHITECTURE_SPEC.md 1.1):
 * a chapter row is its content file byte for byte, the database refuses a row that is not a
 * chapter or whose hash is wrong, every real change leaves a version (and a no-op leaves none),
 * and the public can read chapters but write nothing and read no history.
 */
import { createHash } from "node:crypto";
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { testRunId } from "./helpers/runId";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY && !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const RUN_ID = testRunId();
const SUBJECT = `nt-${RUN_ID}`;

const sha256 = (text: string) => createHash("sha256").update(text, "utf8").digest("hex");

/** A small chapter with the characters a real one carries: LaTeX backslashes, Unicode, keys out of order. */
function chapter(title: string, extra: Record<string, unknown> = {}) {
  return {
    chapter: { chapterName: title, title, subtopicOrder: ["second", "first"], ...extra },
    notes: {
      second: { title: "Second", intuition: "Use \\(\\hat{i}\\) and k̂, 30°, Σ, “quotes”, 😀" },
      first: { title: "First", intuition: "a\nb" },
    },
  };
}

function row(chapterSlug: string, content: unknown, over: Record<string, unknown> = {}) {
  const text = JSON.stringify(content);
  return { subject_route: SUBJECT, chapter_slug: chapterSlug, content, content_sha256: sha256(text), source_commit: "test", ...over };
}

describe.skipIf(!HAS_ENV)("notes tables (migration 0376)", () => {
  let admin: SupabaseClient;
  let anon: SupabaseClient;

  beforeAll(() => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    anon = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
  });

  afterAll(async () => {
    await admin.from("notes_chapter_versions").delete().eq("subject_route", SUBJECT);
    await admin.from("notes_chapters").delete().eq("subject_route", SUBJECT);
  });

  const versions = async (chapterSlug: string) => {
    const { data, error } = await admin
      .from("notes_chapter_versions")
      .select("content_sha256")
      .eq("subject_route", SUBJECT)
      .eq("chapter_slug", chapterSlug)
      .order("id");
    if (error) throw new Error(error.message);
    return (data ?? []).map((v) => v.content_sha256 as string);
  };

  it("stores a chapter exactly as written, readable by anyone", async () => {
    const content = chapter("Round trip");
    const { error } = await admin.from("notes_chapters").insert(row("round-trip", content));
    expect(error).toBeNull();

    const { data, error: readErr } = await anon
      .from("notes_chapters")
      .select("content, content_sha256")
      .eq("subject_route", SUBJECT)
      .eq("chapter_slug", "round-trip")
      .single();
    expect(readErr).toBeNull();
    expect(data!.content).toEqual(content);
    // `json`, not `jsonb`: the keys come back in the order they were written.
    expect(Object.keys(data!.content.notes)).toEqual(["second", "first"]);
    expect(JSON.stringify(data!.content)).toBe(JSON.stringify(content));
    expect(data!.content_sha256).toBe(sha256(JSON.stringify(content)));
  });

  it("refuses a row whose hash is not its content's", async () => {
    const { error } = await admin.from("notes_chapters").insert(row("bad-hash", chapter("Bad hash"), { content_sha256: sha256("other") }));
    expect(error?.code).toBe("23514");
  });

  it("refuses content that is not a chapter", async () => {
    const notChapter = { chapter: { title: "no chapterName" }, notes: {} };
    expect((await admin.from("notes_chapters").insert(row("not-chapter", notChapter))).error?.code).toBe("23514");
    const noNotes = { chapter: { chapterName: "x" }, notes: [] };
    expect((await admin.from("notes_chapters").insert(row("no-notes", noNotes))).error?.code).toBe("23514");
  });

  it("refuses a slug that is not a plain slug", async () => {
    expect((await admin.from("notes_chapters").insert(row("Bad_Slug", chapter("x")))).error?.code).toBe("23514");
    expect((await admin.from("notes_chapters").insert(row("../up", chapter("x")))).error?.code).toBe("23514");
  });

  it("refuses a chapter over 1 MB", async () => {
    const huge = chapter("Huge", { padding: "x".repeat(1_100_000) });
    expect((await admin.from("notes_chapters").insert(row("huge", huge))).error?.code).toBe("23514");
  });

  it("keeps a version for each real change and none for a no-op", async () => {
    const v1 = chapter("Versions");
    expect((await admin.from("notes_chapters").insert(row("versions", v1))).error).toBeNull();
    expect(await versions("versions")).toEqual([sha256(JSON.stringify(v1))]);

    // Same content written again: nothing new in the history.
    const same = row("versions", v1, { source_commit: "again" });
    expect((await admin.from("notes_chapters").update(same).eq("subject_route", SUBJECT).eq("chapter_slug", "versions")).error).toBeNull();
    expect(await versions("versions")).toHaveLength(1);

    const v2 = chapter("Versions, edited");
    const { error } = await admin.from("notes_chapters").update(row("versions", v2)).eq("subject_route", SUBJECT).eq("chapter_slug", "versions");
    expect(error).toBeNull();
    expect(await versions("versions")).toEqual([sha256(JSON.stringify(v1)), sha256(JSON.stringify(v2))]);
  });

  it("lets the public write nothing and read no history", async () => {
    const ins = await anon.from("notes_chapters").insert(row("anon-insert", chapter("x")));
    expect(ins.error).not.toBeNull();

    const upd = await anon.from("notes_chapters").update({ source_commit: "anon" }).eq("subject_route", SUBJECT).select("chapter_slug");
    expect(upd.data ?? []).toEqual([]);
    const del = await anon.from("notes_chapters").delete().eq("subject_route", SUBJECT).select("chapter_slug");
    expect(del.data ?? []).toEqual([]);
    const { count } = await admin.from("notes_chapters").select("chapter_slug", { count: "exact", head: true }).eq("subject_route", SUBJECT);
    expect(count).toBeGreaterThan(0);

    const hist = await anon.from("notes_chapter_versions").select("id").eq("subject_route", SUBJECT);
    expect(hist.data ?? []).toEqual([]);
  });
  describe("the chapter summary (migration 0378)", () => {
    const meta = (name: string) => ({ chapterName: name, slugs: ["b", "a"], subtopics: [["a", "A \\(x\\) k̂", [["c", "C"]]]] });
    const withMeta = (m: unknown, over: Record<string, unknown> = {}) => ({ meta: m, meta_sha256: sha256(JSON.stringify(m)), ...over });

    it("stores a summary exactly as written, readable by anyone", async () => {
      const m = meta("Summary");
      expect((await admin.from("notes_chapters").insert(row("meta-ok", chapter("Summary"), withMeta(m)))).error).toBeNull();
      const { data, error } = await anon.from("notes_chapters").select("meta, meta_sha256").eq("subject_route", SUBJECT).eq("chapter_slug", "meta-ok").single();
      expect(error).toBeNull();
      expect(JSON.stringify(data!.meta)).toBe(JSON.stringify(m));
      expect(data!.meta_sha256).toBe(sha256(JSON.stringify(m)));
    });

    it("refuses a summary whose hash is wrong, a summary without its hash, and a hash without a summary", async () => {
      expect((await admin.from("notes_chapters").insert(row("meta-bad-hash", chapter("x"), withMeta(meta("x"), { meta_sha256: sha256("other") })))).error?.code).toBe("23514");
      expect((await admin.from("notes_chapters").insert(row("meta-no-hash", chapter("x"), { meta: meta("x") }))).error?.code).toBe("23514");
      expect((await admin.from("notes_chapters").insert(row("meta-no-meta", chapter("x"), { meta_sha256: sha256("x") }))).error?.code).toBe("23514");
    });

    it("refuses a summary that is not one", async () => {
      expect((await admin.from("notes_chapters").insert(row("meta-shape", chapter("x"), withMeta({ chapterName: "x", slugs: [] })))).error?.code).toBe("23514");
      expect((await admin.from("notes_chapters").insert(row("meta-shape2", chapter("x"), withMeta({ chapterName: 1, slugs: [], subtopics: [] })))).error?.code).toBe("23514");
    });

    it("writes no version for a summary-only change", async () => {
      const content = chapter("Meta versions");
      expect((await admin.from("notes_chapters").insert(row("meta-versions", content, withMeta(meta("one"))))).error).toBeNull();
      const { error } = await admin
        .from("notes_chapters")
        .update(withMeta(meta("two")))
        .eq("subject_route", SUBJECT)
        .eq("chapter_slug", "meta-versions");
      expect(error).toBeNull();
      expect(await versions("meta-versions")).toEqual([sha256(JSON.stringify(content))]);
    });
  });
});
