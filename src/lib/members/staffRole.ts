/**
 * Superadmin: make an existing account staff from its profile page
 * (/dashboard/students/[id]) with role, institute and branches in one step.
 *
 * Service-role, because the superadmin crosses institutes. Callers MUST gate
 * with requireSuperadmin. The account's login is never touched.
 *
 * ALL OR NOTHING: PostgREST has no multi-statement transaction, so every step
 * that writes registers its undo, and a failure runs them newest first.
 */
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createBranch } from "@/lib/branches/admin";
import { createOrg } from "@/lib/superadmin/admin";
import { isValidRole, roleForNewMember, setMemberBranches, updateMemberRole, type MemberRole } from "./admin";
import { staffRoleProblem, type StaffOrgOption, type StaffRole } from "./staffRoleRules";

type Db = ReturnType<typeof createSupabaseAdminClient>;
type BranchRow = { id: string; org_id: string; name: string; archived: boolean };

export type AssignStaffRoleInput = {
  userId: string;
  /** Null = create an institute called `newOrgName`. */
  orgId: string | null;
  newOrgName: string;
  role: MemberRole;
  branchIds: string[];
  newBranchName: string;
};
/** `role` = the one given: an institute with no admin makes its teacher the admin. */
export type StaffRoleResult = { ok: true; role?: MemberRole } | { ok: false; error: string };

/** Every institute with its active branches, name-sorted. */
export async function listStaffOrgOptions(): Promise<StaffOrgOption[]> {
  const db = createSupabaseAdminClient();
  const [orgs, branches, admins] = await Promise.all([
    db.from("organizations").select("id, name").order("name"),
    db.from("branches").select("id, org_id, name, archived").eq("archived", false).order("name"),
    db.from("org_members").select("org_id").eq("role", "ADMIN"),
  ]);
  if (orgs.error) throw new Error(`listStaffOrgOptions: ${orgs.error.message}`);
  if (branches.error) throw new Error(`listStaffOrgOptions: ${branches.error.message}`);
  if (admins.error) throw new Error(`listStaffOrgOptions: ${admins.error.message}`);
  const withAdmin = new Set((admins.data ?? []).map((m) => m.org_id as string));
  const rows = (branches.data ?? []) as BranchRow[];
  return ((orgs.data ?? []) as { id: string; name: string }[]).map((o) => ({
    ...o,
    hasAdmin: withAdmin.has(o.id),
    branches: rows.filter((b) => b.org_id === o.id).map(({ id, name }) => ({ id, name })),
  }));
}

/** Where this account is staff, or null for a student. */
export async function getStaffRole(userId: string): Promise<StaffRole | null> {
  const db = createSupabaseAdminClient();
  const { data: mem, error } = await db
    .from("org_members")
    .select("org_id, role")
    .eq("user_id", userId)
    .maybeSingle<{ org_id: string; role: MemberRole }>();
  if (error) throw new Error(`getStaffRole: ${error.message}`);
  if (!mem) return null;
  const [org, branches, assigned] = await Promise.all([
    db.from("organizations").select("name").eq("id", mem.org_id).maybeSingle<{ name: string }>(),
    orgBranches(db, mem.org_id),
    db.from("branch_members").select("branch_id").eq("user_id", userId),
  ]);
  if (assigned.error) throw new Error(`getStaffRole: ${assigned.error.message}`);
  const mine = new Set((assigned.data ?? []).map((r) => r.branch_id as string));
  return {
    orgId: mem.org_id,
    orgName: org.data?.name ?? "(unknown)",
    role: mem.role,
    branches: branches
      .filter((b) => mine.has(b.id))
      .map(({ id, name, archived }) => ({ id, name, archived })),
  };
}

async function orgBranches(db: Db, orgId: string): Promise<BranchRow[]> {
  const { data, error } = await db
    .from("branches")
    .select("id, org_id, name, archived")
    .eq("org_id", orgId)
    .order("name");
  if (error) throw new Error(error.message);
  return (data ?? []) as BranchRow[];
}

/** A refusal the superadmin should read as it is, not a system failure. */
class Refused extends Error {}

export async function assignStaffRole(input: AssignStaffRoleInput, callerId: string): Promise<StaffRoleResult> {
  if (!isValidRole(input.role)) return { ok: false, error: "Role must be Teacher or Admin." };
  const undo: { step: string; run: () => PromiseLike<{ error: { message: string } | null }> }[] = [];
  try {
    const db = createSupabaseAdminClient();
    const current = await getStaffRole(input.userId);
    if (current && current.orgId !== input.orgId) {
      throw new Refused(`Already staff at ${current.orgName}. Remove that role first: one person, one institute.`);
    }

    const branches = input.orgId ? await orgBranches(db, input.orgId) : [];
    const picked = Array.from(new Set(input.branchIds));
    const newBranchName = input.newBranchName.trim();
    const problem = staffRoleProblem({
      ...input,
      activeBranches: branches.filter((b) => !b.archived).length,
      pickedBranches: picked.length,
    });
    if (problem) throw new Refused(problem);
    const isTeacher = input.role === "TEACHER";
    if (isTeacher && picked.some((id) => !branches.some((b) => b.id === id))) {
      throw new Refused("One of those branches is not in this institute. Reload the page and try again.");
    }
    if (isTeacher && branches.some((b) => b.name.toLowerCase() === newBranchName.toLowerCase())) {
      throw new Refused(`This institute already has a branch called ${newBranchName}. Tick it instead.`);
    }

    let orgId = input.orgId;
    if (!orgId) {
      const created = await createOrg(input.newOrgName);
      if (!created.ok) throw new Refused(created.error);
      const newId = created.id;
      orgId = newId;
      undo.push({ step: "new institute", run: () => db.from("organizations").delete().eq("id", newId) });
    }

    const wanted = isTeacher ? [...picked] : [];
    if (isTeacher && newBranchName) {
      const branchId = await createBranch(db, { orgId, createdBy: callerId, fields: { name: newBranchName } });
      undo.push({ step: "new branch", run: () => db.from("branches").delete().eq("id", branchId) });
      wanted.push(branchId);
    }

    const memberOrg = orgId;
    // The box asked for a teacher, but an institute with no admin makes them the
    // admin. Any branch they ticked or added is still saved.
    const role = await roleForNewMember(db, memberOrg, input.role);
    const setRole = (role: MemberRole) =>
      db.from("org_members").update({ role }).eq("org_id", memberOrg).eq("user_id", input.userId);
    if (!current) {
      const { error } = await db
        .from("org_members")
        .insert({ user_id: input.userId, org_id: memberOrg, role });
      if (error) throw new Error(error.message);
      undo.push({
        step: "role",
        run: () => db.from("org_members").delete().eq("org_id", memberOrg).eq("user_id", input.userId),
      });
    } else if (current.role !== role) {
      const res = await updateMemberRole(memberOrg, callerId, input.userId, role);
      if (res.kind === "would_remove_last_admin") {
        throw new Refused("This is the institute's only admin. Make someone else admin first.");
      }
      if (res.kind === "cannot_change_own_role") throw new Refused("You can't change your own role here.");
      if (res.kind !== "ok") throw new Error(res.kind === "error" ? res.message : res.kind);
      undo.push({ step: "role", run: () => setRole(current.role) });
    }

    // An admin sees every branch, so an admin's old assignments are left as they are.
    if (isTeacher) {
      // The box lists active branches only; an archived one they hold is kept, not dropped unseen.
      const kept = (current?.branches ?? []).filter((b) => b.archived).map((b) => b.id);
      const res = await setMemberBranches(memberOrg, input.userId, [...wanted, ...kept]);
      if (res.kind === "error") throw new Error(res.message);
    }
    return { ok: true, role };
  } catch (e) {
    for (const u of undo.reverse()) {
      const { error } = await u.run();
      if (error) console.error(`assignStaffRole undo (${u.step}):`, error.message);
    }
    if (e instanceof Refused) return { ok: false, error: e.message };
    console.error("assignStaffRole:", e instanceof Error ? e.message : e);
    return { ok: false, error: "Could not save the role. Nothing was changed. Please try again." };
  }
}
