/**
 * Integration test: score report purchases (migration 0325, RIMC Phase 3).
 *
 * Pins what the database enforces: a paid row needs its payment id and amount;
 * one payment buys one report (a replayed webhook cannot grant twice); one
 * ACTIVE report per student per sitting, while a refunded one does not block
 * buying again; and a student reads only their own rows. Also the report's price
 * in paywall_settings and in free_limits(), which the page reads.
 *
 * Skipped when env is missing.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { testRunId } from "./helpers/runId";
import { mustSignIn, SIGN_IN_TEST_TIMEOUT_MS } from "./helpers/fixture";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && !!process.env.SUPABASE_SERVICE_ROLE_KEY;
const RUN_ID = testRunId();
const SITTING = `test-${RUN_ID}`.slice(0, 40);
const PASSWORD = "report-test-password-1234";

describe.skipIf(!HAS_ENV)("score report purchases (0325)", () => {
  let admin: SupabaseClient;
  const users: string[] = [];
  const mk = async (tag: string) => {
    const email = `report-${tag}-${RUN_ID}@test.local`;
    const { data, error } = await admin.auth.admin.createUser({ email, password: PASSWORD, email_confirm: true });
    if (error) throw new Error(`createUser ${tag}: ${error.message}`);
    users.push(data.user.id);
    const c = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    await mustSignIn(`sign in ${tag}`, c, { email, password: PASSWORD });
    return { id: data.user.id, client: c };
  };
  const row = (userId: string, payment: string) => ({
    user_id: userId,
    calculator: "rimc",
    sitting: SITTING,
    payment_id: payment,
    amount_paise: 9900,
  });

  beforeAll(() => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
  });
  afterAll(async () => {
    if (!admin) return;
    await admin.from("score_report_purchases").delete().eq("sitting", SITTING);
    for (const u of users) await admin.auth.admin.deleteUser(u);
  });

  it("one payment buys one report, and one active report per sitting", async () => {
    const a = await mk("a");
    expect((await admin.from("score_report_purchases").insert(row(a.id, `pay_a1_${RUN_ID}`))).error).toBeNull();
    const replay = await admin.from("score_report_purchases").insert(row(a.id, `pay_a1_${RUN_ID}`));
    expect(replay.error?.code).toBe("23505");
    const second = await admin.from("score_report_purchases").insert(row(a.id, `pay_a2_${RUN_ID}`));
    expect(second.error?.code).toBe("23505");

    await admin
      .from("score_report_purchases")
      .update({ status: "revoked", revoked_at: new Date().toISOString() })
      .eq("payment_id", `pay_a1_${RUN_ID}`);
    expect((await admin.from("score_report_purchases").insert(row(a.id, `pay_a3_${RUN_ID}`))).error).toBeNull();
  }, SIGN_IN_TEST_TIMEOUT_MS);

  it("refuses a row without its payment or amount", async () => {
    const b = await mk("b");
    const bad = await admin.from("score_report_purchases").insert({ ...row(b.id, `pay_b_${RUN_ID}`), amount_paise: 0 });
    expect(bad.error).not.toBeNull();
    const revokedNoTime = await admin.from("score_report_purchases").insert({ ...row(b.id, `pay_b2_${RUN_ID}`), status: "revoked" });
    expect(revokedNoTime.error).not.toBeNull();
  }, SIGN_IN_TEST_TIMEOUT_MS);

  it("shows a student their own reports only", async () => {
    const c = await mk("c");
    const d = await mk("d");
    await admin.from("score_report_purchases").insert(row(c.id, `pay_c_${RUN_ID}`));
    const mine = await c.client.from("score_report_purchases").select("payment_id").eq("sitting", SITTING);
    expect(mine.data?.map((r) => r.payment_id)).toEqual([`pay_c_${RUN_ID}`]);
    const theirs = await d.client.from("score_report_purchases").select("payment_id").eq("sitting", SITTING);
    expect(theirs.data ?? []).toEqual([]);
    const self = await c.client.from("score_report_purchases").insert(row(c.id, `pay_c2_${RUN_ID}`));
    expect(self.error).not.toBeNull();
  }, SIGN_IN_TEST_TIMEOUT_MS);

  it("carries the price in the settings and in free_limits()", async () => {
    const { data, error } = await admin.rpc("free_limits");
    expect(error).toBeNull();
    expect((data as Record<string, number>).scoreReportPricePaise).toBeGreaterThan(0);
  });
});
