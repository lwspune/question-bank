/**
 * Granting free premium finds the student by email IN THE DATABASE
 * (migration 0310 auth_user_id_by_email), never by listing accounts.
 *
 * Why: grantEntitlement read listUsers({ perPage: 1000 }), the NEWEST 1,000
 * accounts only. At 5,279 accounts (2026-12-04) every student who signed up
 * before the newest thousand got "No account for that email" from the grant
 * dialog, and /dashboard/entitlements showed their email as "(unknown)". The
 * test project has far fewer than 1,000 accounts, so it cannot reproduce the
 * page boundary; the source check below pins that the list is gone.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { grantEntitlement, listEntitlements } from "@/lib/entitlements/admin";
import { testRunId } from "./helpers/runId";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

describe("entitlements admin never lists accounts", () => {
  it("does not call listUsers (one page = the newest 1,000 accounts only)", () => {
    const src = readFileSync(join(__dirname, "..", "src", "lib", "entitlements", "admin.ts"), "utf8");
    expect(src).not.toMatch(/listUsers\s*\(/);
  });
});

describe.skipIf(!HAS_ENV)("grant by email (migration 0310)", () => {
  let admin: SupabaseClient;
  let anon: SupabaseClient;
  const RUN_ID = testRunId();
  const email = `grant-lookup-${RUN_ID}@test.local`;
  let userId: string | null = null;
  let granterId: string | null = null;

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { persistSession: false },
    });
    anon = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
      auth: { persistSession: false },
    });
    const mk = async (e: string) => {
      const { data, error } = await admin.auth.admin.createUser({
        email: e,
        password: `pw-${RUN_ID}-${randomUUID()}`,
        email_confirm: true,
      });
      if (error) throw error;
      return data.user!.id;
    };
    userId = await mk(email);
    granterId = await mk(`grant-lookup-staff-${RUN_ID}@test.local`);
  });

  afterAll(async () => {
    if (!admin) return;
    for (const id of [userId, granterId]) {
      if (!id) continue;
      await admin.from("entitlements").delete().eq("user_id", id);
      await admin.auth.admin.deleteUser(id);
    }
  });

  it("finds the account whatever the email's case and spacing", async () => {
    const { data, error } = await admin.rpc("auth_user_id_by_email", { p_email: `  ${email.toUpperCase()} ` });
    expect(error).toBeNull();
    expect(data).toBe(userId);
  });

  it("returns null for an email with no account", async () => {
    const { data, error } = await admin.rpc("auth_user_id_by_email", { p_email: `nobody-${RUN_ID}@test.local` });
    expect(error).toBeNull();
    expect(data).toBeNull();
  });

  it("is closed to the anon key", async () => {
    const { error } = await anon.rpc("auth_user_id_by_email", { p_email: email });
    expect(error).not.toBeNull();
  });

  it("grants to the account, and the list shows its email", async () => {
    const result = await grantEntitlement({
      email: email.toUpperCase(),
      scope: "all",
      expiresAt: null,
      note: `test ${RUN_ID}`,
      grantedBy: granterId!,
    });
    expect(result).toMatchObject({ kind: "ok", userId });

    const list = await listEntitlements();
    expect(list.kind).toBe("ok");
    if (list.kind !== "ok") return;
    const row = list.rows.find((r) => r.userId === userId);
    expect(row?.email).toBe(email);
  });

  it("still says user_not_found for an email with no account", async () => {
    const result = await grantEntitlement({
      email: `nobody-${RUN_ID}@test.local`,
      scope: "all",
      expiresAt: null,
      note: null,
      grantedBy: granterId!,
    });
    expect(result).toEqual({ kind: "user_not_found" });
  });
});
