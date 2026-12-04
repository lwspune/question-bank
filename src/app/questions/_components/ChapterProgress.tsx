"use client";

import { useMyChapterAnswers } from "@/lib/pyqs/useMyChapterAnswers";

/**
 * "34 of 120 done · 71% right" on a PYQs chapter page (2026-12-04), for a
 * signed-in student who has answered something here. % right counts only
 * the answers with a pick (migration 0313's rule: a written or numeric
 * reveal has no right or wrong). Read after load (useMyChapterAnswers, shared
 * with the topics), so the page stays one cached copy; nothing shows until
 * then, and nothing for anyone else.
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
  const pct = Math.min(100, Math.max(2, Math.round((done / Math.max(1, total)) * 100)));
  return (
    <div className="mt-4 rounded-lg border bg-card px-4 py-3">
      <p className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
        <span className="font-semibold">Your progress</span>
        <span className="text-muted-foreground">
          {done} of {total} done
          {graded.length > 0 && ` · ${Math.round((100 * right) / graded.length)}% right`}
        </span>
      </p>
      <div
        className="mt-2 h-2 rounded-full bg-muted"
        role="progressbar"
        aria-label="Questions done in this chapter"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={done}
      >
        <div className="h-2 rounded-full bg-brand" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
