import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ChevronLeft, Plus } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import { Button } from "@/components/ui/button";
import SetWorkList from "@/components/homework/SetWorkList";
import { getSessionMember } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { loadRoster } from "@/lib/batches/invitesAdmin";
import { listSetWork } from "@/lib/homework/service";
import { getPublishedMocks } from "@/lib/mocks/query";
import RosterClient from "./RosterClient";
import AssignMock, { type MockChoice } from "./AssignMock";
import ClassroomScriptCard from "./ClassroomScriptCard";

export const dynamic = "force-dynamic";

/**
 * One batch: what is set for it, who joined and how they are doing, and the
 * ways in (link, code, email, logins).
 *
 * SCOPE COMES FROM RLS, not from a check here. The batch is read through the
 * caller's own client, so batches_select_scoped (0057) 404s a teacher looking
 * at another branch's batch — and loadRoster reads enrollments and attempts the
 * same way, so a mistake on this page cannot widen what it shows.
 */
export default async function RosterPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const member = await getSessionMember();
  if (!member) redirect("/login");

  const client = createSupabaseServerClient();
  const { data: batch } = await client
    .from("batches")
    .select("id, name, join_code, join_open, exam_id")
    .eq("id", params.id)
    .maybeSingle<{ id: string; name: string; join_code: string | null; join_open: boolean; exam_id: string | null }>();
  if (!batch) notFound();

  const { students, pendingInvites } = await loadRoster(client, batch.id);

  // What is set for this batch (homework and mocks, ENGAGEMENT_SPEC.md C1),
  // through RLS, and the picker of published mocks with the batch's exam first.
  const [setWork, published, examRow] = await Promise.all([
    listSetWork(client, batch.id),
    getPublishedMocks(client),
    batch.exam_id
      ? client.from("exams").select("name").eq("id", batch.exam_id).maybeSingle<{ name: string }>()
      : Promise.resolve({ data: null }),
  ]);
  const examName = examRow.data?.name ?? null;
  const mocks: MockChoice[] = [...published]
    .sort((a, b) => Number(b.examName === examName) - Number(a.examName === examName))
    .map((m) => ({ id: m.id, title: m.title }));

  const work = (
    <>
      <section aria-labelledby="set-heading" className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="set-heading" className="text-base font-semibold">
            Homework and mocks
          </h2>
          <Button asChild variant={students.length > 0 ? "brand" : "outline"}>
            <Link prefetch={false} href={`/dashboard/homework/new?batch=${batch.id}`}>
              <Plus className="h-4 w-4" aria-hidden />
              Set homework
            </Link>
          </Button>
        </div>
        {setWork.length > 0 && <SetWorkList rows={setWork} showBatch={false} />}
        <AssignMock batchId={batch.id} mocks={mocks} />
      </section>
      {/* Under the work it introduces. Collapsed until a teacher wants it. */}
      <ClassroomScriptCard />
    </>
  );
  const roster = (
    <RosterClient
      batchId={batch.id}
      batchName={batch.name}
      orgName={member.orgName}
      joinCode={batch.join_code}
      joinOpen={batch.join_open}
      students={students}
      pendingInvites={pendingInvites}
    />
  );

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
        <div>
          <Link
            href="/dashboard/batches"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden />
            My classes
          </Link>
          <h1 className="mt-2 break-words text-2xl font-semibold tracking-tight">{batch.name}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {[
              `${students.length} student${students.length === 1 ? "" : "s"}`,
              pendingInvites.length > 0 ? `${pendingInvites.length} invited, no reply` : null,
              examName,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </div>

        {/* An empty batch needs its students first; after that, the work. */}
        {students.length === 0 ? (
          <>
            {roster}
            {work}
          </>
        ) : (
          <>
            {work}
            {roster}
          </>
        )}
      </main>
    </>
  );
}
