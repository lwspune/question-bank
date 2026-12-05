/**
 * Teacher accounts (migration 0320, TEACHER_SITE_SPEC.md): anyone who signs in
 * on createquestionpaper.pyqvault.com is a teacher. The DATABASE keeps who may
 * write that row (only its own user), and the student emails leave teachers out.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { mustSignIn } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";
import { ensureTeacherAccount, isTeacherAccount } from "@/lib/teacher/accounts";
import { readStudents } from "@/lib/email/service";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const RUN_ID = testRunId();
const PASSWORD = "teacher-account-test-pw-1234";

describe.skipIf(!HAS_ENV)("teacher accounts (migration 0320)", () => {
  let admin: SupabaseClient;
  let anon: SupabaseClient;
  const users: { id: string; client: SupabaseClient }[] = [];

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    anon = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    for (let i = 0; i < 2; i++) {
      // Not @test.local: the shared test project's teardown sweeps those mid-run.
      const email = `teacher-${RUN_ID}-${i}@test.invalid`;
      const { data, error } = await admin.auth.admin.createUser({ email, password: PASSWORD, email_confirm: true });
      if (error) throw new Error(`user fixture: ${error.message}`);
      const client = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
      await mustSignIn(email, client, { email, password: PASSWORD });
      users.push({ id: data.user!.id, client });
    }
  });

  afterAll(async () => {
    for (const u of users) {
      await admin.from("teacher_accounts").delete().eq("user_id", u.id);
      await admin.auth.admin.deleteUser(u.id);
    }
  });

  it("records a signed-in user as a teacher, once however often it runs", async () => {
    const [t] = users;
    expect(await isTeacherAccount(t.client, t.id)).toBe(false);
    await ensureTeacherAccount(t.client, t.id);
    await ensureTeacherAccount(t.client, t.id);
    expect(await isTeacherAccount(t.client, t.id)).toBe(true);
    const { count } = await admin.from("teacher_accounts").select("user_id", { count: "exact", head: true }).eq("user_id", t.id);
    expect(count).toBe(1);
  });

  it("refuses a row written for someone else", async () => {
    const [t, other] = users;
    const { error } = await t.client.from("teacher_accounts").insert({ user_id: other.id });
    expect(error).not.toBeNull();
    expect(await isTeacherAccount(admin, other.id)).toBe(false);
  });

  it("shows a teacher their own row only, and a visitor none", async () => {
    const [t, other] = users;
    const { data: mine } = await other.client.from("teacher_accounts").select("user_id");
    expect((mine ?? []).map((r) => r.user_id)).not.toContain(t.id);
    const { data: anonRows } = await anon.from("teacher_accounts").select("user_id");
    expect(anonRows ?? []).toEqual([]);
  });

  it("leaves teachers out of the student email roster, and keeps everyone else", async () => {
    const [t, student] = users;
    const ids = new Set((await readStudents(admin)).map((s) => s.userId));
    expect(ids.has(t.id)).toBe(false);
    expect(ids.has(student.id)).toBe(true);
  });
});
