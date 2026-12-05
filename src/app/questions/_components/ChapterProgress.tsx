"use client";

import { useMyChapterAnswers } from "@/lib/pyqs/useMyChapterAnswers";
import ChapterResultBar, { ChapterResultLegend } from "@/components/pyqs/ChapterResultBar";

/**
 * "34 of 120 done · 71% right" on a PYQs chapter page (2026-12-04), for a
 * signed-in student who has answered something here. % right counts only
 * the answers with a pick (migration 0313's rule: a written or numeric
 * reveal has no right or wrong). Read after load (useMyChapterAnswers, shared
 * with the topics), so the page stays one cached copy; nothing shows until
 * then, and nothing for anyone else. The bar is the exam page's (right ·
 * wrong · seen · not done, 2026-12-05), so the two pages tell the same story.
 */
export default function ChapterProgress({
  chapterId,
  kind,
  total,
}: {
  chapterId: string;
  kind: "pyq" | "practice";
  total: number;
}) {
  const answers = useMyChapterAnswers(chapterId, kind);
  if (!answers || answers.length === 0) return null;
  const done = Math.min(answers.length, total);
  const graded = answers.filter((a) => a.isRight !== null);
  const right = graded.filter((a) => a.isRight).length;
  return (
    <div className="mt-4 rounded-lg border bg-card px-4 py-3">
      <p className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
        <span className="font-semibold">Your progress</span>
        <span className="text-muted-foreground">
          {done} of {total} done
          {graded.length > 0 && ` · ${Math.round((100 * right) / graded.length)}% right`}
        </span>
      </p>
      <ChapterResultBar className="mt-2" count={total} answered={answers.length} graded={graded.length} right={right} />
      <ChapterResultLegend className="mt-2" />
    </div>
  );
}
