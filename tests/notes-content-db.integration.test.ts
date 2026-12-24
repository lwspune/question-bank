/**
 * The database reader the live notes pages use (src/lib/notes/contentDb.ts, ARCHITECTURE_SPEC.md
 * 1.4), against the TEST project as the public reads it: a chapter's text comes back exactly as
 * published, a missing chapter is null, and a bad name never reaches the database.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { NOTES_CHAPTERS } from "@/lib/notes/chapters";
import { serializeChapterContent } from "@/lib/notes/contentFiles";
import { createNotesDbReadText } from "@/lib/notes/contentDb";
import { sha256Hex } from "@/lib/notes/publishPlan";
import { testRunId } from "./helpers/runId";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY && !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const SUBJECT = `nt-${testRunId()}`;
const source = NOTES_CHAPTERS[0];
const text = serializeChapterContent({ chapter: source.chapter, notes: source.notes });

describe.skipIf(!HAS_ENV)("notes database reader", () => {
  let admin: SupabaseClient;
  let anon: SupabaseClient;

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    anon = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    const { error } = await admin.from("notes_chapters").insert({
      subject_route: SUBJECT,
      chapter_slug: source.chapterSlug,
      content: JSON.parse(text),
      content_sha256: sha256Hex(text),
      source_commit: "test",
    });
    if (error) throw new Error(`fixture: ${error.message}`);
  });

  afterAll(async () => {
    await admin.from("notes_chapter_versions").delete().eq("subject_route", SUBJECT);
    await admin.from("notes_chapters").delete().eq("subject_route", SUBJECT);
  });

  it("returns a real chapter's text exactly as published", async () => {
    const read = createNotesDbReadText(() => anon);
    expect(await read(`${SUBJECT}/${source.chapterSlug}.json`)).toBe(text);
  });

  it("returns null for a chapter with no row", async () => {
    const read = createNotesDbReadText(() => anon);
    expect(await read(`${SUBJECT}/not-a-chapter.json`)).toBeNull();
  });

  it("refuses a name that is not <subject>/<chapter>.json before asking the database", async () => {
    let asked = false;
    const read = createNotesDbReadText(() => {
      asked = true;
      return anon;
    });
    await expect(read("../x.json")).rejects.toThrow(/not a chapter file name/);
    expect(asked).toBe(false);
  });
});
