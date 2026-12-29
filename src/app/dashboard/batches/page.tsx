import { redirect } from "next/navigation";
import { getSessionMember } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import AppHeader from "@/components/AppHeader";
import { listBatches } from "@/lib/batches/admin";
import { splitBatches } from "@/lib/batches/validate";
import { listBranches } from "@/lib/branches/admin";
import { splitBranches } from "@/lib/branches/validate";
import BatchesClient from "./BatchesClient";
import BackToDashboard from "@/app/dashboard/BackToDashboard";

export const dynamic = "force-dynamic";

export default async function BatchesPage() {
  const member = await getSessionMember();
  // Org tool — any org member (ADMIN or TEACHER) can manage cohort batches.
  if (!member) redirect("/login");

  const client = createSupabaseServerClient();
  const isAdmin = member.role === "ADMIN";
  const { active, archived } = splitBatches(await listBatches(client));
  const { active: allBranches } = splitBranches(await listBranches(client));
  const { data: exams } = await client.from("exams").select("id, name").order("name");

  // The branch picker shows only branches the caller can file a batch under:
  // an admin gets all org branches; a teacher only the ones they're assigned to
  // (RLS would reject an insert under an unassigned branch — filter it out up front).
  let branches = allBranches;
  if (!isAdmin) {
    const { data: mine } = await client
      .from("branch_members")
      .select("branch_id")
      .eq("user_id", member.user.id);
    const myIds = new Set((mine ?? []).map((r) => r.branch_id as string));
    branches = allBranches.filter((b) => myIds.has(b.id));
  }

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
        <BackToDashboard />
        <BatchesClient
          active={active}
          archived={archived}
          branches={branches.map((b) => ({ id: b.id, name: b.name }))}
          canAddBranch={isAdmin}
          exams={(exams ?? []) as { id: string; name: string }[]}
        />
      </main>
    </>
  );
}
