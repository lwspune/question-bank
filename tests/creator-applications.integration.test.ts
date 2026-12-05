/**
 * Graduates apply, the owner approves, videos earn the Practice Pass
 * (migration 0319), against the real test database.
 *
 * - One application per account, ever; the database refuses what the form
 *   refuses (followers under 1,000, a bad mobile, no tick).
 * - Approving makes them a creator (seat trigger and all) with a handle from
 *   their channel; a taken handle gets a suffix; a decided one cannot be
 *   approved again.
 * - Videos: one row per link, at most 20 waiting; the owner marks each.
 * - The pass needs 5 videos marked ok, is given once, and ending the creator
 *   revokes it (and nothing else they hold).
 * - Razorpay fees are cached per payment.
 * - /dashboard/creators' loaders read all of it back (the page is behind
 *   sign-in, so this is the only proof of its data before a phone check).
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { testRunId } from "./helpers/runId";
import { endCreator } from "@/lib/creators/service";
import {
  addCreatorVideo,
  approveApplication,
  creatorPassActive,
  grantCreatorPass,
  readApplications,
  readCreatorVideos,
  readMyApplication,
  rejectApplication,
  reviewCreatorVideo,
  submitApplication,
} from "@/lib/creators/applications";
import { feesFor } from "@/lib/creators/statement";
import { loadCreatorDetail, loadCreatorsOverview } from "@/lib/creators/dashboardQuery";
import { countCreatorsWaiting } from "@/lib/creators/applications";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const RUN_ID = testRunId();
const tag = RUN_ID.toLowerCase().replace(/[^a-z0-9]/g, "").slice(-12);

describe.skipIf(!HAS_ENV)("creator applications", () => {
  let admin: SupabaseClient;
  const ids: Record<string, string> = {};
  const app = (channel: string) => ({
    name: "Test Creator",
    mobile: "9876543210",
    platform: "instagram" as const,
    channel,
    followers: 2400,
  });

  const make = async (name: string) => {
    const { data, error } = await admin.auth.admin.createUser({
      email: `capply-${name}-${RUN_ID}@test.local`,
      password: "test-password-12345",
      email_confirm: true,
    });
    if (error || !data.user) throw new Error(`create ${name}: ${error?.message}`);
    ids[name] = data.user.id;
  };

  const appId = async (user: string) => {
    const { data } = await admin.from("creator_applications").select("id").eq("user_id", ids[user]).single();
    return (data as { id: string }).id;
  };

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { persistSession: false },
    });
    for (const n of ["a", "b", "c", "owner"]) await make(n);
  });

  afterAll(async () => {
    await admin.from("creator_payment_fees").delete().like("payment_id", `pay_t${tag}%`);
    for (const id of Object.values(ids)) await admin.auth.admin.deleteUser(id);
  });

  it("takes one application per account and reads it back", async () => {
    expect(await readMyApplication(admin, ids.a)).toBeNull();
    expect(await submitApplication(admin, ids.a, app(`@ca${tag}`))).toBe("sent");
    expect(await submitApplication(admin, ids.a, app(`@other${tag}`))).toBe("already");
    expect(await readMyApplication(admin, ids.a)).toEqual({ status: "pending", rejectReason: null });
    const waiting = await readApplications(admin);
    expect(waiting.find((w) => w.userId === ids.a)).toMatchObject({
      name: "Test Creator",
      mobile: "9876543210",
      followers: 2400,
      status: "pending",
    });
  });

  it("refuses in the database what the form refuses", async () => {
    const base = { user_id: ids.c, name: "X Y", mobile: "9876543210", platform: "youtube", channel: "@x", followers: 1000, declared_graduate: true };
    for (const bad of [{ followers: 999 }, { mobile: "5876543210" }, { declared_graduate: false }]) {
      const { error } = await admin.from("creator_applications").insert({ ...base, ...bad });
      expect(error).not.toBeNull();
    }
  });

  it("approving makes a creator with a handle from the channel; a taken handle gets a suffix", async () => {
    const r = await approveApplication(admin, await appId("a"));
    expect(r).toEqual({ ok: true, handle: `ca${tag}` });
    expect(await readMyApplication(admin, ids.a)).toEqual({ status: "approved", rejectReason: null });
    const { data } = await admin.from("creators").select("handle").eq("user_id", ids.a).single();
    expect((data as { handle: string }).handle).toBe(`ca${tag}`);

    await submitApplication(admin, ids.b, app(`instagram.com/ca${tag}/`));
    const r2 = await approveApplication(admin, await appId("b"));
    expect(r2).toEqual({ ok: true, handle: `ca${tag}.2` });
    expect(await approveApplication(admin, await appId("b"))).toEqual({
      ok: false,
      error: "That application is already decided.",
    });
  });

  it("rejecting keeps the reason and stops a second application", async () => {
    await submitApplication(admin, ids.c, app(`@cc${tag}`));
    expect(await rejectApplication(admin, await appId("c"), "Followers not as stated")).toBe(true);
    expect(await readMyApplication(admin, ids.c)).toEqual({ status: "rejected", rejectReason: "Followers not as stated" });
    expect(await submitApplication(admin, ids.c, app(`@cc${tag}`))).toBe("already");
    expect(await rejectApplication(admin, await appId("c"), null)).toBe(false);
  });

  it("videos: one row per link, the owner marks each", async () => {
    expect(await addCreatorVideo(admin, ids.a, "https://www.instagram.com/reel/A1")).toBe("added");
    expect(await addCreatorVideo(admin, ids.a, "https://www.instagram.com/reel/A1")).toBe("duplicate");
    const vids = await readCreatorVideos(admin, ids.a);
    expect(vids).toHaveLength(1);
    expect(vids[0]).toMatchObject({ url: "https://www.instagram.com/reel/A1", status: "pending" });
    expect(await reviewCreatorVideo(admin, vids[0].id, false, "Private video")).toBe(true);
    expect((await readCreatorVideos(admin, ids.a))[0]).toMatchObject({ status: "invalid", invalidReason: "Private video" });
  });

  it("holds at most 20 videos waiting", async () => {
    for (let i = 0; i < 20; i++) expect(await addCreatorVideo(admin, ids.b, `https://youtu.be/b${i}xx`)).toBe("added");
    expect(await addCreatorVideo(admin, ids.b, "https://youtu.be/b20xx")).toBe("full");
  });

  it("the pass needs 5 videos marked ok, is given once, and ending the creator revokes it", async () => {
    expect(await grantCreatorPass(admin, ids.a, ids.owner)).toEqual({
      ok: false,
      error: "It needs 5 checked videos first.",
    });
    for (let i = 2; i <= 6; i++) await addCreatorVideo(admin, ids.a, `https://www.instagram.com/reel/A${i}`);
    for (const v of await readCreatorVideos(admin, ids.a)) {
      if (v.status === "pending") await reviewCreatorVideo(admin, v.id, true, null);
    }
    expect(await grantCreatorPass(admin, ids.a, ids.owner)).toEqual({ ok: true });
    expect(await grantCreatorPass(admin, ids.a, ids.owner)).toEqual({ ok: true });
    const { data: passes } = await admin
      .from("entitlements")
      .select("scope, source, status, expires_at")
      .eq("user_id", ids.a);
    expect(passes).toEqual([{ scope: "practice", source: "comp", status: "active", expires_at: null }]);
    expect(await creatorPassActive(admin, ids.a)).toBe(true);

    // Something else they hold stays.
    await admin.from("entitlements").insert({ user_id: ids.a, scope: "mocks", source: "comp", status: "active" });
    expect(await endCreator(admin, ids.a)).toBe(true);
    expect(await creatorPassActive(admin, ids.a)).toBe(false);
    const { data: after } = await admin.from("entitlements").select("scope, status").eq("user_id", ids.a).order("scope");
    expect(after).toEqual([
      { scope: "mocks", status: "active" },
      { scope: "practice", status: "revoked" },
    ]);
    expect(await grantCreatorPass(admin, ids.a, ids.owner)).toEqual({ ok: false, error: "They are not an active creator." });
  });

  it("caches Razorpay fees per payment", async () => {
    const asked: string[] = [];
    const fetchFee = async (id: string) => {
      asked.push(id);
      return id.endsWith("bad") ? ({ ok: false, error: "no fee" } as const) : ({ ok: true, feePaise: 1060 } as const);
    };
    const pay = [`pay_t${tag}one`, `pay_t${tag}bad`];
    expect(await feesFor(admin, pay, fetchFee)).toEqual(new Map([[pay[0], 1060]]));
    expect(await feesFor(admin, pay, fetchFee)).toEqual(new Map([[pay[0], 1060]]));
    expect(asked).toEqual([pay[0], pay[1], pay[1]]);
  });

  it("the dashboard loaders read the creators, applications and videos back", async () => {
    const noFee = async () => ({ ok: false, error: "not asked" }) as const;
    const o = await loadCreatorsOverview(admin, new Date(), noFee);
    expect(o.seats.used).toBeGreaterThanOrEqual(2);
    const b = o.creators.find((c) => c.handle === `ca${tag}.2`);
    expect(b).toMatchObject({ platform: "instagram", signupsAll: 0, buyers: 0, videosWaiting: 20, passActive: false });
    expect(o.creators.find((c) => c.handle === `ca${tag}`)?.endedAt).not.toBeNull();
    expect(o.decided.find((a) => a.userId === ids.c)).toMatchObject({ status: "rejected", profile: "No profile yet" });
    expect(await countCreatorsWaiting(admin)).toBeGreaterThanOrEqual(20);

    const d = await loadCreatorDetail(admin, `ca${tag}.2`, new Date(), noFee);
    expect(d?.application).toMatchObject({ mobile: "9876543210", followers: 2400 });
    expect(d).toMatchObject({ joinedAll: 0, studiedThisWeek: 0, passActive: false, payouts: [] });
    expect(d?.days).toHaveLength(30);
    expect(d?.videos).toHaveLength(20);
    expect(await loadCreatorDetail(admin, `none${tag}`, new Date(), noFee)).toBeNull();
  });
});
