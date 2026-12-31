/**
 * Photo questions (0364): a photo is kept 30 days, then its file is deleted
 * and only the text read from it stays (npm run v:photos:purge,
 * lib/chat/photoAdmin.ts purgeOldPhotos). Runs against the TEST database.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import { purgeOldPhotos } from "@/lib/chat/photoAdmin";
import { photoPurgeCutoff } from "@/lib/chat/photo";
import { testRunId } from "./helpers/runId";

const RUN = testRunId();
const HAS_ENV = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;
const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0x10]);
const READ = { questions: [{ stem: "Which gas fills balloons?", options: [], englishStem: "Which gas fills balloons?" }], note: "" };

describe.skipIf(!HAS_ENV)("purging photos after 30 days", () => {
  let admin: SupabaseClient;
  let user = "";
  const oldId = randomUUID();
  const newId = randomUUID();

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    const { data, error } = await admin.auth.admin.createUser({ email: `photo-purge-${RUN}@test.local`, password: `Pw-${RUN}-x9`, email_confirm: true });
    if (error) throw new Error(error.message);
    user = data.user.id;
    for (const [id, days] of [
      [oldId, 31],
      [newId, 2],
    ] as const) {
      const path = `${user}/${id}.jpg`;
      const up = await admin.storage.from("v-photos").upload(path, JPEG, { contentType: "image/jpeg" });
      if (up.error) throw new Error(up.error.message);
      const { error: e } = await admin
        .from("v_photos")
        .insert({ id, user_id: user, storage_path: path, read: READ, created_at: new Date(Date.now() - days * 86_400_000).toISOString() });
      if (e) throw new Error(e.message);
    }
  });

  afterAll(async () => {
    if (!user) return;
    await admin.storage.from("v-photos").remove([`${user}/${oldId}.jpg`, `${user}/${newId}.jpg`]);
    await admin.auth.admin.deleteUser(user);
  });

  it("a dry run only counts", async () => {
    const r = await purgeOldPhotos(admin, photoPurgeCutoff(new Date()), { apply: false });
    expect(r.due).toBeGreaterThanOrEqual(1);
    expect(r.deleted).toBe(0);
    const { data } = await admin.from("v_photos").select("storage_path").eq("id", oldId).single();
    expect(data!.storage_path).not.toBeNull();
  });

  it("deletes a photo older than 30 days and keeps its text; keeps a newer photo", async () => {
    await purgeOldPhotos(admin, photoPurgeCutoff(new Date()), { apply: true });
    const { data: old } = await admin.from("v_photos").select("storage_path, photo_deleted_at, read").eq("id", oldId).single();
    expect(old!.storage_path).toBeNull();
    expect(old!.photo_deleted_at).not.toBeNull();
    expect(old!.read).toEqual(READ);
    expect((await admin.storage.from("v-photos").download(`${user}/${oldId}.jpg`)).data).toBeNull();
    const { data: fresh } = await admin.from("v_photos").select("storage_path").eq("id", newId).single();
    expect(fresh!.storage_path).toBe(`${user}/${newId}.jpg`);
  });

  it("does the same for a V+ student's photo of their working, and leaves typed turns alone (0403)", async () => {
    const chapter = await admin.from("chapters").select("id").limit(1).single();
    const lesson = await admin.from("v_plus_lessons").insert({ user_id: user, chapter_id: chapter.data!.id, idea: "a/b" }).select("id").single();
    if (lesson.error) throw new Error(lesson.error.message);
    const id = randomUUID();
    const path = `${user}/plus-${id}.jpg`;
    expect((await admin.storage.from("v-photos").upload(path, JPEG, { contentType: "image/jpeg" })).error).toBeNull();
    const created_at = new Date(Date.now() - 31 * 86_400_000).toISOString();
    const base = { lesson_id: lesson.data.id, user_id: user, moment: "teach", created_at };
    const made = await admin.from("v_plus_turns").insert([
      { ...base, id, n: 1, said: "my lines", photo: true, storage_path: path },
      { ...base, id: randomUUID(), n: 2, said: "typed only", photo: false, storage_path: null },
    ]);
    expect(made.error).toBeNull();
    await purgeOldPhotos(admin, photoPurgeCutoff(new Date()), { apply: true });
    const { data } = await admin.from("v_plus_turns").select("said, storage_path, photo_deleted_at").eq("user_id", user).order("n");
    expect(data).toEqual([
      { said: "my lines", storage_path: null, photo_deleted_at: expect.any(String) },
      { said: "typed only", storage_path: null, photo_deleted_at: null },
    ]);
    expect((await admin.storage.from("v-photos").download(path)).data).toBeNull();
  });

  it("refuses a row that names a file once its photo is marked deleted, or none while it is not", async () => {
    const both = await admin.from("v_photos").insert({ user_id: user, storage_path: "x.jpg", photo_deleted_at: new Date().toISOString(), read: READ });
    expect(both.error).not.toBeNull();
    const neither = await admin.from("v_photos").insert({ user_id: user, storage_path: null, read: READ });
    expect(neither.error).not.toBeNull();
  });
});
