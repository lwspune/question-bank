/** The "Make teacher" box's rules, shared by the box and the server (lib/members/staffRoleRules). */
import { describe, it, expect } from "vitest";
import { staffRoleProblem } from "@/lib/members/staffRoleRules";

const base = { role: "TEACHER" as const, orgId: "o1", newOrgName: "", activeBranches: 2, pickedBranches: 1, newBranchName: "" };

describe("staffRoleProblem", () => {
  it("passes a teacher with an institute and a branch", () => {
    expect(staffRoleProblem(base)).toBeNull();
  });
  it("needs an institute, picked or new", () => {
    expect(staffRoleProblem({ ...base, orgId: null })).toMatch(/institute/i);
    expect(staffRoleProblem({ ...base, orgId: null, newOrgName: "  " })).toMatch(/institute/i);
    expect(staffRoleProblem({ ...base, orgId: null, newOrgName: "ABC", activeBranches: 0, pickedBranches: 0 })).toBeNull();
  });
  it("needs a branch for a teacher only where the institute has branches", () => {
    expect(staffRoleProblem({ ...base, pickedBranches: 0 })).toMatch(/branch/i);
    expect(staffRoleProblem({ ...base, pickedBranches: 0, newBranchName: "FC Road" })).toBeNull();
    expect(staffRoleProblem({ ...base, pickedBranches: 0, activeBranches: 0 })).toBeNull();
  });
  it("never needs a branch for an admin, who sees them all", () => {
    expect(staffRoleProblem({ ...base, role: "ADMIN", pickedBranches: 0 })).toBeNull();
  });
  it("refuses an over-long new branch name", () => {
    expect(staffRoleProblem({ ...base, newBranchName: "x".repeat(81) })).toMatch(/too long/i);
  });
});
