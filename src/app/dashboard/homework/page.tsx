import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { NotebookPen, Plus } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import { Button } from "@/components/ui/button";
import BackToDashboard from "@/app/dashboard/BackToDashboard";
import ClassesHeader from "@/components/homework/ClassesHeader";
import SetWorkList from "@/components/homework/SetWorkList";
import { getSessionMember } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { listSetWork } from "@/lib/homework/service";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Homework", robots: { index: false } };

const GROUPS = [
  { state: "open", heading: "Open" },
  { state: "draft", heading: "Drafts, not visible to students" },
  { state: "closed", heading: "Closed" },
] as const;

/** Everything a teacher has set, for the batches RLS lets them see. */
export default async function HomeworkPage() {
  const member = await getSessionMember();
  if (!member) redirect("/login?next=/dashboard/homework");
  const rows = await listSetWork(createSupabaseServerClient());

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
        <BackToDashboard />
        <ClassesHeader active="homework">
          <Button asChild variant="brand">
            <Link href="/dashboard/homework/new">
              <Plus className="h-4 w-4" aria-hidden />
              Set homework
            </Link>
          </Button>
        </ClassesHeader>

        {rows.length === 0 ? (
          <div className="rounded-lg border border-dashed bg-card p-8 text-center">
            <NotebookPen className="mx-auto h-8 w-8 text-muted-foreground/60" aria-hidden />
            <p className="mt-3 font-medium">No homework yet</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Pick questions from the bank, a saved paper or a chapter. Students answer online and you see their marks.
            </p>
          </div>
        ) : (
          GROUPS.map(({ state, heading }) => {
            const group = rows.filter((r) => r.state === state);
            if (group.length === 0) return null;
            return (
              <section key={state} aria-label={heading} className="space-y-2">
                <h2 className="text-sm font-medium text-muted-foreground">{heading}</h2>
                <SetWorkList rows={group} />
              </section>
            );
          })
        )}
      </main>
    </>
  );
}
