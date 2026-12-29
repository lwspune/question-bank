import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Check, ChevronLeft } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import BlockText from "@/components/math/BlockText";
import KatexRenderer from "@/components/math/KatexRenderer";
import { getSessionMember } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { publicImageUrl } from "@/lib/storage/imageUrl";
import { formatNumericKey } from "@/lib/questions/formatKey";
import { isUuid, marksText, type StudentProgress } from "@/lib/homework/core";
import { dueDateText, mixText } from "@/lib/homework/view";
import { loadAssignmentReport, type MissedView } from "@/lib/homework/service";
import { safeSnippet } from "@/lib/text/safeSnippet";
import { cn } from "@/lib/utils";
import HomeworkControls from "./HomeworkControls";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Homework", robots: { index: false } };

const STATE_WORD = { draft: "Draft, students cannot see it", open: "Open", closed: "Closed" } as const;

/**
 * One homework (or a mock set for a batch): who has handed in and their marks,
 * in name order, then the questions the class got wrong. RLS decides whose it
 * is: another branch's teacher gets a 404.
 */
export default async function HomeworkReportPage(props: { params: Promise<{ id: string }> }) {
  const { id } = await props.params;
  const member = await getSessionMember();
  if (!member) redirect(`/login?next=/dashboard/homework/${id}`);
  if (!isUuid(id)) notFound();
  const report = await loadAssignmentReport(createSupabaseServerClient(), createSupabaseAdminClient(), id);
  if (!report) notFound();

  const handedIn = report.students.filter((s) => s.status === "handed-in").length;

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
        <header>
          <Link
            prefetch={false}
            href="/dashboard/homework"
            className="inline-flex items-center gap-1 rounded text-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden />
            Homework
          </Link>
          <h1 className="mt-2 break-words text-2xl font-semibold tracking-tight">{report.title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            <Link
              prefetch={false}
              href={`/dashboard/batches/${report.batchId}/roster`}
              className="font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {report.batchName}
            </Link>
            {` · Due ${dueDateText(report.dueAt)} · ${STATE_WORD[report.state]}`}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {report.homework
              ? mixText({ marked: report.questions - report.written, written: report.written })
              : `Mock test, ${report.questions} questions`}
          </p>
          {report.note && <p className="mt-1 text-sm">Your note: {report.note}</p>}
          <div className="mt-4">
            <HomeworkControls id={report.id} state={report.state} dueAt={report.dueAt} homework={report.homework} />
          </div>
        </header>

        <section aria-labelledby="hw-students">
          <h2 id="hw-students" className="text-base font-semibold">
            {report.students.length === 0 ? "Students" : `${handedIn} of ${report.students.length} handed in`}
          </h2>
          {report.students.length === 0 ? (
            <p className="mt-2 rounded-lg border border-dashed bg-card p-6 text-sm text-muted-foreground">
              Nobody has joined this batch yet. Share its join link from the batch&apos;s page.
            </p>
          ) : (
            <ul className="mt-2 divide-y rounded-lg border bg-card">
              {report.students.map((s) => (
                <StudentRow key={s.userId} s={s} closed={report.state === "closed"} />
              ))}
            </ul>
          )}
        </section>

        {report.missed.length > 0 && (
          <section aria-labelledby="hw-missed">
            <h2 id="hw-missed" className="text-base font-semibold">
              Questions to go over in class
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">Most wrong answers first.</p>
            <ul className="mt-2 divide-y rounded-lg border bg-card">
              {report.missed.map((m) => (
                <MissedRow key={m.questionId} m={m} />
              ))}
            </ul>
          </section>
        )}
      </main>
    </>
  );
}

function StudentRow({ s, closed }: { s: StudentProgress; closed: boolean }) {
  const status =
    s.status === "handed-in"
      ? `Handed in ${dueDateText(s.submittedAt!)}${s.late ? ", late" : ""}`
      : s.status === "started"
        ? "Started, not handed in"
        : closed
          ? "Not done"
          : "Not started";
  return (
    <li className="flex items-center gap-3 px-4 py-3">
      <div className="min-w-0 flex-1">
        <Link
          prefetch={false}
          href={`/dashboard/students/${s.userId}/performance`}
          className="block truncate font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={`${s.label}: see their progress`}
        >
          {s.label}
        </Link>
        <p className={cn("text-sm", s.late ? "text-amber-700 dark:text-amber-400" : "text-muted-foreground")}>{status}</p>
      </div>
      {s.status === "handed-in" && s.score !== null && s.maxScore !== null && (
        <p className="shrink-0 text-sm font-medium tabular-nums">{marksText(s.score, s.maxScore)}</p>
      )}
    </li>
  );
}

function MissedRow({ m }: { m: MissedView }) {
  const c = m.content;
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  return (
    <li className="p-4">
      <p className="text-sm">
        <span className="font-medium">Question {m.position}</span>
        <span className="text-muted-foreground">
          {` · ${m.wrong} of ${m.of} got it wrong`}
          {m.blank > 0 && ` · ${m.blank} left it`}
        </span>
      </p>
      <details className="mt-2">
        <summary className="cursor-pointer rounded py-1 font-serif text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <KatexRenderer text={safeSnippet(c.text, 140)} />
        </summary>
        <div className="mt-3 space-y-3 overflow-x-auto font-serif text-sm leading-relaxed">
          {c.context && <BlockText text={c.context} />}
          <BlockText text={c.text} />
          {c.imageUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={publicImageUrl(base, c.imageUrl)} alt={`Figure for question ${m.position}`} className="max-h-72 rounded border bg-white" />
          )}
          {c.options.length > 0 && (
            <ul className="space-y-1">
              {c.options.map((o) => (
                <li key={o.label} className={cn("flex items-start gap-2", o.isCorrect && "font-medium text-result-right")}>
                  <span className="shrink-0">{o.label}.</span>
                  <span className="min-w-0">
                    <KatexRenderer text={o.text} />
                    {o.imageUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={publicImageUrl(base, o.imageUrl)} alt={`Option ${o.label}`} className="mt-1 max-h-32 rounded border bg-white" />
                    )}
                  </span>
                  {o.isCorrect && <Check className="mt-0.5 h-4 w-4 shrink-0" aria-label="Right answer" />}
                </li>
              ))}
            </ul>
          )}
          {c.format === "numeric" && c.numericAnswer !== null && (
            <p className="font-medium text-result-right">Answer: {formatNumericKey(c.numericAnswer, c.key?.kind === "numeric" ? (c.key.max ?? null) : null)}</p>
          )}
          {c.solution && (
            <div className="border-t pt-3">
              <BlockText text={c.solution} solution />
            </div>
          )}
        </div>
      </details>
    </li>
  );
}
