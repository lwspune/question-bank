import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import TeacherHeader from "@/components/header/TeacherHeader";
import TeacherFooter from "@/components/footer/TeacherFooter";
import TeacherDownload from "@/components/teacher/TeacherDownload";
import { Button } from "@/components/ui/button";
import QuestionList from "@/app/browse/QuestionList";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { queryQuestionsByIds } from "@/lib/questions/query";
import { paperKey } from "@/lib/export/freePaper";
import { sessionPaperFree } from "@/lib/export/freeDownloadSession";
import { teacherAuthNext } from "@/lib/sites/teacher";
import { getPaper } from "@/lib/teacher/papers";
import { getTeacherViewer } from "@/lib/teacher/viewer";
import PaperRowActions from "../PaperRowActions";
import RenamePaper from "./RenamePaper";

/**
 * One saved paper on the teacher site (/papers/<id>, TEACHER_SITE_SPEC.md
 * Phase 2): its questions in the paper's order, rename, download, change its
 * questions in the builder, delete. Read with the teacher's own session, so
 * another teacher's paper is "not found".
 */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Saved paper",
  robots: { index: false, follow: false },
};

export default async function TeacherPaperPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const viewer = await getTeacherViewer();
  if (!viewer.identity.isSignedIn) {
    return (
      <>
        <TeacherHeader />
        <main className="mx-auto max-w-3xl px-4 pb-16 pt-8 text-sm sm:px-6">
          <p>Sign in with your teacher account to open this paper.</p>
          <Button asChild className="mt-4">
            <Link href={`/login?next=${encodeURIComponent(teacherAuthNext(`/papers/${id}`))}`}>Sign in</Link>
          </Button>
        </main>
        <TeacherFooter />
      </>
    );
  }
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const supabase = createSupabaseServerClient();
  const paper = await getPaper(supabase, id);
  if (!paper) notFound();

  const [rows, freeLeft] = await Promise.all([
    paper.questionIds.length > 0 ? queryQuestionsByIds(supabase, paper.questionIds) : Promise.resolve([]),
    viewer.hasPlan ? Promise.resolve(false) : sessionPaperFree(paperKey({ questionIds: paper.questionIds })),
  ]);
  // The paper's own order (the read returns them in any order).
  const byId = new Map(rows.map((q) => [q.id, q]));
  const questions = paper.questionIds.flatMap((qid) => byId.get(qid) ?? []);
  const missing = paper.questionIds.length - questions.length;

  return (
    <>
      <TeacherHeader />
      <main className="mx-auto max-w-4xl px-4 pb-16 pt-6 sm:px-6">
        <Link
          href="/papers"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          My papers
        </Link>
        <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
          <RenamePaper id={paper.id} title={paper.title} />
          <div className="flex flex-wrap gap-2">
            <TeacherDownload
              source={{ questionIds: paper.questionIds }}
              count={questions.length}
              access={{ signedIn: true, hasPlan: viewer.hasPlan, freeLeft }}
              defaultTitle={paper.title}
              returnTo={`/papers/${paper.id}`}
            />
            <PaperRowActions paper={paper} afterDelete="list" />
          </div>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          {questions.length} question{questions.length === 1 ? "" : "s"}
          {missing > 0 && ` (${missing} no longer in the bank, left out of downloads)`}
        </p>

        {questions.length === 0 ? (
          <p className="mt-6 rounded-xl border bg-card p-6 text-sm">
            This paper has no questions yet. Tap Edit questions to pick some.
          </p>
        ) : (
          <div className="mt-6">
            <QuestionList
              questions={questions}
              pageOffset={0}
              canEdit={false}
              supabaseUrl={process.env.NEXT_PUBLIC_SUPABASE_URL!}
              includeExam
              teacherSite
              hideCart
            />
          </div>
        )}
      </main>
      <TeacherFooter />
    </>
  );
}
