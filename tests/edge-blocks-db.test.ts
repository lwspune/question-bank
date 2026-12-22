/**
 * edge_blocks (migration 0366): blocking a bot's network (ASN) or TLS fingerprint (JA4)
 * at CloudFront from /dashboard/bots.
 *
 * The rules live in the database so no caller can skip them (owner, 2026-12-22):
 * a network on the never-block list, anything a signed-in visit used in the last
 * 7 days, and anything not seen in the last 7 days are refused; every block ends
 * after 30 days. The edge store is kept in step through edge_blocks_pending and
 * edge_blocks_ack. Skipped when env is missing.
 *
 * Fingerprints are random per run (ASNs in the private-use range 4200000000+,
 * JA4 hashes random hex), so other runs' rows never match.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { randomBytes, randomInt } from "node:crypto";
import { testRunId } from "./helpers/runId";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const RAW_RUN_ID = testRunId();
const RUN_ID = RAW_RUN_ID.replace(/[^A-Za-z0-9]/g, "").slice(0, 10).padEnd(10, "x");
const vid = (n: number) => `e${RUN_ID}${String(n).padStart(5, "0")}`;

const asn = () => String(4_200_000_000 + randomInt(0, 90_000_000));
const ja4 = () => `t13d1516h2_${randomBytes(6).toString("hex")}_${randomBytes(6).toString("hex")}`;

const OLD_DAY = (() => {
  const d = new Date(Date.UTC(1990, 0, 1) + Math.floor(Math.random() * 3000) * 86_400_000);
  return d.toISOString().slice(0, 10);
})();

type Row = Record<string, unknown>;
const TODAY = new Date(Date.now() + 5.5 * 3_600_000).toISOString().slice(0, 10); // IST
const row = (n: number, extra: Row = {}): Row => ({
  visitor_id: vid(n),
  day: TODAY,
  created_at: new Date().toISOString(),
  source: null,
  referrer_host: null,
  country: null,
  asn: null,
  ja4: null,
  user_id: null,
  event: "page_view",
  path: "/browse",
  device: "desktop",
  site: "www",
  ...extra,
});

type Fp = { value: string; automated: number; other: number; india: number; signed_in: number; countries: string[]; protected: boolean; blocked: boolean };

describe.skipIf(!HAS_ENV)("edge_blocks", () => {
  let admin: SupabaseClient;
  let anon: SupabaseClient;
  let studentId: string;
  const ids: number[] = [];

  // Today's fingerprints (the guard looks at the last 7 days).
  const botAsn = asn();
  const studentAsn = asn();
  const unseenAsn = asn();
  const botJa4 = ja4();
  // 1990s fingerprints for the readout.
  const oldBotAsn = asn();
  const oldMixedAsn = asn();
  const oldJa4 = ja4();

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    anon = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    const student = await admin.auth.admin.createUser({ email: `edge-blocks-student-${RAW_RUN_ID}@test.local`, password: "edge-blocks-pw-1234", email_confirm: true });
    studentId = student.data.user!.id;

    const at = `${OLD_DAY}T10:00:00Z`;
    const rows: Row[] = [
      row(1, { country: "US", asn: botAsn, ja4: botJa4 }),
      row(2, { country: "US", asn: studentAsn, user_id: studentId }),
      // The readout, on an old day: two automated US visitor-days on one network ...
      row(10, { day: OLD_DAY, created_at: at, country: "US", asn: oldBotAsn, ja4: oldJa4 }),
      row(11, { day: OLD_DAY, created_at: at, country: "VN", asn: oldBotAsn, ja4: oldJa4 }),
      // ... and a network with one automated, one Indian reader and one signed-in reader.
      row(12, { day: OLD_DAY, created_at: at, country: "US", asn: oldMixedAsn }),
      row(13, { day: OLD_DAY, created_at: at, country: "IN", asn: oldMixedAsn }),
      row(14, { day: OLD_DAY, created_at: at, country: "IN", asn: oldMixedAsn, user_id: studentId }),
      row(14, { day: OLD_DAY, created_at: at, country: "IN", asn: oldMixedAsn, user_id: studentId, path: "/mock" }),
      // A protected network (Google) with an automated-looking visit.
      row(15, { day: OLD_DAY, created_at: at, country: "US", asn: "15169" }),
    ];
    const ins = await admin.from("site_events").insert(rows);
    if (ins.error) throw new Error(`site_events insert: ${ins.error.message}`);
  });

  afterAll(async () => {
    if (!admin) return;
    await admin.from("site_events").delete().like("visitor_id", `e${RUN_ID}%`);
    if (ids.length) await admin.from("edge_blocks").delete().in("id", ids);
    if (studentId) await admin.auth.admin.deleteUser(studentId);
  });

  const block = (kind: "asn" | "ja4", value: string, reason = "US one-view bot") =>
    admin.from("edge_blocks").insert({ kind, value, reason }).select("*").single();

  it("site_events refuses a malformed network or fingerprint", async () => {
    const a = await admin.from("site_events").insert(row(90, { asn: "AS123" }));
    expect(a.error?.message).toMatch(/check/i);
    const j = await admin.from("site_events").insert(row(91, { ja4: "not-a-fingerprint" }));
    expect(j.error?.message).toMatch(/check/i);
  });

  it("refuses a network on the never-block list", async () => {
    for (const v of ["15169", "8075", "16509", "55836", "24560"]) {
      const r = await block("asn", v);
      expect(r.error?.message, v).toMatch(/never-block list/);
    }
  });

  it("refuses anything a signed-in visit used in the last 7 days", async () => {
    const r = await block("asn", studentAsn);
    expect(r.error?.message).toMatch(/1 signed-in visit/);
  });

  it("refuses anything not seen in the last 7 days", async () => {
    const r = await block("asn", unseenAsn);
    expect(r.error?.message).toMatch(/no visit in the last 7 days/);
  });

  it("opens a block for 30 days, one open block per fingerprint", async () => {
    const r = await block("asn", botAsn, "  US one-view bot  ");
    expect(r.error).toBeNull();
    ids.push(r.data.id);
    expect(r.data.reason).toBe("US one-view bot");
    const days = (Date.parse(r.data.expires_at) - Date.parse(r.data.created_at)) / 86_400_000;
    expect(days).toBeCloseTo(30, 3);
    expect(r.data.edge_put_at).toBeNull();
    const again = await block("asn", botAsn);
    expect(again.error?.message).toMatch(/duplicate|unique/i);
  });

  it("lists the open block as a put, then nothing once acknowledged", async () => {
    const id = ids[0];
    const p = await admin.rpc("edge_blocks_pending");
    expect(p.error).toBeNull();
    const put = p.data.puts.find((x: { id: number }) => x.id === id);
    expect(put.key).toBe(`a:${botAsn}`);
    expect(put.expires).toBeGreaterThan(Date.now() / 1000 + 29 * 86_400);

    const ack = await admin.rpc("edge_blocks_ack", { p_put_ids: [id], p_delete_ids: [] });
    expect(ack.error).toBeNull();
    const p2 = await admin.rpc("edge_blocks_pending");
    expect(p2.data.puts.some((x: { id: number }) => x.id === id)).toBe(false);
    expect(p2.data.deletes.some((x: { key: string }) => x.key === `a:${botAsn}`)).toBe(false);
  });

  it("lists an unblocked block as a delete until acknowledged", async () => {
    const id = ids[0];
    await admin.from("edge_blocks").update({ removed_at: new Date().toISOString() }).eq("id", id);
    const p = await admin.rpc("edge_blocks_pending");
    const del = p.data.deletes.find((x: { key: string }) => x.key === `a:${botAsn}`);
    expect(del.ids).toEqual([id]);
    await admin.rpc("edge_blocks_ack", { p_put_ids: [], p_delete_ids: [id] });
    const p2 = await admin.rpc("edge_blocks_pending");
    expect(p2.data.deletes.some((x: { key: string }) => x.key === `a:${botAsn}`)).toBe(false);
  });

  it("closes an expired block when the same fingerprint is blocked again, and the new put settles the old key", async () => {
    const first = await block("ja4", botJa4);
    expect(first.error).toBeNull();
    ids.push(first.data.id);
    await admin.rpc("edge_blocks_ack", { p_put_ids: [first.data.id], p_delete_ids: [] });
    // Age it past its expiry.
    const old = new Date(Date.now() - 40 * 86_400_000).toISOString();
    const past = new Date(Date.now() - 10 * 86_400_000).toISOString();
    await admin.from("edge_blocks").update({ created_at: old, expires_at: past }).eq("id", first.data.id);

    const second = await block("ja4", botJa4);
    expect(second.error).toBeNull();
    ids.push(second.data.id);
    const closed = await admin.from("edge_blocks").select("removed_at, expires_at").eq("id", first.data.id).single();
    expect(Date.parse(closed.data!.removed_at)).toBe(Date.parse(closed.data!.expires_at));

    // The key has an open block again: a put, never a delete.
    const p = await admin.rpc("edge_blocks_pending");
    expect(p.data.deletes.some((x: { key: string }) => x.key === `j:${botJa4}`)).toBe(false);
    expect(p.data.puts.some((x: { id: number }) => x.id === second.data.id)).toBe(true);
    await admin.rpc("edge_blocks_ack", { p_put_ids: [second.data.id], p_delete_ids: [] });
    const settled = await admin.from("edge_blocks").select("edge_removed_at").eq("id", first.data.id).single();
    expect(settled.data!.edge_removed_at).not.toBeNull();
  });

  it("reads the networks and fingerprints automated visitor-days share", async () => {
    const r = await admin.rpc("site_bot_fingerprints", { p_from: OLD_DAY, p_to: OLD_DAY });
    expect(r.error).toBeNull();
    const asns = r.data.asn as Fp[];
    const bot = asns.find((x) => x.value === oldBotAsn)!;
    expect(bot).toMatchObject({ automated: 2, other: 0, india: 0, signed_in: 0, protected: false, blocked: false });
    expect(bot.countries.sort()).toEqual(["US", "VN"]);
    const mixed = asns.find((x) => x.value === oldMixedAsn)!;
    expect(mixed).toMatchObject({ automated: 1, other: 2, india: 2, signed_in: 1 });
    expect(asns.find((x) => x.value === "15169")!.protected).toBe(true);
    const fp = (r.data.ja4 as Fp[]).find((x) => x.value === oldJa4)!;
    expect(fp.automated).toBe(2);
  });

  it("is closed to anon and signed-in callers", async () => {
    const f = await anon.rpc("site_bot_fingerprints", { p_from: OLD_DAY, p_to: OLD_DAY });
    expect(f.error).not.toBeNull();
    const p = await anon.rpc("edge_blocks_pending");
    expect(p.error).not.toBeNull();
    const a = await anon.rpc("edge_blocks_ack", { p_put_ids: [], p_delete_ids: [] });
    expect(a.error).not.toBeNull();
    const t = await anon.from("edge_blocks").select("id").limit(1);
    expect(t.data ?? []).toEqual([]);
  });

  it("refuses a range over 62 days", async () => {
    const r = await admin.rpc("site_bot_fingerprints", { p_from: "1990-01-01", p_to: "1990-06-01" });
    expect(r.error?.message).toMatch(/at most 62 days/);
  });
});
