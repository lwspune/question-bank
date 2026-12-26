/**
 * Integration test for public.feature_previews (migration 0382): one row per
 * account per feature, so "once ever" is a property of the TABLE.
 *  - a second claim of the same feature inserts nothing (the primary key),
 *  - a student reads only their own rows and cannot write any (the claim
 *    route writes with the service role),
 *  - anon reads and writes nothing,
 *  - the CHECK refuses an id the catalog could never hold,
 *  - deleting the account deletes its rows,
 *  - (0383) `shown` says which half met it: true by default, false for the
 *    half that gets no popup, so a first meeting is recorded for both halves,
 *  - (0383) chat_settings.feature_previews, the five later previews' switch, starts off.
 *
 * Skipped when env is missing.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { mustSignIn } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const PASSWORD = "feature-preview-test-1234";
const RUN_ID = testRunId();
const ALICE_EMAIL = `fp-alice-${RUN_ID}@test.local`;
const BOB_EMAIL = `fp-bob-${RUN_ID}@test.local`;

describe.skipIf(!HAS_ENV)("feature_previews table", () => {
  let admin: SupabaseClient;
  let anonClient: SupabaseClient;
  let aliceClient: SupabaseClient;
  let bobClient: SupabaseClient;
  let aliceId: string;
  let bobId: string;

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    const [{ data: alice }, { data: bob }] = await Promise.all([
      admin.auth.admin.createUser({ email: ALICE_EMAIL, password: PASSWORD, email_confirm: true }),
      admin.auth.admin.createUser({ email: BOB_EMAIL, password: PASSWORD, email_confirm: true }),
    ]);
    aliceId = alice.user!.id;
    bobId = bob.user!.id;
    anonClient = createClient(url, anon, { auth: { persistSession: false } });
    aliceClient = createClient(url, anon, { auth: { persistSession: false } });
    bobClient = createClient(url, anon, { auth: { persistSession: false } });
    await mustSignIn(ALICE_EMAIL, aliceClient, { email: ALICE_EMAIL, password: PASSWORD });
    await mustSignIn(BOB_EMAIL, bobClient, { email: BOB_EMAIL, password: PASSWORD });
  });

  afterAll(async () => {
    if (aliceId) await admin.auth.admin.deleteUser(aliceId);
    if (bobId) await admin.auth.admin.deleteUser(bobId);
  });

  const claim = (userId: string, feature: string) =>
    admin
      .from("feature_previews")
      .upsert({ user_id: userId, feature }, { onConflict: "user_id,feature", ignoreDuplicates: true })
      .select("feature");

  it("records the first claim and ignores the second, so a preview shows once ever", async () => {
    const first = await claim(aliceId, "ask_box");
    expect(first.error).toBeNull();
    expect(first.data).toHaveLength(1);
    const second = await claim(aliceId, "ask_box");
    expect(second.error).toBeNull();
    expect(second.data).toHaveLength(0);
  });

  it("lets the student read their own rows and nobody else's", async () => {
    const own = await aliceClient.from("feature_previews").select("feature").eq("user_id", aliceId);
    expect(own.data?.map((r) => r.feature)).toEqual(["ask_box"]);
    const other = await bobClient.from("feature_previews").select("feature").eq("user_id", aliceId);
    expect(other.data ?? []).toHaveLength(0);
    const anonRead = await anonClient.from("feature_previews").select("feature");
    expect(anonRead.data ?? []).toHaveLength(0);
  });

  it("lets no student or visitor write a row (the route writes with the service role)", async () => {
    expect((await bobClient.from("feature_previews").insert({ user_id: bobId, feature: "ask_box" })).error).not.toBeNull();
    expect((await anonClient.from("feature_previews").insert({ user_id: bobId, feature: "ask_box" })).error).not.toBeNull();
    const del = await aliceClient.from("feature_previews").delete().eq("user_id", aliceId).select("feature");
    expect(del.data ?? []).toHaveLength(0);
  });

  it("refuses a feature id the catalog could never hold", async () => {
    expect((await claim(bobId, "Ask Box")).error).not.toBeNull();
    expect((await claim(bobId, "x")).error).not.toBeNull();
  });

  it("deletes an account's rows with the account", async () => {
    const tmpEmail = `fp-tmp-${RUN_ID}@test.local`;
    const { data } = await admin.auth.admin.createUser({ email: tmpEmail, password: PASSWORD, email_confirm: true });
    const tmpId = data.user!.id;
    await claim(tmpId, "ask_box");
    await admin.auth.admin.deleteUser(tmpId);
    const left = await admin.from("feature_previews").select("feature").eq("user_id", tmpId);
    expect(left.data ?? []).toHaveLength(0);
  });
  it("records which half met the feature: shown by default, not shown for the no-popup half (0383)", async () => {
    const popup = await admin
      .from("feature_previews")
      .upsert({ user_id: bobId, feature: "hint" }, { onConflict: "user_id,feature", ignoreDuplicates: true })
      .select("feature, shown");
    expect(popup.error).toBeNull();
    expect(popup.data).toEqual([{ feature: "hint", shown: true }]);
    const none = await admin
      .from("feature_previews")
      .upsert({ user_id: bobId, feature: "learn", shown: false }, { onConflict: "user_id,feature", ignoreDuplicates: true })
      .select("feature, shown");
    expect(none.error).toBeNull();
    expect(none.data).toEqual([{ feature: "learn", shown: false }]);
  });

  it("keeps the five later previews switched off until the owner turns them on (0383)", async () => {
    const { data, error } = await admin.from("chat_settings").select("feature_previews").limit(1).single();
    expect(error).toBeNull();
    expect(data?.feature_previews).toBe(false);
  });
});
