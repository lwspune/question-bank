/**
 * The partner portal's server side (data.pyqvault.com, Phase 4; migrations
 * 0344 + 0346): who a signed-in visitor is to the portal, making and
 * cancelling keys (shown once, stored as a hash, at most 5 working per
 * company, only one's own company), today's use, the changes list, the file
 * download, and partner logins left out of the student emails.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createHash, randomBytes } from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { mustSignIn, SIGN_IN_TEST_TIMEOUT_MS } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";
import { getExamByName } from "@/lib/exam/examContext";
import { readStudents } from "@/lib/email/service";
import {
  cancelPartnerKey,
  createPartnerKey,
  listKeys,
  loadOverview,
  loadPortalAccount,
  loadRecentChanges,
  portalDownloadLink,
  readPartnerMemberIds,
} from "@/lib/dataApi/portalService";
import { SNAPSHOT_BUCKET } from "@/lib/dataApi/snapshot";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const RUN_ID = testRunId();
const PASSWORD = `data-portal-${RUN_ID}-pw`;
const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");

describe.skipIf(!HAS_ENV)("the partner portal (Phase 4)", { timeout: SIGN_IN_TEST_TIMEOUT_MS }, () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  let admin: SupabaseClient;
  let member: SupabaseClient;
  let stranger: SupabaseClient;
  let memberId = "";
  let strangerId = "";
  let partnerId = "";
  let otherPartnerId = "";
  let examId = "";
  let examSlug = "";
  let ungrantedSlug = "";
  const users: string[] = [];
  const partners: string[] = [];
  const storedFiles: string[] = [];

  async function user(tag: string): Promise<{ id: string; client: SupabaseClient }> {
    // Not @test.local: the shared test project's teardown sweeps those mid-run.
    const email = `data-portal-${tag}-${RUN_ID}@test.invalid`;
    const { data, error } = await admin.auth.admin.createUser({ email, password: PASSWORD, email_confirm: true });
    if (error) throw new Error(`user fixture: ${error.message}`);
    users.push(data.user!.id);
    const client = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    await mustSignIn(email, client, { email, password: PASSWORD });
    return { id: data.user!.id, client };
  }

  async function partner(name: string): Promise<string> {
    const { data, error } = await admin
      .from("data_partners")
      .insert({ name: `${name} ${RUN_ID}`, contact_email: `portal-${RUN_ID}@test.invalid` })
      .select("id")
      .single();
    if (error) throw new Error(`partner: ${error.message}`);
    partners.push(data!.id);
    return data!.id as string;
  }

  beforeAll(async () => {
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    // The test project holds two real exams. The second is licensed here (the
    // snapshot tests build only the first); the first stays unlicensed.
    const { data: exams } = await admin.from("exams").select("id, name").order("name");
    const known = (exams ?? []).filter((e) => getExamByName(e.name as string));
    examId = known[1].id as string;
    examSlug = getExamByName(known[1].name as string)!.slug;
    ungrantedSlug = getExamByName(known[0].name as string)!.slug;

    partnerId = await partner("Portal Co");
    otherPartnerId = await partner("Other Co");
    const m = await user("member");
    member = m.client;
    memberId = m.id;
    const s = await user("stranger");
    stranger = s.client;
    strangerId = s.id;
    const { error: mErr } = await admin.from("data_partner_members").insert({ partner_id: partnerId, user_id: memberId, role: "owner" });
    if (mErr) throw new Error(`member: ${mErr.message}`);

    // A file first, then the grant, so tonight's build never sees this exam as due.
    const builtAt = new Date();
    const stamp = builtAt.toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
    const path = `${examId}/${stamp}.jsonl.gz`;
    const { error: upErr } = await admin.storage
      .from(SNAPSHOT_BUCKET)
      .upload(path, new Blob([new Uint8Array([0x1f, 0x8b])], { type: "application/gzip" }), { upsert: true, contentType: "application/gzip" });
    if (upErr) throw new Error(`upload: ${upErr.message}`);
    storedFiles.push(path);
    const { error: sErr } = await admin.from("data_snapshots").insert({
      exam_id: examId,
      built_at: builtAt.toISOString(),
      path,
      question_count: 7,
      bytes: 2,
      sha256: sha256("x"),
      cursor_xid: "0",
      cursor_id: 0,
    });
    if (sErr) throw new Error(`snapshot row: ${sErr.message}`);
    const { error: gErr } = await admin
      .from("data_partner_grants")
      .insert({ partner_id: partnerId, exam_id: examId, starts_on: "2026-01-01", ends_on: "2099-12-31" });
    if (gErr) throw new Error(`grant: ${gErr.message}`);
  });

  afterAll(async () => {
    if (!admin) return;
    await admin.from("data_snapshots").delete().in("path", storedFiles);
    if (storedFiles.length) await admin.storage.from(SNAPSHOT_BUCKET).remove(storedFiles);
    if (partners.length) await admin.from("data_partners").delete().in("id", partners);
    for (const id of users) await admin.auth.admin.deleteUser(id);
  });

  it("tells a partner login, a login with no access and a signed-out visitor apart", async () => {
    const a = await loadPortalAccount(member);
    expect(a.kind).toBe("member");
    if (a.kind === "member") {
      expect(a.partner.id).toBe(partnerId);
      expect(a.userId).toBe(memberId);
    }
    expect((await loadPortalAccount(stranger)).kind).toBe("no-access");
    const anon = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    expect((await loadPortalAccount(anon)).kind).toBe("signed-out");
  });

  it("makes a key shown once and stores only its hash", async () => {
    const made = await createPartnerKey(admin, { partnerId, userId: memberId, name: "  Production server " });
    expect(made.ok).toBe(true);
    if (!made.ok) return;
    expect(made.raw).toMatch(/^pqv_live_[0-9a-f]{40}$/);
    const { data } = await admin.from("data_api_keys").select("name, key_hash, key_prefix, created_by").eq("id", made.key.id).single();
    expect(data).toEqual({ name: "Production server", key_hash: sha256(made.raw), key_prefix: made.raw.slice(0, 13), created_by: memberId });

    const listed = await listKeys(member, partnerId);
    const mine = listed.find((k) => k.id === made.key.id);
    expect(mine?.name).toBe("Production server");
    expect(Object.keys(mine ?? {})).not.toContain("key_hash");
  });

  it("refuses a bad name before writing anything", async () => {
    const r = await createPartnerKey(admin, { partnerId, userId: memberId, name: "   " });
    expect(r.ok).toBe(false);
  });

  it("holds a company to 5 working keys, in the portal and in the database", async () => {
    for (;;) {
      const { count } = await admin
        .from("data_api_keys")
        .select("id", { count: "exact", head: true })
        .eq("partner_id", partnerId)
        .is("revoked_at", null);
      if ((count ?? 0) >= 5) break;
      const r = await createPartnerKey(admin, { partnerId, userId: memberId, name: "fill" });
      expect(r.ok).toBe(true);
    }
    const sixth = await createPartnerKey(admin, { partnerId, userId: memberId, name: "one too many" });
    expect(sixth.ok).toBe(false);
    if (!sixth.ok) expect(sixth.message).toMatch(/5/);

    // The database refuses it too (migration 0346), whatever writes it.
    const raw = `pqv_live_${randomBytes(20).toString("hex")}`;
    const direct = await admin
      .from("data_api_keys")
      .insert({ partner_id: partnerId, name: "direct", key_prefix: raw.slice(0, 13), key_hash: sha256(raw) });
    expect(direct.error?.code).toBe("23514");

    // Cancelling one frees a place.
    const keys = await listKeys(member, partnerId);
    const working = keys.filter((k) => k.revoked_at === null);
    expect(await cancelPartnerKey(admin, { partnerId, keyId: working[0].id })).toBe(true);
    const again = await createPartnerKey(admin, { partnerId, userId: memberId, name: "replacement" });
    expect(again.ok).toBe(true);

    // A cancelled key cannot be brought back past the cap either.
    const restore = await admin.from("data_api_keys").update({ revoked_at: null }).eq("id", working[0].id);
    expect(restore.error?.code).toBe("23514");
  });

  it("cancels only the signed-in company's own keys", async () => {
    const theirs = await createPartnerKey(admin, { partnerId: otherPartnerId, userId: strangerId, name: "theirs" });
    expect(theirs.ok).toBe(true);
    if (!theirs.ok) return;
    expect(await cancelPartnerKey(admin, { partnerId, keyId: theirs.key.id })).toBe(false);
    const { data } = await admin.from("data_api_keys").select("revoked_at").eq("id", theirs.key.id).single();
    expect(data!.revoked_at).toBeNull();
    // Cancelling twice is not a second change.
    expect(await cancelPartnerKey(admin, { partnerId: otherPartnerId, keyId: theirs.key.id })).toBe(true);
    expect(await cancelPartnerKey(admin, { partnerId: otherPartnerId, keyId: theirs.key.id })).toBe(false);
  });

  it("shows the licensed exams, their latest file, and today's answered calls", async () => {
    const keys = await listKeys(member, partnerId);
    const now = new Date();
    const rows = [
      { endpoint: "changes", outcome: "ok" },
      { endpoint: "changes", outcome: "ok" },
      { endpoint: "changes", outcome: "outside_sync_window" },
      { endpoint: "question", outcome: "ok" },
    ].map((r) => ({ ...r, key_id: keys[0].id, partner_id: partnerId, exam_id: examId, at: now.toISOString() }));
    const { error } = await admin.from("data_api_requests").insert(rows);
    if (error) throw new Error(`requests: ${error.message}`);

    const a = await loadPortalAccount(member);
    if (a.kind !== "member") throw new Error("not a member");
    const o = await loadOverview(member, admin, a.partner, now);
    expect(o.exams.map((e) => e.slug)).toEqual([examSlug]);
    expect(o.exams[0].status).toBe("active");
    expect(o.exams[0].latestFile?.questionCount).toBe(7);
    expect(o.usage.find((u) => u.id === "changes")?.used).toBe(2);
    expect(o.usage.find((u) => u.id === "lookups")?.used).toBe(1);
    expect(o.lastSync).not.toBeNull();
  });

  it("lists the last 14 days of changes for the licensed exams, newest first, filterable by reason", async () => {
    const soon = Date.now() + 60_000;
    const ids = [crypto.randomUUID(), crypto.randomUUID(), crypto.randomUUID()];
    const { error } = await admin.from("data_changes").insert([
      { question_id: ids[0], exam_id: examId, action: "upsert", reasons: ["added"], changed_at: new Date(soon).toISOString() },
      { question_id: ids[1], exam_id: examId, action: "upsert", reasons: ["answer_changed", "free_mark"], changed_at: new Date(soon + 1000).toISOString() },
      { question_id: ids[2], exam_id: examId, action: "remove", reasons: ["no_longer_shared"], changed_at: new Date(soon + 2000).toISOString() },
    ]);
    if (error) throw new Error(`changes: ${error.message}`);
    try {
      const all = await loadRecentChanges(admin, { examIds: [examId], reason: null, page: 1, now: new Date() });
      expect(all.rows.slice(0, 3).map((r) => r.questionId)).toEqual([ids[2], ids[1], ids[0]]);
      const free = await loadRecentChanges(admin, { examIds: [examId], reason: "free_mark", page: 1, now: new Date() });
      expect(free.rows.map((r) => r.questionId)).toContain(ids[1]);
      expect(free.rows.every((r) => r.reasons.includes("free_mark"))).toBe(true);
      const none = await loadRecentChanges(admin, { examIds: [], reason: null, page: 1, now: new Date() });
      expect(none).toEqual({ rows: [], hasMore: false });
    } finally {
      await admin.from("data_changes").delete().in("question_id", ids);
    }
  });

  it("downloads only a licensed exam's file", async () => {
    const ok = await portalDownloadLink(admin, { partnerId, examSlug, now: new Date() });
    expect(ok.ok).toBe(true);
    if (ok.ok) expect(ok.url).toContain(SNAPSHOT_BUCKET);
    expect(await portalDownloadLink(admin, { partnerId, examSlug: ungrantedSlug, now: new Date() })).toEqual({ ok: false, reason: "not_licensed" });
    expect(await portalDownloadLink(admin, { partnerId, examSlug: "no-such-exam", now: new Date() })).toEqual({ ok: false, reason: "not_licensed" });
    expect(await portalDownloadLink(admin, { partnerId: otherPartnerId, examSlug, now: new Date() })).toEqual({ ok: false, reason: "not_licensed" });
  });

  it("offers each language the company holds: its questions and its own file", async () => {
    const builtAt = new Date();
    const stamp = builtAt.toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
    const path = `${examId}/hi/${stamp}.jsonl.gz`;
    const { error: upErr } = await admin.storage
      .from(SNAPSHOT_BUCKET)
      .upload(path, new Blob([new Uint8Array([0x1f, 0x8b])], { type: "application/gzip" }), { upsert: true, contentType: "application/gzip" });
    if (upErr) throw new Error(`upload: ${upErr.message}`);
    storedFiles.push(path);
    const { error: sErr } = await admin.from("data_snapshots").insert({
      exam_id: examId,
      lang: "hi",
      built_at: builtAt.toISOString(),
      path,
      question_count: 3,
      bytes: 2,
      sha256: sha256("hi"),
      cursor_xid: "0",
      cursor_id: 0,
    });
    if (sErr) throw new Error(`snapshot row: ${sErr.message}`);

    // Not held yet: no language on the overview, and its file is refused.
    let a = await loadPortalAccount(member);
    if (a.kind !== "member") throw new Error("not a member");
    expect(a.partner.languages).toEqual([]);
    expect((await loadOverview(member, admin, a.partner, new Date())).exams[0].languages).toEqual([]);
    expect(await portalDownloadLink(admin, { partnerId, examSlug, lang: "hi", now: new Date() })).toEqual({ ok: false, reason: "not_licensed" });

    await admin.from("data_partners").update({ languages: ["hi", "mr"] }).eq("id", partnerId);
    try {
      a = await loadPortalAccount(member);
      if (a.kind !== "member") throw new Error("not a member");
      expect(a.partner.languages).toEqual(["hi", "mr"]);
      const o = await loadOverview(member, admin, a.partner, new Date());
      expect(o.exams[0].languages.map((l) => l.code)).toEqual(["hi", "mr"]);
      expect(o.exams[0].languages[0]).toMatchObject({ code: "hi", name: "Hindi", questionCount: expect.any(Number) });
      expect(o.exams[0].languages[0].latestFile?.questionCount).toBe(3);
      expect(o.exams[0].languages[1].latestFile).toBeNull();
      // The English file is still the exam's own latest file.
      expect(o.exams[0].latestFile?.questionCount).toBe(7);

      const ok = await portalDownloadLink(admin, { partnerId, examSlug, lang: "hi", now: new Date() });
      expect(ok.ok).toBe(true);
      if (ok.ok) expect(ok.url).toContain("/hi/");
      expect(await portalDownloadLink(admin, { partnerId, examSlug, lang: "mr", now: new Date() })).toEqual({ ok: false, reason: "not_ready" });
    } finally {
      await admin.from("data_partners").update({ languages: [] }).eq("id", partnerId);
    }
  });

  it("leaves partner logins out of the student email roster", async () => {
    expect((await readPartnerMemberIds(admin)).has(memberId)).toBe(true);
    const ids = new Set((await readStudents(admin)).map((s) => s.userId));
    expect(ids.has(memberId)).toBe(false);
    expect(ids.has(strangerId)).toBe(true);
  });
});
