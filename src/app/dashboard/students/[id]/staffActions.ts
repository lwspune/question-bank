"use server";

/**
 * Role + institute + branches for one account, from its profile page.
 * Superadmin only: the helpers behind these use the service-role client.
 */
import { revalidatePath } from "next/cache";
import { HttpError, requireSuperadmin } from "@/lib/auth";
import { removeMember } from "@/lib/members/admin";
import { assignStaffRole, type AssignStaffRoleInput, type StaffRoleResult } from "@/lib/members/staffRole";

/** The superadmin's id, or the refusal to hand back. */
async function gate(): Promise<{ id: string } | { ok: false; error: string }> {
  try {
    return { id: (await requireSuperadmin()).id };
  } catch (e) {
    if (e instanceof HttpError) return { ok: false, error: "Only the platform admin can change roles." };
    console.error("staff role gate:", e instanceof Error ? e.message : e);
    return { ok: false, error: "Not authorized." };
  }
}

function refresh(userId: string) {
  revalidatePath("/dashboard/students");
  revalidatePath(`/dashboard/students/${userId}`);
  revalidatePath("/superadmin/orgs", "layout");
}

export async function assignStaffRoleAction(input: AssignStaffRoleInput): Promise<StaffRoleResult> {
  const caller = await gate();
  if ("ok" in caller) return caller;
  const res = await assignStaffRole(input, caller.id);
  if (res.ok) refresh(input.userId);
  return res;
}

export async function removeStaffRoleAction(input: { userId: string; orgId: string }): Promise<StaffRoleResult> {
  const caller = await gate();
  if ("ok" in caller) return caller;
  const res = await removeMember(input.orgId, caller.id, input.userId);
  switch (res.kind) {
    case "ok":
      refresh(input.userId);
      return { ok: true };
    case "not_member":
      return { ok: false, error: "They are no longer staff there. Reload the page." };
    case "would_remove_last_admin":
      return { ok: false, error: "This is the institute's only admin. Make someone else admin first." };
    case "cannot_remove_self":
      return { ok: false, error: "You can't remove your own role." };
    case "error":
      console.error("removeStaffRoleAction:", res.message);
      return { ok: false, error: "Could not remove the role. Please try again." };
  }
}
