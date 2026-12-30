/**
 * An institute's name and logo on its papers (migration 0394): who may set it,
 * that institutes never see or change each other's, and what a staff download
 * prints. The session is mocked; the database, storage and Word file are real.
 */
import { describe, it, expect, beforeAll, afterAll, vi } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { NextRequest } from "next/server";
import JSZip from "jszip";
import { mustSignIn } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";

const session = vi.hoisted(() => ({ member: null as unknown, user: null as unknown, db: null as unknown }));
vi.mock("@/lib/auth", async (orig) => ({
  ...(await orig<typeof import("@/lib/auth")>()),
  getSessionMember: async () => session.member,
  getSessionUser: async () => session.user,
}));
vi.mock("@/lib/supabase/server", async (orig) => ({
  ...(await orig<typeof import("@/lib/supabase/server")>()),
  createSupabaseServerClient: () => session.db,
}));

import { INSTITUTE_LOGO_BUCKET, readInstituteHeader, readInstituteProfile } from "@/lib/institute/paperHeader";
import { printsInstituteHeader } from "@/lib/institute/paperHeaderRules";
import { GET as getHeader, POST as postHeader } from "@/app/api/institute/paper-header/route";
import { GET as getLogo } from "@/app/api/institute/logo/route";
import { POST as exportPaper } from "@/app/api/export/route";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const RUN_ID = testRunId();
const PASSWORD = "institute-header-pw-1234";
const PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
  "base64"
);

describe("printsInstituteHeader", () => {
  const staff = { teacherSite: false, isStaff: true, option: undefined as unknown };
  it("prints for institute staff unless they turned it off", () => {
    expect(printsInstituteHeader(staff)).toBe(true);
    expect(printsInstituteHeader({ ...staff, option: true })).toBe(true);
    expect(printsInstituteHeader({ ...staff, option: false })).toBe(false);
  });
  it("never prints for a student, a pass holder or on the teacher site, whatever they send", () => {
    expect(printsInstituteHeader({ ...staff, isStaff: false, option: true })).toBe(false);
    expect(printsInstituteHeader({ ...staff, teacherSite: true, option: true })).toBe(false);
  });
});

describe.skipIf(!HAS_ENV)("an institute's paper header", () => {
  let admin: SupabaseClient;
  const orgs: string[] = [];
  const users: { id: string; client: SupabaseClient }[] = [];
  let questionIds: string[] = [];

  /** Act as this user, in this role, at this institute; null = a plain student. */
  function as(i: number, role: "ADMIN" | "TEACHER" | null, org = 0) {
    const user = { id: users[i].id, email: `ih-${RUN_ID}-${i}@test.invalid` };
    session.user = user;
    session.db = users[i].client;
    session.member = role ? { user, orgId: orgs[org], orgName: `ih-${org}-${RUN_ID}`, role } : null;
  }
  const save = (fields: Record<string, string | Buffer>) => {
    const form = new FormData();
    for (const [k, v] of Object.entries(fields))
      form.set(k, typeof v === "string" ? v : new File([new Uint8Array(v)], "logo.png", { type: "image/png" }));
    return postHeader(new NextRequest("http://localhost:3000/api/institute/paper-header", { method: "POST", body: form }));
  };
  async function wordXml(kind: "paper" | "key", options: Record<string, unknown> = {}) {
    const res = await exportPaper(
      new NextRequest("http://localhost:3000/api/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // The staff builder's flag: these downloads stay out of the daily limit.
        body: JSON.stringify({ kind, questionIds, fromPaperBuilder: true, options: { title: "Unit Test 1", ...options } }),
      })
    );
    expect(res.status).toBe(200);
    const zip = await JSZip.loadAsync(await res.arrayBuffer());
    return {
      xml: await zip.file("word/document.xml")!.async("string"),
      pictures: Object.keys(zip.files).filter((f) => /^word\/media\/.+/.test(f)).length,
    };
  }

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    for (let i = 0; i < 2; i++) {
      const { data, error } = await admin.from("organizations").insert({ name: `ih-${i}-${RUN_ID}` }).select("id").single();
      if (error) throw new Error(`org fixture: ${error.message}`);
      orgs.push(data.id as string);
    }
    for (let i = 0; i < 3; i++) {
      const email = `ih-${RUN_ID}-${i}@test.invalid`;
      const { data, error } = await admin.auth.admin.createUser({ email, password: PASSWORD, email_confirm: true });
      if (error) throw new Error(`user fixture: ${error.message}`);
      const client = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
      await mustSignIn(email, client, { email, password: PASSWORD });
      users.push({ id: data.user!.id, client });
    }
    // 0 = admin of institute 0, 1 = its teacher, 2 = admin of institute 1.
    const { error } = await admin.from("org_members").insert([
      { user_id: users[0].id, org_id: orgs[0], role: "ADMIN" },
      { user_id: users[1].id, org_id: orgs[0], role: "TEACHER" },
      { user_id: users[2].id, org_id: orgs[1], role: "ADMIN" },
    ]);
    if (error) throw new Error(`member fixture: ${error.message}`);
    const { data: qs } = await admin
      .from("questions").select("id").eq("visibility", "PUBLIC").eq("question_format", "mcq").order("created_at", { ascending: true }).limit(2);
    questionIds = (qs ?? []).map((q) => q.id as string);
    expect(questionIds.length).toBeGreaterThan(0);
  });

  afterAll(async () => {
    await admin.storage.from(INSTITUTE_LOGO_BUCKET).remove(orgs.map((o) => `${o}/logo`));
    await admin.from("export_events").delete().in("user_id", users.map((u) => u.id));
    await admin.from("organizations").delete().in("id", orgs);
    for (const u of users) await admin.auth.admin.deleteUser(u.id);
  });

  it("prints nothing new until an institute saves a header", async () => {
    as(1, "TEACHER");
    expect(await (await getHeader()).json()).toMatchObject({ name: null, hasLogo: false, canEdit: false });
    expect(await readInstituteHeader(admin, orgs[0])).toBeNull();
    expect((await wordXml("paper")).xml).not.toContain("Sunrise Academy");
  });

  it("refuses a teacher, a student and a signed-out visitor", async () => {
    as(1, "TEACHER");
    expect((await save({ name: "Mine" })).status).toBe(403);
    as(1, null);
    expect((await save({ name: "Mine" })).status).toBe(403);
    expect((await getHeader()).status).toBe(403);
    session.user = null;
    expect((await save({ name: "Mine" })).status).toBe(401);
    expect(await readInstituteProfile(admin, orgs[0])).toEqual({ displayName: null, hasLogo: false });
  });

  it("cannot be written straight to the table, even by the admin", async () => {
    await users[0].client.from("organizations").update({ paper_name: "Direct" }).eq("id", orgs[0]);
    expect((await readInstituteProfile(admin, orgs[0]))?.displayName).toBeNull();
  });

  it("refuses a file that is not a PNG or JPEG and a long name, saving nothing", async () => {
    as(0, "ADMIN");
    expect((await save({ name: "Ok", logo: Buffer.from("<svg onload=alert(1)>") })).status).toBe(400);
    expect((await save({ name: "x".repeat(81) })).status).toBe(400);
    expect(await readInstituteProfile(admin, orgs[0])).toEqual({ displayName: null, hasLogo: false });
  });

  it("an admin's name and logo print on every teacher's paper and key, and the switch turns them off", async () => {
    as(0, "ADMIN");
    expect((await save({ name: " Sunrise Academy ", logo: PNG })).status).toBe(200);
    as(1, "TEACHER");
    const plain = await wordXml("paper", { paperHeader: false });
    expect(plain.xml).not.toContain("Sunrise Academy");
    for (const kind of ["paper", "key"] as const) {
      expect((await wordXml(kind)).xml).toContain("Sunrise Academy");
    }
    expect((await wordXml("paper")).pictures).toBe(plain.pictures + 1);
    expect((await getLogo()).status).toBe(200);
  });

  it("prints a replaced logo at once, never the one before it", async () => {
    const second = Buffer.concat([PNG, Buffer.from("second logo")]);
    as(0, "ADMIN");
    expect((await readInstituteHeader(admin, orgs[0]))?.logo?.equals(PNG)).toBe(true);
    expect((await save({ name: "Sunrise Academy", logo: second })).status).toBe(200);
    expect((await readInstituteHeader(admin, orgs[0]))?.logo?.equals(second)).toBe(true);
    expect(Buffer.from(await (await getLogo()).arrayBuffer()).equals(second)).toBe(true);
  });

  it("another institute sees none of it", async () => {
    as(2, "ADMIN", 1);
    expect(await (await getHeader()).json()).toMatchObject({ name: null, hasLogo: false, canEdit: true });
    expect((await getLogo()).status).toBe(404);
    expect((await wordXml("paper")).xml).not.toContain("Sunrise Academy");
    const { data } = await users[2].client.from("organizations").select("paper_name").eq("id", orgs[0]);
    expect(data).toEqual([]);
  });

  it("still serves the paper, with the name, when the logo cannot be read", async () => {
    await admin.storage.from(INSTITUTE_LOGO_BUCKET).remove([`${orgs[0]}/logo`]);
    as(1, "TEACHER");
    expect((await wordXml("paper")).xml).toContain("Sunrise Academy");
  });
});
