/**
 * The creator programme against the real database (migration 0316).
 *
 * - A student can read none of its tables.
 * - A friend who joins through an ACTIVE creator's link is marked via_creator
 *   by a trigger (no client can set or clear it), gets no 25% off, and their
 *   purchase earns the creator no free days: creators are paid in cash.
 * - An ordinary student's invite is unchanged.
 * - Ending a creator stops new friends being marked.
 * - The creator's sales are every pass and ebook their friends buy, refunds
 *   included as refunded, comps and other students' friends left out.
 * - Payouts are recorded once per reference.
 * - The first programme has a fixed number of seats, ended creators included.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { testRunId } from "./helpers/runId";
import { mustSignIn, SIGN_IN_TEST_TIMEOUT_MS } from "./helpers/fixture";
import {
  attachReferral,
  completeReferral,
  getOrCreateReferralCode,
  readReferralDiscount,
} from "@/lib/referrals/service";
import { REFERRAL_FRIEND_PCT, refCookieValue } from "@/lib/referrals/referral";
import {
  addCreator,
  endCreator,
  isActiveCreatorCode,
  readCreatorCard,
  readCreatorSales,
  readCreators,
  readPaidTotal,
  recordPayout,
} from "@/lib/creators/service";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const RUN_ID = testRunId();
const PASSWORD = "test-password-12345";
const DAY = 24 * 60 * 60 * 1000;

describe.skipIf(!HAS_ENV)("creator programme", () => {
  let admin: SupabaseClient;
  const ids: Record<string, string> = {};
  const users: Record<string, { id: string; created_at: string }> = {};
  const codes: Record<string, string> = {};
  let opened = new Date();
  const handle = `t${RUN_ID}`.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 30);

  const make = async (name: string) => {
    const { data, error } = await admin.auth.admin.createUser({
      email: `creator-${name}-${RUN_ID}@test.local`,
      password: PASSWORD,
      email_confirm: true,
    });
    if (error || !data.user) throw new Error(`create ${name}: ${error?.message}`);
    ids[name] = data.user.id;
    users[name] = { id: data.user.id, created_at: data.user.created_at };
  };

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { persistSession: false },
    });
    opened = new Date(Date.now() - 60_000);
    await make("creator");
    await make("student");
    codes.creator = await getOrCreateReferralCode(admin, ids.creator);
    codes.student = await getOrCreateReferralCode(admin, ids.student);
    for (const f of ["c1", "c2", "s1", "late"]) await make(f);
  });

  afterAll(async () => {
    await admin.from("creator_payouts").delete().eq("creator_id", ids.creator);
    for (const id of Object.values(ids)) await admin.auth.admin.deleteUser(id);
  });

  it("a student can read none of the tables", async () => {
    const student = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
      auth: { persistSession: false },
    });
    await mustSignIn("creator student", student, { email: `creator-student-${RUN_ID}@test.local`, password: PASSWORD });
    for (const t of ["creators", "creator_payouts", "creator_settings"]) {
      const r = await student.from(t).select("*");
      expect(r.data ?? []).toEqual([]);
    }
  }, SIGN_IN_TEST_TIMEOUT_MS);

  it("adds a creator, whose code then reads as a creator's", async () => {
    expect(await isActiveCreatorCode(admin, codes.creator)).toBe(false);
    await addCreator(admin, { userId: ids.creator, handle });
    expect(await isActiveCreatorCode(admin, codes.creator)).toBe(true);
    expect(await isActiveCreatorCode(admin, codes.student)).toBe(false);
    const row = (await readCreators(admin)).find((c) => c.userId === ids.creator);
    expect(row).toMatchObject({ handle, pct: 50, endedAt: null });
  });

  it("marks a friend who joins through a creator, and gives them no discount", async () => {
    expect(await attachReferral(admin, users.c1, refCookieValue(codes.creator, opened), new Date())).toBe(true);
    expect(await attachReferral(admin, users.s1, refCookieValue(codes.student, opened), new Date())).toBe(true);
    const { data } = await admin.from("referrals").select("friend_id, via_creator").in("friend_id", [ids.c1, ids.s1]);
    const via = Object.fromEntries((data ?? []).map((r) => [r.friend_id, r.via_creator]));
    expect(via[ids.c1]).toBe(true);
    expect(via[ids.s1]).toBe(false);
    expect(await readReferralDiscount(admin, ids.c1)).toBe(0);
    expect(await readReferralDiscount(admin, ids.s1)).toBe(REFERRAL_FRIEND_PCT);
  });

  it("no client can set or clear the mark", async () => {
    const { error } = await admin.from("referrals").update({ via_creator: false }).eq("friend_id", ids.c1);
    expect(error).toBeNull();
    const { data } = await admin.from("referrals").select("via_creator").eq("friend_id", ids.c1).single();
    expect(data?.via_creator).toBe(true);
  });

  it("gives the creator no free days for a sale", async () => {
    expect(await completeReferral(admin, ids.c1, `pay_c1_${RUN_ID}`)).toBe("creator");
    const { count } = await admin
      .from("entitlements")
      .select("id", { count: "exact", head: true })
      .eq("user_id", ids.creator)
      .eq("source", "referral");
    expect(count).toBe(0);
  });

  it("reads every pass and ebook the creator's friends buy, and nothing else", async () => {
    const until = new Date(Date.now() + 182 * DAY).toISOString();
    const ins = await admin.from("entitlements").insert([
      { user_id: ids.c1, scope: "mocks", source: "razorpay", status: "active", amount_paise: 25000, provider_ref: `pay_c1_${RUN_ID}`, expires_at: until },
      { user_id: ids.c1, scope: "mocks", source: "razorpay", status: "revoked", amount_paise: 25000, provider_ref: `pay_c1r_${RUN_ID}`, expires_at: until },
      { user_id: ids.c1, scope: "mocks", source: "comp", status: "active", expires_at: until },
      { user_id: ids.s1, scope: "mocks", source: "razorpay", status: "active", amount_paise: 25000, provider_ref: `pay_s1_${RUN_ID}`, expires_at: until },
    ]);
    if (ins.error) throw new Error(ins.error.message);
    const { data: book } = await admin.from("ebooks").select("slug").limit(1).maybeSingle();
    if (book) {
      const e = await admin.from("ebook_purchases").insert({
        user_id: ids.c1, ebook_slug: book.slug, amount_paise: 9900, payment_id: `pay_c1e_${RUN_ID}`,
      });
      if (e.error) throw new Error(e.error.message);
    }

    const sales = await readCreatorSales(admin, ids.creator);
    const byId = Object.fromEntries(sales.map((s) => [s.paymentId, s]));
    expect(Object.keys(byId).sort()).toEqual(
      [`pay_c1_${RUN_ID}`, `pay_c1r_${RUN_ID}`, ...(book ? [`pay_c1e_${RUN_ID}`] : [])].sort()
    );
    expect(byId[`pay_c1_${RUN_ID}`]).toMatchObject({ kind: "pass", amountPaise: 25000, refunded: false, provider: "razorpay", currency: "INR" });
    expect(byId[`pay_c1r_${RUN_ID}`].refunded).toBe(true);
    if (book) expect(byId[`pay_c1e_${RUN_ID}`]).toMatchObject({ kind: "ebook", amountPaise: 9900, refunded: false });
    expect(await readCreatorCard(admin, ids.creator)).toEqual({ pct: 50, joined: 1, buyers: 1 });
    expect(await readCreatorCard(admin, ids.student)).toBeNull();
  });

  it("records a payout once per reference", async () => {
    await recordPayout(admin, { creatorId: ids.creator, amountPaise: 5000, reference: `upi-${RUN_ID}` });
    await expect(
      recordPayout(admin, { creatorId: ids.creator, amountPaise: 5000, reference: `upi-${RUN_ID}` })
    ).rejects.toThrow();
    expect(await readPaidTotal(admin, ids.creator)).toBe(5000);
  });

  it("ending a creator stops new friends being marked", async () => {
    expect(await endCreator(admin, ids.creator)).toBe(true);
    expect(await endCreator(admin, ids.creator)).toBe(false);
    expect(await isActiveCreatorCode(admin, codes.creator)).toBe(false);
    expect(await attachReferral(admin, users.c2, refCookieValue(codes.creator, opened), new Date())).toBe(true);
    const { data } = await admin.from("referrals").select("via_creator").eq("friend_id", ids.c2).single();
    expect(data?.via_creator).toBe(false);
  });

  it("refuses a creator past the seats, ended creators included", async () => {
    const { count } = await admin.from("creators").select("user_id", { count: "exact", head: true });
    const before = await admin.from("creator_settings").select("seat_cap").single();
    if (before.error) throw new Error(before.error.message);
    await admin.from("creator_settings").update({ seat_cap: count ?? 0 }).eq("id", true);
    try {
      await expect(addCreator(admin, { userId: ids.late, handle: `${handle}x`.slice(0, 40) })).rejects.toThrow(/seats/i);
    } finally {
      await admin.from("creator_settings").update({ seat_cap: before.data.seat_cap }).eq("id", true);
    }
  });
});
