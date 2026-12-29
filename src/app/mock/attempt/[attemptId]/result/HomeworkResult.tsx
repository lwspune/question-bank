import Link from "next/link";
import AppHeader from "@/components/AppHeader";
import AttemptReviewList from "@/app/mock/_components/AttemptReviewList";
import { Button } from "@/components/ui/button";
import { QuestionLangDefaultProvider } from "@/lib/i18n/QuestionLangDefault";
import { examDefaultLang, getExamByName } from "@/lib/exam/examContext";
import { drillHref } from "@/lib/drill/from";
import { marksText } from "@/lib/homework/core";
import type { AttemptReview } from "@/lib/mocks/service";
import ReviewFilterShell from "./ReviewFilterShell";

/**
 * The result of homework a teacher set (migration 0396): the marks, then every
 * question with its answer. None of the mock result's asks (mobile number,
 * rating, share, notifications): a student opens this because their teacher
 * asked them to.
 */
export default function HomeworkResult({ attemptId, review }: { attemptId: string; review: AttemptReview }) {
  const { summary, mock, items } = review;
  const written = items.filter((i) => i.format === "written").length;
  const facts = [
    ...(summary.maxScore > 0
      ? [`${summary.correct} right`, `${summary.wrong} wrong`, `${summary.skipped} not answered`]
      : []),
    ...(written > 0 ? [`${written} written, not marked`] : []),
  ];
  const list = (
    <QuestionLangDefaultProvider value={examDefaultLang(getExamByName(mock.examName))}>
      <AttemptReviewList items={items} supabaseUrl={process.env.NEXT_PUBLIC_SUPABASE_URL!} />
    </QuestionLangDefaultProvider>
  );
  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-bold tracking-tight">{mock.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">Homework handed in. Your teacher can see it.</p>

        <section className="mt-6 rounded-xl border bg-card p-4 sm:p-6" aria-label="Your marks">
          <p className="text-3xl font-bold tabular-nums">{marksText(summary.score, summary.maxScore)}</p>
          <p className="mt-1 text-sm text-muted-foreground">{facts.join(" · ")}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {summary.wrong > 0 && (
              <Button asChild variant="brand" className="h-11">
                <Link href={drillHref("result", attemptId)} prefetch={false}>
                  Fix your mistakes
                </Link>
              </Button>
            )}
            <Button asChild variant="outline" className="h-11">
              <Link href="/me/homework">All homework</Link>
            </Button>
          </div>
        </section>

        <h2 className="mt-8 text-lg font-semibold">Questions and answers</h2>
        {written > 0 ? (
          list
        ) : (
          <ReviewFilterShell items={items.map((i) => ({ position: i.position, verdict: i.verdict, partial: i.partial }))}>
            {list}
          </ReviewFilterShell>
        )}
      </main>
    </>
  );
}
