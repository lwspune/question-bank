/**
 * study_feedback (migration 0314): "How was this?" at the end of a drill, a
 * notes checkpoint, a Learn lesson or a download. A student writes and reads
 * only their own rows; one row per (student, moment, ref), so a re-tap updates
 * it; the CHECKs refuse an unknown moment or rating. Skipped when env is missing.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { mustSignIn } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const PASSWORD = "study-feedback-pw-1234";
const RUN_ID = testRunId();
const ALICE = `sfb-alice-${RUN_ID}@test.local`;
const BOB = `sfb-bob-${RUN_ID}@test.local`;

describe.skipIf(!HAS_ENV)("study_feedback RLS", () => {
  let admin: SupabaseClient;
  let anon: SupabaseClient;
  let alice: SupabaseClient;
  let bob: SupabaseClient;
  let aliceId: string;
  let bobId: string;

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    const [{ data: a }, { data: b }] = await Promise.all([
      admin.auth.admin.createUser({ email: ALICE, password: PASSWORD, email_confirm: true }),
      admin.auth.admin.createUser({ email: BOB, password: PASSWORD, email_confirm: true }),
    ]);
    aliceId = a.user!.id;
    bobId = b.user!.id;
    anon = createClient(url, anonKey, { auth: { persistSession: false } });
    alice = createClient(url, anonKey, { auth: { persistSession: false } });
    bob = createClient(url, anonKey, { auth: { persistSession: false } });
    await mustSignIn(ALICE, alice, { email: ALICE, password: PASSWORD });
    await mustSignIn(BOB, bob, { email: BOB, password: PASSWORD });
  });

  afterAll(async () => {
    // Deleting the users cascades their rows.
    if (aliceId) await admin.auth.admin.deleteUser(aliceId);
    if (bobId) await admin.auth.admin.deleteUser(bobId);
  });

  it("a student saves a rating and a re-tap updates the same row", async () => {
    const row = { user_id: aliceId, moment: "drill", ref: "q1,q2", rating: "useful" };
    const first = await alice.from("study_feedback").upsert(row, { onConflict: "user_id,moment,ref" });
    expect(first.error).toBeNull();
    const second = await alice
      .from("study_feedback")
      .upsert({ ...row, rating: "not_useful", comment: "all too easy" }, { onConflict: "user_id,moment,ref" });
    expect(second.error).toBeNull();

    const { data } = await alice.from("study_feedback").select("rating, comment").eq("user_id", aliceId);
    expect(data).toEqual([{ rating: "not_useful", comment: "all too easy" }]);
  });

  it("a student cannot read another student's rows", async () => {
    const { data } = await bob.from("study_feedback").select("id").eq("user_id", aliceId);
    expect(data ?? []).toHaveLength(0);
  });

  it("a student cannot write a row as another student", async () => {
    const { error } = await bob
      .from("study_feedback")
      .insert({ user_id: aliceId, moment: "download", ref: "paper", rating: "okay" });
    expect(error).not.toBeNull();
  });

  it("a student cannot change another student's row", async () => {
    await bob
      .from("study_feedback")
      .update({ rating: "useful" })
      .eq("user_id", aliceId);
    const { data } = await admin.from("study_feedback").select("rating").eq("user_id", aliceId).single();
    expect(data!.rating).toBe("not_useful");
  });

  it("anon cannot write", async () => {
    const { error } = await anon
      .from("study_feedback")
      .insert({ user_id: aliceId, moment: "drill", ref: "x", rating: "okay" });
    expect(error).not.toBeNull();
  });

  it("the CHECKs refuse an unknown moment, an unknown rating and an empty ref", async () => {
    const bad = [
      { user_id: aliceId, moment: "mock", ref: "x", rating: "okay" },
      { user_id: aliceId, moment: "drill", ref: "x", rating: "great" },
      { user_id: aliceId, moment: "drill", ref: "", rating: "okay" },
    ];
    for (const row of bad) {
      const { error } = await alice.from("study_feedback").insert(row);
      expect(error, JSON.stringify(row)).not.toBeNull();
    }
  });
});
