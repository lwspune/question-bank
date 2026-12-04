/**
 * site_events (migration 0317): the visitor counter's table and its two read
 * functions. Only the service role writes or reads it; the CHECKs repeat the
 * pure core's size rules; one visitor is capped at 500 rows a day (the 501st is
 * dropped without an error, so a flood never turns into a stream of 500s); the
 * readouts leave staff out, including a staff member's signed-out visits from
 * the same browser. Skipped when env is missing.
 *
 * Rows use a random day in the 1990s, so the readouts see only this run's rows.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { testRunId } from "./helpers/runId";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const RAW_RUN_ID = testRunId();
const RUN_ID = RAW_RUN_ID.replace(/[^A-Za-z0-9]/g, "").slice(0, 10).padEnd(10, "x");
const vid = (n: number) => `t${RUN_ID}${String(n).padStart(5, "0")}`; // 16 chars

const DAY = (() => {
  const d = new Date(Date.UTC(1990, 0, 1) + Math.floor(Math.random() * 3000) * 86_400_000);
  return d.toISOString().slice(0, 10);
})();
const NEXT_DAY = new Date(Date.parse(DAY) + 86_400_000).toISOString().slice(0, 10);

const STAFF_EMAIL = `site-events-staff-${RAW_RUN_ID}@test.local`;

function row(n: number, extra: Record<string, unknown> = {}) {
  return { visitor_id: vid(n), event: "page_view", path: "/browse", device: "phone", site: "www", day: DAY, ...extra };
}

describe.skipIf(!HAS_ENV)("site_events", () => {
  let admin: SupabaseClient;
  let anon: SupabaseClient;
  let staffId: string;

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    anon = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    const { data } = await admin.auth.admin.createUser({ email: STAFF_EMAIL, password: "site-events-pw-1234", email_confirm: true });
    staffId = data.user!.id;
    const { error } = await admin.from("platform_admins").insert({ user_id: staffId });
    if (error) throw new Error(`platform_admins insert: ${error.message}`);
  });

  afterAll(async () => {
    await admin.from("site_events").delete().like("visitor_id", `t${RUN_ID}%`);
    if (staffId) {
      await admin.from("platform_admins").delete().eq("user_id", staffId);
      await admin.auth.admin.deleteUser(staffId);
    }
  });

  it("the public cannot write or read it", async () => {
    const ins = await anon.from("site_events").insert(row(1));
    expect(ins.error).not.toBeNull();
    const sel = await anon.from("site_events").select("id").limit(1);
    expect(sel.data ?? []).toHaveLength(0);
  });

  it("the public cannot call the readouts", async () => {
    const daily = await anon.rpc("site_visitors_daily", { p_from: DAY, p_to: DAY });
    expect(daily.error).not.toBeNull();
    const top = await anon.rpc("site_visitors_top", { p_from: DAY, p_to: DAY, p_dim: "path", p_limit: 5 });
    expect(top.error).not.toBeNull();
  });

  it("the database refuses rows the endpoint would never send", async () => {
    const bad: Record<string, unknown>[] = [
      { visitor_id: "short" },
      { visitor_id: "has a space in it!!" },
      { path: "browse" },
      { path: "/" + "a".repeat(250) },
      { event: "DROP TABLE" },
      { props: [1, 2] },
      { country: "india" },
      { device: "watch" },
      { site: "evil" },
      { source: "x".repeat(65) },
      { referrer_host: "x".repeat(101) },
    ];
    for (const b of bad) {
      const { error } = await admin.from("site_events").insert(row(2, b));
      expect(error, JSON.stringify(b)).not.toBeNull();
    }
  });

  it("caps one visitor at 500 rows a day and drops the rest without an error", async () => {
    const many = Array.from({ length: 500 }, () => row(3));
    const first = await admin.from("site_events").insert(many);
    expect(first.error).toBeNull();
    const over = await admin.from("site_events").insert(row(3));
    expect(over.error).toBeNull();
    const { count } = await admin
      .from("site_events")
      .select("id", { count: "exact", head: true })
      .eq("visitor_id", vid(3))
      .eq("day", DAY);
    expect(count).toBe(500);
    // The next day starts a new allowance.
    const tomorrow = await admin.from("site_events").insert(row(3, { day: NEXT_DAY }));
    expect(tomorrow.error).toBeNull();
    await admin.from("site_events").delete().eq("visitor_id", vid(3));
  });

  it("counts visitors, India visitors and page views per day, leaving staff out", async () => {
    const rows = [
      row(10, { country: "IN", source: "chatgpt.com", medium: "referral" }),
      row(10, { country: "IN", path: "/notes/nda" }),
      row(11, { country: "US", device: "desktop" }),
      row(12, { country: "IN", event: "reveal_wall_hit", props: { surface: "bank" } }),
      // A staff member signed in on one browser…
      row(13, { country: "IN", user_id: staffId }),
      // …and the same browser signed out later: still staff.
      row(13, { country: "IN", path: "/notes/nda" }),
      // A local dev server's page view is not the site.
      row(14, { country: "IN", site: "other" }),
    ];
    const { error } = await admin.from("site_events").insert(rows);
    expect(error).toBeNull();

    const { data, error: rpcErr } = await admin.rpc("site_visitors_daily", { p_from: DAY, p_to: DAY });
    expect(rpcErr).toBeNull();
    expect(data).toHaveLength(1);
    const d = data![0];
    expect(d.day).toBe(DAY);
    expect(Number(d.visitors)).toBe(3); // 10, 11, 12; never 13 (staff) or 14 (local)
    expect(Number(d.india_visitors)).toBe(2); // 10, 12
    expect(Number(d.page_views)).toBe(3); // 10 x2, 11; the funnel event is not a view
  });

  it("ranks pages and sources by visitors", async () => {
    const pages = await admin.rpc("site_visitors_top", { p_from: DAY, p_to: DAY, p_dim: "path", p_limit: 5 });
    expect(pages.error).toBeNull();
    const byKey = Object.fromEntries((pages.data ?? []).map((r: { key: string; visitors: number; views: number }) => [r.key, r]));
    expect(Number(byKey["/browse"].visitors)).toBe(2); // 10, 11
    expect(Number(byKey["/notes/nda"].visitors)).toBe(1); // 10; staff 13 left out

    const sources = await admin.rpc("site_visitors_top", { p_from: DAY, p_to: DAY, p_dim: "source", p_limit: 5 });
    expect(sources.error).toBeNull();
    expect(sources.data).toEqual([{ key: "chatgpt.com", visitors: 1, views: 1 }]);

    const events = await admin.rpc("site_visitors_top", { p_from: DAY, p_to: DAY, p_dim: "event", p_limit: 5 });
    expect(events.data).toEqual([{ key: "reveal_wall_hit", visitors: 1, views: 1 }]);
  });

  it("refuses an unknown dimension", async () => {
    const { error } = await admin.rpc("site_visitors_top", { p_from: DAY, p_to: DAY, p_dim: "email", p_limit: 5 });
    expect(error).not.toBeNull();
  });
});
