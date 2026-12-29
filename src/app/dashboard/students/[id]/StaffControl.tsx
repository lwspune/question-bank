"use client";

/**
 * "Institute role": make this account a teacher or admin of an institute, with
 * branches, in one box. No email or password: the account keeps its own login.
 * Rules are shared with the server (lib/members/staffRoleRules).
 */
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Pencil, UserMinus, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { MemberRole } from "@/lib/members/admin";
import { staffRoleProblem, type StaffOrgOption, type StaffRole } from "@/lib/members/staffRoleRules";
import { assignStaffRoleAction, removeStaffRoleAction } from "./staffActions";

const NEW_ORG = "__new__";
const selectClass =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60";

const roleWord = (r: MemberRole) => (r === "ADMIN" ? "Admin" : "Teacher");

export default function StaffControl({
  userId,
  name,
  current,
  orgs,
}: {
  userId: string;
  name: string;
  current: StaffRole | null;
  orgs: StaffOrgOption[];
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);
  const [removeOpen, setRemoveOpen] = useState(false);

  const [orgChoice, setOrgChoice] = useState("");
  const [newOrgName, setNewOrgName] = useState("");
  const [role, setRole] = useState<MemberRole>("TEACHER");
  const [branchIds, setBranchIds] = useState<string[]>([]);
  const [newBranchName, setNewBranchName] = useState("");

  function openBox() {
    setOrgChoice(current?.orgId ?? "");
    setNewOrgName("");
    setRole(current?.role ?? "TEACHER");
    setBranchIds((current?.branches ?? []).filter((b) => !b.archived).map((b) => b.id));
    setNewBranchName("");
    setOpen(true);
  }

  const isNewOrg = orgChoice === NEW_ORG;
  const org = orgs.find((o) => o.id === orgChoice);
  const branches = org?.branches ?? [];
  // An institute with no admin makes its teacher the admin (lib/members/admin).
  const becomesAdmin = role === "TEACHER" && (isNewOrg || org?.hasAdmin === false);
  const orgId = isNewOrg || !orgChoice ? null : orgChoice;
  const problem = staffRoleProblem({
    orgId,
    newOrgName: isNewOrg ? newOrgName : "",
    role,
    activeBranches: branches.length,
    pickedBranches: branchIds.length,
    newBranchName,
  });

  async function onSave(e: React.FormEvent) {
    e.preventDefault();
    if (problem) return;
    setBusy(true);
    const res = await assignStaffRoleAction({
      userId,
      orgId,
      newOrgName: isNewOrg ? newOrgName : "",
      role,
      branchIds,
      newBranchName,
    }).catch(() => ({ ok: false as const, error: "Could not reach the server. Reload to see what was saved." }));
    setBusy(false);
    if (!res.ok) return void toast.error(res.error);
    toast.success(current ? `Role updated for ${name}.` : `${name} is now ${res.role === "ADMIN" ? "an admin" : "a teacher"}.`);
    setOpen(false);
    router.refresh();
  }

  async function onRemove() {
    if (!current) return;
    setBusy(true);
    const res = await removeStaffRoleAction({ userId, orgId: current.orgId }).catch(() => ({
      ok: false as const,
      error: "Could not reach the server. Reload to see what was saved.",
    }));
    setBusy(false);
    if (!res.ok) return void toast.error(res.error);
    toast.success(`${name} is a student account again.`);
    setRemoveOpen(false);
    router.refresh();
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm">
        {current ? (
          <>
            <span className="font-medium">{roleWord(current.role)}</span> at{" "}
            <span className="font-medium">{current.orgName}</span>
            <span className="block text-xs text-muted-foreground">
              {current.role === "ADMIN"
                ? "Sees every branch"
                : current.branches.length > 0
                  ? `Branches: ${current.branches.map((b) => (b.archived ? `${b.name} (archived)` : b.name)).join(", ")}`
                  : "No branch yet, so they can't make batches"}
            </span>
          </>
        ) : (
          <span className="text-muted-foreground">Student account, no institute role.</span>
        )}
      </p>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant={current ? "outline" : "brand"} onClick={openBox} disabled={busy}>
          {current ? <Pencil className="h-4 w-4" aria-hidden /> : <UserPlus className="h-4 w-4" aria-hidden />}
          {current ? "Change" : "Make teacher"}
        </Button>
        {current && (
          <Button size="sm" variant="outline" onClick={() => setRemoveOpen(true)} disabled={busy}>
            <UserMinus className="h-4 w-4" aria-hidden />
            Remove
          </Button>
        )}
      </div>

      <Dialog open={open} onOpenChange={(v) => !busy && setOpen(v)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <form onSubmit={onSave} className="space-y-4">
            <DialogHeader>
              <DialogTitle>{current ? `Change role for ${name}` : `Make ${name} a teacher`}</DialogTitle>
              <DialogDescription>
                They keep their own login. Staff get free Word downloads with no watermark, slides and the paper
                builder. Their institute&apos;s admin can reset their password.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-1.5">
              <Label htmlFor="sc-org">Institute</Label>
              <select
                id="sc-org"
                className={selectClass}
                value={orgChoice}
                onChange={(e) => {
                  setOrgChoice(e.target.value);
                  setBranchIds([]);
                }}
                disabled={busy || !!current}
                aria-describedby={current ? "sc-org-help" : undefined}
              >
                <option value="">Choose an institute</option>
                {orgs.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.name}
                  </option>
                ))}
                <option value={NEW_ORG}>Add a new institute</option>
              </select>
              {current && (
                <p id="sc-org-help" className="text-xs text-muted-foreground">
                  To move them to another institute, remove this role first.
                </p>
              )}
            </div>
            {isNewOrg && (
              <div className="space-y-1.5">
                <Label htmlFor="sc-new-org">New institute name</Label>
                <Input id="sc-new-org" value={newOrgName} onChange={(e) => setNewOrgName(e.target.value)} maxLength={120} disabled={busy} autoComplete="off" />
              </div>
            )}

            <div className="space-y-1.5">
              <Label htmlFor="sc-role">Role</Label>
              <select id="sc-role" className={selectClass} value={role} onChange={(e) => setRole(e.target.value as MemberRole)} disabled={busy}>
                <option value="TEACHER">Teacher: builds papers for their branches</option>
                <option value="ADMIN">Admin: manages the whole institute</option>
              </select>
              {becomesAdmin && (
                <p className="text-xs text-muted-foreground">
                  This institute has no admin, so they will be its admin.
                </p>
              )}
            </div>

            {role === "TEACHER" && orgChoice && (
              <fieldset className="space-y-2" disabled={busy}>
                <legend className="text-sm font-medium">Branches</legend>
                {branches.map((b) => (
                  <label key={b.id} className="flex min-h-9 items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      className="h-4 w-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      checked={branchIds.includes(b.id)}
                      onChange={(e) =>
                        setBranchIds((prev) => (e.target.checked ? [...prev, b.id] : prev.filter((x) => x !== b.id)))
                      }
                    />
                    {b.name}
                  </label>
                ))}
                <Label htmlFor="sc-new-branch" className="text-xs text-muted-foreground">
                  {branches.length > 0 ? "Or add a new branch" : "This institute has no branch. Add one (optional)"}
                </Label>
                <Input id="sc-new-branch" value={newBranchName} onChange={(e) => setNewBranchName(e.target.value)} maxLength={80} autoComplete="off" />
              </fieldset>
            )}

            {problem && (
              <p id="sc-problem" className="text-xs text-muted-foreground">
                {problem}
              </p>
            )}
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setOpen(false)} disabled={busy}>
                Cancel
              </Button>
              <Button type="submit" variant="brand" disabled={busy || !!problem} aria-describedby={problem ? "sc-problem" : undefined}>
                {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
                {current ? "Save" : role === "ADMIN" ? "Make admin" : "Make teacher"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={removeOpen} onOpenChange={(v) => !busy && setRemoveOpen(v)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Remove institute role?</DialogTitle>
            <DialogDescription>
              {name} loses staff access at {current?.orgName} straight away and becomes a student account again. Papers
              they made stay with the institute.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setRemoveOpen(false)} disabled={busy}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={onRemove} disabled={busy}>
              {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
              Remove role
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
