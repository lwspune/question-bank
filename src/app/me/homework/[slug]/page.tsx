import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { listMyAssignments } from "@/lib/assignments/service";
import { getTakeableMockBySlug } from "@/lib/mocks/query";
import { isHomeworkSlug, questionMix } from "@/lib/homework/core";
import { dueDateText, mixText } from "@/lib/homework/view";
import StartHomework from "./StartHomework";

/** One homework before it is started: what it is, when it is due, one button. */
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Homework", robots: { index: false } };

export default async function HomeworkStartPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  if (!isHomeworkSlug(slug)) notFound();
  const user = await getSessionUser();
  if (!user) redirect(`/login?next=/me/homework/${slug}`);
  const [mine, test] = await Promise.all([
    listMyAssignments(user.id),
    getTakeableMockBySlug(createSupabaseServerClient(), slug),
  ]);
  const a = mine.find((x) => x.mockSlug === slug);
  if (a?.result) redirect(`/mock/attempt/${a.result.attemptId}/result`);
  if (!a || !test) notFound();

  const written = test.questions.filter((q) => q.written).length;
  const mix = questionMix(test.questions.map((q) => (q.written ? "subjective" : "mcq")));

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <Link
          prefetch={false}
          href="/me/homework"
          className="inline-flex items-center gap-1 rounded text-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden />
          From your teacher
        </Link>
        <section className="mt-3 rounded-lg border bg-card p-6">
          <h1 className="break-words text-xl font-semibold">{a.mockTitle}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {a.batchName} · Due {dueDateText(a.dueAt)}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">{mixText(mix)}</p>
          {a.note && <p className="mt-4 text-sm">{a.note}</p>}
          {a.closed ? (
            <p className="mt-4 text-sm font-medium">Your teacher has closed this homework.</p>
          ) : (
            <>
              <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                <li>No clock. Stop and come back whenever you like: your answers are saved.</li>
                <li>You hand it in once. Then you see your marks and every answer.</li>
                {written > 0 && <li>Do the written questions in your notebook. Their model answers show after you hand in.</li>}
              </ul>
              <div className="mt-6">
                <StartHomework slug={slug} started={a.started} />
              </div>
            </>
          )}
        </section>
      </main>
    </>
  );
}
