/**
 * Make an existing account staff from its profile page: role + institute +
 * branches in one step, all or nothing (lib/members/staffRole), and
 * removeMember clearing the branch rows it used to leave behind.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { assignStaffRole, getStaffRole, listStaffOrgOptions } from "@/lib/members/staffRole";
import { removeMember } from "@/lib/members/admin";
import { accountUpdatedAt } from "./helpers/fixture";
import { testRunId } from "./helpers/runId";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY;

const RUN_ID = testRunId();

describe.skipIf(!HAS_ENV)("assignStaffRole", () => {
  let admin: SupabaseClient;
  /** A real account: branches.created_by points at auth.users. */
  let CALLER: string;
  const orgIds: string[] = [];
  const userIds: string[] = [];

  async function mkOrg(tag: string) {
    const { data, error } = await admin.from("organizations").insert({ name: `sr-${tag}-${RUN_ID}` }).select("id").single();
    if (error || !data) throw new Error(`fixture org: ${error?.message}`);
    orgIds.push(data.id);
    return data.id as string;
  }
  /** An institute that already has an admin, so a teacher added to it stays a teacher. */
  async function mkOrgWithAdmin(tag: string) {
    const org = await mkOrg(tag);
    const { error } = await admin.from("org_members").insert({ user_id: await mkUser(`${tag}-admin`), org_id: org, role: "ADMIN" });
    if (error) throw new Error(`fixture admin: ${error.message}`);
    return org;
  }
  async function mkBranch(orgId: string, name: string, archived = false) {
    const { data, error } = await admin.from("branches").insert({ org_id: orgId, name, archived }).select("id").single();
    if (error || !data) throw new Error(`fixture branch: ${error?.message}`);
    return data.id as string;
  }
  async function mkUser(tag: string) {
    const { data, error } = await admin.auth.admin.createUser({
      email: `sr-${tag}-${RUN_ID}@test.local`,
      password: "staff-role-pw-1234",
      email_confirm: true,
    });
    if (error || !data.user) throw new Error(`fixture user: ${error?.message}`);
    userIds.push(data.user.id);
    return data.user.id;
  }
  async function branchRows(userId: string) {
    const { data } = await admin.from("branch_members").select("branch_id").eq("user_id", userId);
    return (data ?? []).map((r) => r.branch_id as string).sort();
  }
  const input = (userId: string, orgId: string | null, over = {}) => ({
    userId, orgId, newOrgName: "", role: "TEACHER" as const, branchIds: [] as string[], newBranchName: "", ...over,
  });

  beforeAll(async () => {
    admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { persistSession: false },
    });
    CALLER = await mkUser("caller");
  });
  afterAll(async () => {
    await admin.from("organizations").delete().like("name", `sr-%-${RUN_ID}`);
    if (orgIds.length) await admin.from("organizations").delete().in("id", orgIds);
    for (const id of userIds) await admin.auth.admin.deleteUser(id);
  });

  it("makes an account a teacher of the ticked branches and leaves the login alone", async () => {
    const org = await mkOrgWithAdmin("basic");
    const [a, b] = [await mkBranch(org, "A"), await mkBranch(org, "B")];
    const user = await mkUser("basic");
    const before = await accountUpdatedAt(admin, user);
    expect(await assignStaffRole(input(user, org, { branchIds: [a] }), CALLER)).toEqual({ ok: true, role: "TEACHER" });
    expect(await getStaffRole(user)).toMatchObject({ orgId: org, role: "TEACHER", branches: [{ id: a, name: "A" }] });
    expect(await accountUpdatedAt(admin, user)).toBe(before);
    // Change: swap the branch.
    expect(await assignStaffRole(input(user, org, { branchIds: [b] }), CALLER)).toEqual({ ok: true, role: "TEACHER" });
    expect(await branchRows(user)).toEqual([b]);
  });

  it("creates a new institute and branch in the same step, its first teacher its admin", async () => {
    const user = await mkUser("new");
    const res = await assignStaffRole(
      input(user, null, { newOrgName: `sr-new-${RUN_ID}`, newBranchName: "Main" }), CALLER
    );
    expect(res).toEqual({ ok: true, role: "ADMIN" });
    expect(await getStaffRole(user)).toMatchObject({ role: "ADMIN", orgName: `sr-new-${RUN_ID}`, branches: [{ name: "Main" }] });
  });

  it("refuses a teacher with no branch, writing nothing", async () => {
    const org = await mkOrg("nobranch");
    await mkBranch(org, "A");
    const user = await mkUser("nobranch");
    expect((await assignStaffRole(input(user, org), CALLER)).ok).toBe(false);
    expect(await getStaffRole(user)).toBeNull();
  });

  it("refuses another institute's branch, writing nothing", async () => {
    const [org, other] = [await mkOrg("mine"), await mkOrg("theirs")];
    const own = await mkBranch(org, "Own");
    const foreign = await mkBranch(other, "Foreign");
    const user = await mkUser("foreign");
    expect((await assignStaffRole(input(user, org, { branchIds: [own, foreign] }), CALLER)).ok).toBe(false);
    expect(await getStaffRole(user)).toBeNull();
    expect(await branchRows(user)).toEqual([]);
  });

  it("refuses a second institute", async () => {
    const [one, two] = [await mkOrg("one"), await mkOrg("two")];
    const user = await mkUser("two");
    expect((await assignStaffRole(input(user, one), CALLER)).ok).toBe(true);
    const res = await assignStaffRole(input(user, two), CALLER);
    expect(res).toMatchObject({ ok: false, error: expect.stringContaining(`sr-one-${RUN_ID}`) });
    expect(await getStaffRole(user)).toMatchObject({ orgId: one });
  });

  it("leaves no new institute behind when a later step fails", async () => {
    const name = `sr-undo-${RUN_ID}`;
    // An account that does not exist: the membership row cannot be written.
    const res = await assignStaffRole(
      input("00000000-0000-4000-8000-0000000000ff", null, { newOrgName: name, newBranchName: "Main" }), CALLER
    );
    expect(res.ok).toBe(false);
    const { data } = await admin.from("organizations").select("id").eq("name", name);
    expect(data).toEqual([]);
  });

  it("undoes the role and the new branch when the branch name is taken", async () => {
    const org = await mkOrg("dup");
    const a = await mkBranch(org, "Main");
    const user = await mkUser("dup");
    const res = await assignStaffRole(input(user, org, { branchIds: [a], newBranchName: "Main" }), CALLER);
    expect(res).toMatchObject({ ok: false, error: expect.stringMatching(/already/i) });
    expect(await getStaffRole(user)).toBeNull();
  });

  it("keeps an archived branch the teacher already had", async () => {
    const org = await mkOrgWithAdmin("arch");
    const old = await mkBranch(org, "Old", true);
    const cur = await mkBranch(org, "Current");
    const user = await mkUser("arch");
    await admin.from("org_members").insert({ user_id: user, org_id: org, role: "TEACHER" });
    await admin.from("branch_members").insert({ user_id: user, branch_id: old });
    expect(await assignStaffRole(input(user, org, { branchIds: [cur] }), CALLER)).toEqual({ ok: true, role: "TEACHER" });
    expect(await branchRows(user)).toEqual([old, cur].sort());
  });

  it("will not demote an institute's only admin", async () => {
    const org = await mkOrg("last");
    const user = await mkUser("last");
    expect((await assignStaffRole(input(user, org, { role: "ADMIN" }), CALLER)).ok).toBe(true);
    expect((await assignStaffRole(input(user, org), CALLER)).ok).toBe(false);
    expect(await getStaffRole(user)).toMatchObject({ role: "ADMIN" });
  });

  it("makes a teacher the admin when the institute has none, and only then", async () => {
    const org = await mkOrg("noadmin");
    const [first, second] = [await mkUser("first"), await mkUser("second")];
    expect(await assignStaffRole(input(first, org), CALLER)).toEqual({ ok: true, role: "ADMIN" });
    expect(await getStaffRole(first)).toMatchObject({ role: "ADMIN" });
    expect(await assignStaffRole(input(second, org), CALLER)).toEqual({ ok: true, role: "TEACHER" });
    expect(await getStaffRole(second)).toMatchObject({ role: "TEACHER" });
  });

  it("removes an institute's only member even as its admin, but not an admin others depend on", async () => {
    const org = await mkOrg("solo");
    const [boss, helper] = [await mkUser("boss"), await mkUser("helper")];
    await assignStaffRole(input(boss, org), CALLER);
    await assignStaffRole(input(helper, org), CALLER);
    expect((await removeMember(org, CALLER, boss)).kind).toBe("would_remove_last_admin");
    expect((await removeMember(org, CALLER, helper)).kind).toBe("ok");
    expect((await removeMember(org, CALLER, boss)).kind).toBe("ok");
    expect(await getStaffRole(boss)).toBeNull();
  });

  it("lists institutes with their active branches only", async () => {
    const org = await mkOrg("list");
    await mkBranch(org, "Shut", true);
    const open = await mkBranch(org, "Open");
    const found = (await listStaffOrgOptions()).find((o) => o.id === org);
    expect(found?.branches).toEqual([{ id: open, name: "Open" }]);
    expect(found?.hasAdmin).toBe(false);
  });

  it("removeMember clears the branch rows, so a re-add starts clean", async () => {
    const org = await mkOrg("rm");
    const a = await mkBranch(org, "A");
    const user = await mkUser("rm");
    await assignStaffRole(input(user, org, { branchIds: [a] }), CALLER);
    expect(await removeMember(org, CALLER, user)).toEqual({ kind: "ok" });
    expect(await branchRows(user)).toEqual([]);
  });
});
