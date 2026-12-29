/**
 * The rules of the "Make teacher" box on a student's profile page. Pure and
 * client-safe: the box and the server (staffRole.ts) both call it, so a button
 * the server would refuse is never offered.
 */
import { MAX_NAME } from "@/lib/branches/validate";
import type { MemberRole } from "./admin";

/** An institute with its active branches, as the box lists them. */
export type StaffOrgOption = {
  id: string;
  name: string;
  /** False = whoever is added next becomes its admin, whatever role is picked. */
  hasAdmin: boolean;
  branches: { id: string; name: string }[];
};

/** Where an account is staff now, or null for a student. */
export type StaffRole = {
  orgId: string;
  orgName: string;
  role: MemberRole;
  branches: { id: string; name: string; archived: boolean }[];
};

export type StaffRoleDraft = {
  /** Null = add a new institute called `newOrgName`. */
  orgId: string | null;
  newOrgName: string;
  role: MemberRole;
  /** How many active branches the institute has, and how many are ticked. */
  activeBranches: number;
  pickedBranches: number;
  newBranchName: string;
};

/** What is wrong with the draft, in words for the owner, or null when it can be saved. */
export function staffRoleProblem(d: StaffRoleDraft): string | null {
  if (!d.orgId && !d.newOrgName.trim()) return "Choose an institute, or name a new one.";
  // An admin sees every branch, so branches are a teacher's question only.
  if (d.role === "ADMIN") return null;
  const newBranch = d.newBranchName.trim();
  if (newBranch.length > MAX_NAME) return `Branch name is too long (max ${MAX_NAME}).`;
  if (d.activeBranches > 0 && d.pickedBranches === 0 && !newBranch) {
    return "Choose at least one branch for this teacher.";
  }
  return null;
}
