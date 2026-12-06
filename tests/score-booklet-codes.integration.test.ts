/**
 * Integration test: booklet-code orders and uploads for the score calculators
 * (migration 0324, RIMC December 2026 Phase 2).
 *
 * Pins the rules the database itself enforces, so no script or route can break
 * them: an order must name every question of the reference booklet exactly once
 * (a bad order would mark every student of that code wrong), the orders are
 * readable by everyone (the calculator page reads them signed out), and an
 * upload row is readable by its own student only (it points at their photos).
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
const PASSWORD = "booklet-test-password-1234";
const range = (n: number) => Array.from({ length: n }, (_, i) => i + 1);

describe.skipIf(!HAS_ENV)("booklet codes (0324)", { timeout: SIGN_IN_TEST_TIMEOUT_MS }, () => {
  let admin: SupabaseClient;
  let anon: SupabaseClient;
  const users: string[] = [];

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    anon = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
  });

  afterAll(async () => {
    if (!admin) return;
    await admin.from("score_booklet_uploads").delete().eq("sitting", SITTING);
    await admin.from("score_booklet_orders").delete().eq("sitting", SITTING);
    for (const u of users) await admin.auth.admin.deleteUser(u);
  });

  it("accepts a full reordering and refuses anything else", async () => {
    const ok = await admin
      .from("score_booklet_orders")
      .insert({ calculator: "rimc", sitting: SITTING, code: "A", ref_numbers: range(75).reverse() });
    expect(ok.error).toBeNull();

    const dup = await admin
      .from("score_booklet_orders")
      .insert({ calculator: "rimc", sitting: SITTING, code: "B", ref_numbers: [...range(74), 74] });
    expect(dup.error).not.toBeNull();

    const short = await admin
      .from("score_booklet_orders")
      .insert({ calculator: "rimc", sitting: SITTING, code: "C", ref_numbers: range(74) });
    expect(short.error).not.toBeNull();
  });

  it("lets anyone read the orders but not write them", async () => {
    const { data, error } = await anon.from("score_booklet_orders").select("code").eq("sitting", SITTING);
    expect(error).toBeNull();
    expect((data ?? []).map((r) => r.code)).toEqual(["A"]);
    const w = await anon.from("score_booklet_orders").insert({ calculator: "rimc", sitting: SITTING, code: "C", ref_numbers: range(75) });
    expect(w.error).not.toBeNull();
  });

  it("shows an upload to its own student only", async () => {
    const mk = async (tag: string) => {
      const email = `booklet-${tag}-${RUN_ID}@test.local`;
      const { data, error } = await admin.auth.admin.createUser({ email, password: PASSWORD, email_confirm: true });
      if (error) throw new Error(`createUser ${tag}: ${error.message}`);
      users.push(data.user.id);
      const c = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
      await mustSignIn(`sign in ${tag}`, c, { email, password: PASSWORD });
      return { id: data.user.id, client: c };
    };
    const owner = await mk("own");
    const other = await mk("other");
    const ins = await admin
      .from("score_booklet_uploads")
      .insert({ calculator: "rimc", sitting: SITTING, code: "B", user_id: owner.id, file_count: 3 })
      .select("id")
      .single();
    expect(ins.error).toBeNull();

    const mine = await owner.client.from("score_booklet_uploads").select("id").eq("sitting", SITTING);
    expect(mine.data?.map((r) => r.id)).toEqual([ins.data!.id]);
    const theirs = await other.client.from("score_booklet_uploads").select("id").eq("sitting", SITTING);
    expect(theirs.data ?? []).toEqual([]);
    const self = await owner.client
      .from("score_booklet_uploads")
      .insert({ calculator: "rimc", sitting: SITTING, code: "C", user_id: owner.id, file_count: 1 });
    expect(self.error).not.toBeNull(); // writes go through the server only
  });
});
