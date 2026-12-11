/**
 * The superadmin's data-partners page, server side (Phase 5; migration 0344):
 * create and edit a partner, hand out logins (never by taking over an account
 * that already exists), reset and remove them only inside that partner, and
 * switch exams on and off with dates.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { SIGN_IN_TEST_TIMEOUT_MS, signInWorks } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";
import { getExamByName } from "@/lib/exam/examContext";
import { loadPortalAccount } from "@/lib/dataApi/portalService";
import {
  addPartnerLogin,
  createPartner,
  listExamOptions,
  listPartners,
  loadPartnerDetail,
  removePartnerGrant,
  removePartnerLogin,
  resetPartnerLoginPassword,
  setPartnerGrant,
  setPartnerLanguages,
  updatePartner,
} from "@/lib/dataApi/partnerAdmin";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const RUN_ID = testRunId();
const PASSWORD = `partner-admin-${RUN_ID}-pw`;
// Not @test.local: the shared test project's teardown sweeps those mid-run.
const email = (tag: string) => `partner-admin-${tag}-${RUN_ID}@test.invalid`;

describe.skipIf(!HAS_ENV)("the superadmin data-partners page (Phase 5)", { timeout: SIGN_IN_TEST_TIMEOUT_MS }, () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  let admin: SupabaseClient;
  let partnerId = "";
  let otherPartnerId = "";
  let examId = "";
  let examName = "";
  const users: string[] = [];
  const partners: string[] = [];

  const anon = () => createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });

  async function signsIn(address: string, password: string): Promise<SupabaseClient | null> {
    const client = anon();
    return (await signInWorks(`partner login ${address}`, client, { email: address, password })) ? client : null;
  }

  async function newPartner(name: string): Promise<string> {
    const r = await createPartner(admin, {
      name: `${name} ${RUN_ID}`,
      contactEmail: `tech-${RUN_ID}@test.invalid`,
      licenceEndsOn: "2027-11-30",
      notes: "",
    });
    if (!r.ok) throw new Error(r.message);
    partners.push(r.id);
    return r.id;
  }

  beforeAll(async () => {
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    const { data: exams } = await admin.from("exams").select("id, name").order("name");
    const known = (exams ?? []).filter((e) => getExamByName(e.name as string));
    examId = known[0].id as string;
    examName = known[0].name as string;
    partnerId = await newPartner("Admin Co");
    otherPartnerId = await newPartner("Other Admin Co");
  });

  afterAll(async () => {
    if (!admin) return;
    if (partners.length) await admin.from("data_partners").delete().in("id", partners);
    for (const id of users) await admin.auth.admin.deleteUser(id).catch(() => undefined);
  });

  it("creates a partner and refuses a bad one without writing", async () => {
    const { data } = await admin.from("data_partners").select("name, contact_email, status, licence_ends_on").eq("id", partnerId).single();
    expect(data).toEqual({ name: `Admin Co ${RUN_ID}`, contact_email: `tech-${RUN_ID}@test.invalid`, status: "active", licence_ends_on: "2027-11-30" });

    const bad = await createPartner(admin, { name: `Bad ${RUN_ID}`, contactEmail: "nope", licenceEndsOn: "", notes: "" });
    expect(bad.ok).toBe(false);
    const { count } = await admin.from("data_partners").select("id", { count: "exact", head: true }).eq("name", `Bad ${RUN_ID}`);
    expect(count).toBe(0);
  });

  it("edits a partner's details and status, and refuses an unknown status", async () => {
    const r = await updatePartner(admin, partnerId, {
      name: `Admin Co ${RUN_ID}`,
      contactEmail: `ops-${RUN_ID}@test.invalid`,
      licenceEndsOn: "",
      notes: "Invoice 7",
      status: "suspended",
    });
    expect(r).toEqual({ ok: true });
    const { data } = await admin.from("data_partners").select("contact_email, status, licence_ends_on, notes").eq("id", partnerId).single();
    expect(data).toEqual({ contact_email: `ops-${RUN_ID}@test.invalid`, status: "suspended", licence_ends_on: null, notes: "Invoice 7" });

    const bad = await updatePartner(admin, partnerId, { name: `Admin Co ${RUN_ID}`, contactEmail: `ops-${RUN_ID}@test.invalid`, licenceEndsOn: "", notes: "", status: "paused" });
    expect(bad.ok).toBe(false);
    await updatePartner(admin, partnerId, { name: `Admin Co ${RUN_ID}`, contactEmail: `ops-${RUN_ID}@test.invalid`, licenceEndsOn: "2027-11-30", notes: "", status: "active" });
  });

  it("adds a login that can sign in to the portal as that partner", async () => {
    const r = await addPartnerLogin(admin, { partnerId, email: email("owner").toUpperCase(), password: PASSWORD, role: "owner" });
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    users.push(r.userId);
    const client = await signsIn(email("owner"), PASSWORD);
    expect(client).not.toBeNull();
    const account = await loadPortalAccount(client!);
    expect(account.kind === "member" && account.partner.id).toBe(partnerId);
    expect(account.kind === "member" && account.role).toBe("owner");
  });

  it("refuses an email that already has an account and leaves that account alone", async () => {
    const existing = email("student");
    const { data, error } = await admin.auth.admin.createUser({ email: existing, password: PASSWORD, email_confirm: true });
    if (error) throw new Error(error.message);
    users.push(data.user!.id);

    const r = await addPartnerLogin(admin, { partnerId, email: existing, password: `takeover-${RUN_ID}`, role: "member" });
    expect(r.ok).toBe(false);
    expect(!r.ok && r.message).toMatch(/already has/i);
    expect(await signsIn(existing, PASSWORD)).not.toBeNull();
    expect(await signsIn(existing, `takeover-${RUN_ID}`)).toBeNull();
    const { count } = await admin.from("data_partner_members").select("user_id", { count: "exact", head: true }).eq("user_id", data.user!.id);
    expect(count).toBe(0);
  });

  it("refuses a short password before making any account", async () => {
    const r = await addPartnerLogin(admin, { partnerId, email: email("short"), password: "short", role: "member" });
    expect(r.ok).toBe(false);
    expect(await signsIn(email("short"), "short")).toBeNull();
  });

  it("resets a password only for that partner's own login", async () => {
    const mine = await addPartnerLogin(admin, { partnerId, email: email("reset"), password: PASSWORD, role: "member" });
    const theirs = await addPartnerLogin(admin, { partnerId: otherPartnerId, email: email("theirs"), password: PASSWORD, role: "member" });
    if (!mine.ok || !theirs.ok) throw new Error("login fixture");
    users.push(mine.userId, theirs.userId);

    const newPassword = `new-${RUN_ID}-pw`;
    expect(await resetPartnerLoginPassword(admin, { partnerId, userId: mine.userId, password: newPassword })).toEqual({ ok: true });
    expect(await signsIn(email("reset"), newPassword)).not.toBeNull();

    const wrong = await resetPartnerLoginPassword(admin, { partnerId, userId: theirs.userId, password: newPassword });
    expect(wrong.ok).toBe(false);
    expect(await signsIn(email("theirs"), PASSWORD)).not.toBeNull();

    expect((await resetPartnerLoginPassword(admin, { partnerId, userId: mine.userId, password: "short" })).ok).toBe(false);
  });

  it("removes a login: the account goes, unless it belongs somewhere else too", async () => {
    const solo = await addPartnerLogin(admin, { partnerId, email: email("solo"), password: PASSWORD, role: "member" });
    const shared = await addPartnerLogin(admin, { partnerId: otherPartnerId, email: email("shared"), password: PASSWORD, role: "member" });
    if (!solo.ok || !shared.ok) throw new Error("login fixture");
    users.push(solo.userId, shared.userId);
    await admin.from("data_partner_members").insert({ partner_id: partnerId, user_id: shared.userId, role: "member" });

    // Not this partner's login: refused.
    const other = await addPartnerLogin(admin, { partnerId: otherPartnerId, email: email("notmine"), password: PASSWORD, role: "member" });
    if (!other.ok) throw new Error("login fixture");
    users.push(other.userId);
    expect((await removePartnerLogin(admin, { partnerId, userId: other.userId })).ok).toBe(false);

    expect(await removePartnerLogin(admin, { partnerId, userId: solo.userId })).toEqual({ ok: true, deletedAccount: true });
    const { data: gone } = await admin.auth.admin.getUserById(solo.userId);
    expect(gone?.user ?? null).toBeNull();

    expect(await removePartnerLogin(admin, { partnerId, userId: shared.userId })).toEqual({ ok: true, deletedAccount: false });
    const { data: kept } = await admin.auth.admin.getUserById(shared.userId);
    expect(kept.user?.id).toBe(shared.userId);
    const { data: left } = await admin.from("data_partner_members").select("partner_id").eq("user_id", shared.userId);
    expect(left).toEqual([{ partner_id: otherPartnerId }]);
  });

  it("switches an exam on, changes its dates, and refuses an end before the start", async () => {
    expect((await setPartnerGrant(admin, { partnerId, examId, startsOn: "2027-01-02", endsOn: "2027-01-01" })).ok).toBe(false);
    expect((await setPartnerGrant(admin, { partnerId, examId: "00000000-0000-0000-0000-000000000000", startsOn: "2026-12-01", endsOn: "2027-11-30" })).ok).toBe(false);

    expect(await setPartnerGrant(admin, { partnerId, examId, startsOn: "2026-12-01", endsOn: "2027-11-30" })).toEqual({ ok: true });
    expect(await setPartnerGrant(admin, { partnerId, examId, startsOn: "2026-12-01", endsOn: "2027-05-31" })).toEqual({ ok: true });
    const { data } = await admin.from("data_partner_grants").select("starts_on, ends_on").eq("partner_id", partnerId);
    expect(data).toEqual([{ starts_on: "2026-12-01", ends_on: "2027-05-31" }]);
  });

  it("shows the partner whole: logins with emails, exams with status, keys", async () => {
    const detail = await loadPartnerDetail(admin, partnerId, new Date("2026-12-15T06:00:00Z"));
    expect(detail).not.toBeNull();
    expect(detail!.partner.name).toBe(`Admin Co ${RUN_ID}`);
    expect(detail!.logins.map((l) => l.email).sort()).toEqual([email("owner"), email("reset")].sort());
    expect(detail!.logins.find((l) => l.email === email("owner"))?.role).toBe("owner");
    expect(detail!.grants).toHaveLength(1);
    expect(detail!.grants[0]).toMatchObject({ examId, examName, startsOn: "2026-12-01", endsOn: "2027-05-31", status: "active" });
    expect(detail!.keys).toEqual([]);
    expect(detail!.usage.map((u) => u.used)).toEqual([0, 0, 0, 0]);
    expect(detail!.lastCallAt).toBeNull();

    expect(await loadPartnerDetail(admin, "00000000-0000-0000-0000-000000000000", new Date())).toBeNull();
  });

  it("sets the languages a partner receives, and refuses an unknown one without writing", async () => {
    expect(await setPartnerLanguages(admin, partnerId, ["te", "hi"])).toEqual({ ok: true });
    const { data } = await admin.from("data_partners").select("languages").eq("id", partnerId).single();
    expect(data).toEqual({ languages: ["hi", "te"] });
    expect((await loadPartnerDetail(admin, partnerId, new Date()))!.partner.languages).toEqual(["hi", "te"]);

    expect((await setPartnerLanguages(admin, partnerId, ["fr"])).ok).toBe(false);
    expect((await setPartnerLanguages(admin, "00000000-0000-0000-0000-000000000000", ["hi"])).ok).toBe(false);
    const { data: still } = await admin.from("data_partners").select("languages").eq("id", partnerId).single();
    expect(still).toEqual({ languages: ["hi", "te"] });

    expect(await setPartnerLanguages(admin, partnerId, [])).toEqual({ ok: true });
  });

  it("lists every partner with its counts", async () => {
    const rows = await listPartners(admin);
    const mine = rows.find((r) => r.id === partnerId);
    expect(mine).toMatchObject({ name: `Admin Co ${RUN_ID}`, status: "active", examCount: 1, workingKeys: 0, loginCount: 2, lastCallAt: null });
    expect(rows.find((r) => r.id === otherPartnerId)).toMatchObject({ examCount: 0, loginCount: 3 });
  });

  it("offers the bank's exams to switch on", async () => {
    const options = await listExamOptions(admin);
    expect(options.some((o) => o.id === examId && o.name === examName)).toBe(true);
    expect(options.every((o) => getExamByName(o.name))).toBe(true);
  });

  it("switches an exam off only inside its own partner", async () => {
    const { data: grant } = await admin.from("data_partner_grants").select("id").eq("partner_id", partnerId).single();
    expect(await removePartnerGrant(admin, { partnerId: otherPartnerId, grantId: grant!.id })).toBe(false);
    expect(await removePartnerGrant(admin, { partnerId, grantId: grant!.id })).toBe(true);
    const { count } = await admin.from("data_partner_grants").select("id", { count: "exact", head: true }).eq("partner_id", partnerId);
    expect(count).toBe(0);
  });
});
