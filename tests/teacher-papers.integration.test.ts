/**
 * The teacher site's saved papers, name and logo (migration 0321,
 * TEACHER_SITE_SPEC.md Phase 2). The DATABASE holds the rules: own papers
 * only, teacher accounts only, 200 questions at most, a real title; the name
 * and logo are written by the server alone and read back as the download's
 * header.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import { mustSignIn } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";
import { ensureTeacherAccount } from "@/lib/teacher/accounts";
import { createPaper, deletePaper, getPaper, listPapers, updatePaper } from "@/lib/teacher/papers";
import { readTeacherHeader, readTeacherProfile, saveTeacherProfile } from "@/lib/teacher/profile";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const RUN_ID = testRunId();
const PASSWORD = "teacher-papers-test-pw-1234";
const PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
  "base64"
);

describe.skipIf(!HAS_ENV)("teacher papers, name and logo (migration 0321)", () => {
  let admin: SupabaseClient;
  let anon: SupabaseClient;
  // [teacher, second teacher, a student who never signed in on the teacher site]
  const users: { id: string; client: SupabaseClient }[] = [];

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    anon = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    for (let i = 0; i < 3; i++) {
      const email = `teacher-papers-${RUN_ID}-${i}@test.invalid`;
      const { data, error } = await admin.auth.admin.createUser({ email, password: PASSWORD, email_confirm: true });
      if (error) throw new Error(`user fixture: ${error.message}`);
      const client = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
      await mustSignIn(email, client, { email, password: PASSWORD });
      users.push({ id: data.user!.id, client });
    }
    await ensureTeacherAccount(users[0].client, users[0].id);
    await ensureTeacherAccount(users[1].client, users[1].id);
  });

  afterAll(async () => {
    for (const u of users) {
      await admin.storage.from("teacher-logos").remove([`${u.id}/logo`]);
      await admin.from("teacher_papers").delete().eq("user_id", u.id);
      await admin.from("teacher_accounts").delete().eq("user_id", u.id);
      await admin.auth.admin.deleteUser(u.id);
    }
  });

  it("saves, lists, edits and deletes a teacher's own paper, keeping question order", async () => {
    const [t] = users;
    const ids = [randomUUID(), randomUUID(), randomUUID()];
    const made = await createPaper(t.client, t.id, { title: "  Unit Test 1  ", questionIds: ids });
    expect(made.title).toBe("Unit Test 1");
    expect((await getPaper(t.client, made.id))?.questionIds).toEqual(ids);

    const reordered = [ids[2], ids[0]];
    await updatePaper(t.client, made.id, { title: "Unit Test 1 (revised)", questionIds: reordered });
    const got = await getPaper(t.client, made.id);
    expect(got).toMatchObject({ title: "Unit Test 1 (revised)", questionIds: reordered });

    expect((await listPapers(t.client)).map((p) => p.id)).toContain(made.id);
    await deletePaper(t.client, made.id);
    expect(await getPaper(t.client, made.id)).toBeNull();
  });

  it("keeps a paper private to its teacher", async () => {
    const [t, other] = users;
    const made = await createPaper(t.client, t.id, { title: "Mine", questionIds: [] });
    expect(await getPaper(other.client, made.id)).toBeNull();
    expect(await listPapers(other.client)).toEqual([]);
    const { data: anonRows } = await anon.from("teacher_papers").select("id");
    expect(anonRows ?? []).toEqual([]);
    // Another teacher's edit or delete touches nothing.
    await updatePaper(other.client, made.id, { title: "Taken" }).catch(() => undefined);
    await deletePaper(other.client, made.id).catch(() => undefined);
    expect((await getPaper(t.client, made.id))?.title).toBe("Mine");
  });

  it("lets only a teacher account save a paper", async () => {
    const student = users[2];
    await expect(createPaper(student.client, student.id, { title: "No", questionIds: [] })).rejects.toThrow();
  });

  it("refuses a paper over 200 questions or with a blank title", async () => {
    const [t] = users;
    const many = Array.from({ length: 201 }, () => randomUUID());
    await expect(createPaper(t.client, t.id, { title: "Too long", questionIds: many })).rejects.toThrow();
    await expect(createPaper(t.client, t.id, { title: "   ", questionIds: [] })).rejects.toThrow();
  });

  it("stores the name and logo through the server, and reads them back as the download header", async () => {
    const [t] = users;
    // A teacher cannot write their own name or logo path directly (no update policy).
    await t.client.from("teacher_accounts").update({ display_name: "Direct" }).eq("user_id", t.id);
    expect((await readTeacherProfile(t.client, t.id))?.displayName ?? null).toBeNull();

    await saveTeacherProfile(admin, t.id, { displayName: " Sunrise Academy ", logo: PNG });
    expect(await readTeacherProfile(t.client, t.id)).toEqual({ displayName: "Sunrise Academy", hasLogo: true });
    const header = await readTeacherHeader(admin, t.id);
    expect(header?.name).toBe("Sunrise Academy");
    expect(header?.logo?.equals(PNG)).toBe(true);

    await saveTeacherProfile(admin, t.id, { displayName: "", removeLogo: true });
    expect(await readTeacherProfile(t.client, t.id)).toEqual({ displayName: null, hasLogo: false });
    expect(await readTeacherHeader(admin, t.id)).toBeNull();
  });

  it("refuses a logo that is not a PNG or JPEG, or over 500 KB, before storing anything", async () => {
    const [, t2] = users;
    await expect(saveTeacherProfile(admin, t2.id, { logo: Buffer.from("GIF89a....") })).rejects.toThrow(/PNG or JPEG/);
    const big = Buffer.concat([PNG, Buffer.alloc(512_001)]);
    await expect(saveTeacherProfile(admin, t2.id, { logo: big })).rejects.toThrow(/500 KB/);
    expect(await readTeacherProfile(t2.client, t2.id)).toEqual({ displayName: null, hasLogo: false });
  });
});
