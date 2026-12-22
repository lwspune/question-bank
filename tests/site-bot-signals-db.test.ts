/**
 * site_bot_signals (migration 0365): the bot traffic readout behind /dashboard/bots.
 *
 * A visitor-day "looks automated" when that browser, on that IST day, sent ONE row,
 * a page view, with no referrer (source 'direct' or none), not signed in, from outside
 * India. India's one-view visitor-days are counted apart and never called bots: in the
 * week to 2026-12-21 they were 3.9% of India's visitors against 90% of the US's.
 * Staff and local-dev rows are left out the same way as the visitor readouts
 * (private.site_events_counted). Skipped when env is missing.
 *
 * Rows use a random day in the 1990s, so the readout sees only this run's rows.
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
const vid = (n: number) => `b${RUN_ID}${String(n).padStart(5, "0")}`; // 16 chars

const DAY = (() => {
  const d = new Date(Date.UTC(1990, 0, 1) + Math.floor(Math.random() * 3000) * 86_400_000);
  return d.toISOString().slice(0, 10);
})();
const NEXT_DAY = new Date(Date.parse(DAY) + 86_400_000).toISOString().slice(0, 10);

const JEE = "/questions/jee-mains/maths/relations-and-functions";

type Row = Record<string, unknown>;
function row(n: number, extra: Row = {}): Row {
  return {
    visitor_id: vid(n),
    event: "page_view",
    path: "/browse",
    device: "desktop",
    site: "www",
    day: DAY,
    created_at: `${DAY}T10:00:00Z`,
    ...extra,
  };
}

type Signals = {
  daily: { day: string; visitors: number; automated: number; india_one_view: number; direct: number; direct_automated: number }[];
  countries: { country: string; visitors: number; one_view: number; one_view_desktop: number }[];
  pages: { path: string; visitors: number }[];
  hours: { hour: number; automated: number; india: number }[];
  devices: { device: string; automated: number; visitors: number }[];
};

describe.skipIf(!HAS_ENV)("site_bot_signals", () => {
  let admin: SupabaseClient;
  let anon: SupabaseClient;
  let staffId: string;
  let studentId: string;

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    anon = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    const staff = await admin.auth.admin.createUser({ email: `bot-signals-staff-${RAW_RUN_ID}@test.local`, password: "bot-signals-pw-1234", email_confirm: true });
    staffId = staff.data.user!.id;
    const pa = await admin.from("platform_admins").insert({ user_id: staffId });
    if (pa.error) throw new Error(`platform_admins insert: ${pa.error.message}`);
    const student = await admin.auth.admin.createUser({ email: `bot-signals-student-${RAW_RUN_ID}@test.local`, password: "bot-signals-pw-1234", email_confirm: true });
    studentId = student.data.user!.id;

    const rows: Row[] = [
      // 1: the bot's shape. US desktop, one direct view, 03:30 UTC = 09:00 IST.
      row(1, { country: "US", path: JEE, source: "direct", medium: "direct", created_at: `${DAY}T03:30:00Z` }),
      // 2: same, no source recorded at all (no referrer either way).
      row(2, { country: "VN" }),
      // 3: India, one direct view on a phone: a one-view visitor-day, but India: never "automated".
      row(3, { country: "IN", device: "phone", source: "direct", medium: "direct", created_at: `${DAY}T14:00:00Z` }),
      // 4: US, two views: a person reading on.
      row(4, { country: "US", source: "direct", medium: "direct" }),
      row(4, { country: "US", path: "/notes/nda" }),
      // 5: US, one view from ChatGPT: has a referrer.
      row(5, { country: "US", source: "chatgpt.com", medium: "referral", referrer_host: "chatgpt.com" }),
      // 6: US, one view, signed in as a student.
      row(6, { country: "US", source: "direct", medium: "direct", user_id: studentId }),
      // 7: US, one funnel event and no page view.
      row(7, { country: "US", event: "reveal_wall_hit", props: { surface: "bank" } }),
      // 8: a staff browser: signed in on NEXT_DAY, one signed-out direct view on DAY. Staff, never counted.
      row(8, { country: "US", source: "direct", medium: "direct" }),
      row(8, { country: "US", day: NEXT_DAY, created_at: `${NEXT_DAY}T10:00:00Z`, user_id: staffId }),
      // 9: the bot's shape again, on NEXT_DAY.
      row(9, { country: "US", path: JEE, source: "direct", medium: "direct", day: NEXT_DAY, created_at: `${NEXT_DAY}T10:00:00Z` }),
      // 10: no country known, one direct view: counted outside India.
      row(10, { country: null, source: "direct", medium: "direct" }),
      // 11: a local dev server's view: not the site.
      row(11, { country: "US", site: "other", source: "direct", medium: "direct" }),
    ];
    const { error } = await admin.from("site_events").insert(rows);
    if (error) throw new Error(`site_events insert: ${error.message}`);
  });

  afterAll(async () => {
    await admin.from("site_events").delete().like("visitor_id", `b${RUN_ID}%`);
    if (staffId) {
      await admin.from("platform_admins").delete().eq("user_id", staffId);
      await admin.auth.admin.deleteUser(staffId);
    }
    if (studentId) await admin.auth.admin.deleteUser(studentId);
  });

  const read = async (breakdownFrom = DAY) => {
    const { data, error } = await admin.rpc("site_bot_signals", { p_from: DAY, p_to: NEXT_DAY, p_breakdown_from: breakdownFrom });
    expect(error).toBeNull();
    return data as Signals;
  };

  it("the public cannot call it", async () => {
    const { error } = await anon.rpc("site_bot_signals", { p_from: DAY, p_to: NEXT_DAY, p_breakdown_from: DAY });
    expect(error).not.toBeNull();
  });

  it("refuses a backwards range, a breakdown outside it, and more than 62 days", async () => {
    const far = new Date(Date.parse(DAY) + 90 * 86_400_000).toISOString().slice(0, 10);
    for (const args of [
      { p_from: NEXT_DAY, p_to: DAY, p_breakdown_from: DAY },
      { p_from: DAY, p_to: NEXT_DAY, p_breakdown_from: far },
      { p_from: DAY, p_to: far, p_breakdown_from: DAY },
    ]) {
      const { error } = await admin.rpc("site_bot_signals", args);
      expect(error).not.toBeNull();
    }
  });

  it("per day: visitors, those that look automated, India's one-view ones apart, and direct arrivals", async () => {
    const s = await read();
    const d = s.daily.find((x) => x.day === DAY)!;
    const n = s.daily.find((x) => x.day === NEXT_DAY)!;
    expect(d.visitors).toBe(8); // 1-7 and 10; never 8 (staff) or 11 (local)
    expect(d.automated).toBe(3); // 1, 2, 10
    expect(d.india_one_view).toBe(1); // 3
    expect(d.direct).toBe(5); // 1, 3, 4, 6, 10 arrived 'direct'
    expect(d.direct_automated).toBe(2); // 1, 10
    expect(n).toMatchObject({ visitors: 1, automated: 1 }); // 9; 8 is staff
    expect(s.daily.map((x) => x.day)).toEqual([DAY, NEXT_DAY]);
  });

  it("by country: visitor-days, one-view ones and those on desktop", async () => {
    const s = await read();
    const by = Object.fromEntries(s.countries.map((c) => [c.country, c]));
    expect(by.US).toMatchObject({ visitors: 6, one_view: 2, one_view_desktop: 2 }); // 1,4,5,6,7,9; one-view 1, 9
    expect(by.IN).toMatchObject({ visitors: 1, one_view: 1, one_view_desktop: 0 });
    expect(by.VN).toMatchObject({ visitors: 1, one_view: 1 });
    expect(by["??"]).toMatchObject({ visitors: 1, one_view: 1 });
  });

  it("pages, IST hours and devices of the automated visitor-days, from the breakdown day on", async () => {
    const s = await read();
    expect(s.pages).toEqual([
      { path: JEE, visitors: 2 },
      { path: "/browse", visitors: 2 },
    ].sort((a, b) => b.visitors - a.visitors || a.path.localeCompare(b.path)));
    expect(s.hours.find((h) => h.hour === 9)?.automated).toBe(1); // 1, at 09:00 IST
    expect(s.hours.find((h) => h.hour === 19)?.india).toBe(1); // 3, at 19:30 IST
    expect(s.devices.find((d) => d.device === "desktop")).toMatchObject({ automated: 4 });

    const late = await read(NEXT_DAY);
    expect(late.pages).toEqual([{ path: JEE, visitors: 1 }]);
    expect(late.countries.map((c) => c.country)).toEqual(["US"]);
    expect(late.daily).toHaveLength(2); // the daily rows always cover the whole range
  });
});
