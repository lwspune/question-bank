import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import { getSessionMember } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { listBatches } from "@/lib/batches/admin";
import { splitBatches } from "@/lib/batches/validate";
import { listPapers } from "@/lib/papers/admin";
import { listExams } from "@/lib/questions/taxonomy";
import { examsForSite } from "@/lib/sites/nicheExams";
import { isUuid } from "@/lib/homework/core";
import NewHomework from "./NewHomework";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Set homework", robots: { index: false } };

type Search = { batch?: string; paper?: string; from?: string };

/** Set homework: questions, batches, a due date. ?batch= and ?paper= come from
 *  a batch's page and a saved paper; ?from=cart from the question bank. */
export default async function NewHomeworkPage(props: { searchParams: Promise<Search> }) {
  const search = await props.searchParams;
  const member = await getSessionMember();
  if (!member) redirect("/login?next=/dashboard/homework/new");

  const db = createSupabaseServerClient();
  const [batches, papers, exams] = await Promise.all([listBatches(db), listPapers(db), listExams()]);
  const active = splitBatches(batches).active;
  const batch = active.find((b) => b.id === search.batch) ?? (active.length === 1 ? active[0] : undefined);

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
        <div>
          <Link
            prefetch={false}
            href="/dashboard/homework"
            className="inline-flex items-center gap-1 rounded text-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden />
            Homework
          </Link>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">Set homework</h1>
        </div>
        <NewHomework
          batches={active.map((b) => ({ id: b.id, name: b.name }))}
          papers={papers.filter((p) => p.questionCount > 0).map((p) => ({ id: p.id, title: p.title, count: p.questionCount }))}
          exams={examsForSite(exams, false)}
          batchId={batch?.id ?? null}
          batchExamId={batch?.examId ?? null}
          paperId={isUuid(search.paper) ? search.paper : null}
          fromCart={search.from === "cart"}
        />
      </main>
    </>
  );
}
