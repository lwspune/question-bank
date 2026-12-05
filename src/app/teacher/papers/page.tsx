import type { Metadata } from "next";
import Link from "next/link";
import { FilePlus2, Files } from "lucide-react";
import TeacherHeader from "@/components/header/TeacherHeader";
import TeacherFooter from "@/components/footer/TeacherFooter";
import { Button } from "@/components/ui/button";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { teacherAuthNext } from "@/lib/sites/teacher";
import { listPapers, type TeacherPaper } from "@/lib/teacher/papers";
import { getTeacherViewer } from "@/lib/teacher/viewer";
import PaperRowActions from "./PaperRowActions";

/**
 * My papers on the teacher site (createquestionpaper.pyqvault.com/papers,
 * TEACHER_SITE_SPEC.md Phase 2): the teacher's saved papers, newest edit first.
 * Read with their own session (RLS, migration 0321).
 */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "My papers",
  robots: { index: false, follow: false },
};

const DATE = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

export default async function TeacherPapersPage() {
  const viewer = await getTeacherViewer();
  let papers: TeacherPaper[] = [];
  let failed = false;
  if (viewer.isTeacher) {
    try {
      papers = await listPapers(createSupabaseServerClient());
    } catch (e) {
      failed = true;
      console.error("my papers: read failed", e instanceof Error ? e.message : e);
    }
  }

  return (
    <>
      <TeacherHeader />
      <main className="mx-auto max-w-3xl px-4 pb-16 pt-8 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h1 className="text-2xl font-bold tracking-tight">My papers</h1>
          <Button asChild size="sm">
            <Link href="/browse">
              <FilePlus2 className="h-4 w-4" aria-hidden />
              Make a paper
            </Link>
          </Button>
        </div>

        {!viewer.identity.isSignedIn ? (
          <div className="mt-6 rounded-xl border bg-card p-6 text-sm">
            <p>Sign in with your teacher account to see the papers you saved.</p>
            <Button asChild className="mt-4">
              <Link href={`/login?next=${encodeURIComponent(teacherAuthNext("/papers"))}`}>Sign in</Link>
            </Button>
          </div>
        ) : failed ? (
          <p role="alert" className="mt-6 rounded-xl border bg-card p-6 text-sm">
            Your papers could not be loaded. Please refresh the page.
          </p>
        ) : papers.length === 0 ? (
          <div className="mt-6 rounded-xl border bg-card p-8 text-center text-sm">
            <span className="mx-auto mb-3 grid h-10 w-10 place-items-center rounded-full bg-primary/10 text-primary">
              <Files className="h-5 w-5" aria-hidden />
            </span>
            <p className="font-medium">No saved papers yet.</p>
            <p className="mt-1 text-muted-foreground">
              Tick questions on Make a paper, then tap Your paper and Save to My papers.
            </p>
          </div>
        ) : (
          <ul className="mt-6 divide-y rounded-xl border bg-card">
            {papers.map((p) => (
              <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <Link
                    href={`/papers/${p.id}`}
                    className="block truncate font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {p.title}
                  </Link>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {p.questionIds.length} question{p.questionIds.length === 1 ? "" : "s"} · edited{" "}
                    {DATE.format(new Date(p.updatedAt))}
                  </p>
                </div>
                <PaperRowActions paper={{ id: p.id, title: p.title, questionIds: p.questionIds }} />
              </li>
            ))}
          </ul>
        )}
      </main>
      <TeacherFooter />
    </>
  );
}
