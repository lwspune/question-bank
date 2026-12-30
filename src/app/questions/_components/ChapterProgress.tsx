"use client";

import { useMyChapterAnswers } from "@/lib/pyqs/useMyChapterAnswers";
import { ArrowDown } from "lucide-react";
import { resumeTopic } from "@/lib/pyqs/chapterMarks";
import { PYQS_CONTINUE_EVENT } from "@/lib/pyqs/continueTap";
import ChapterResultBar from "@/components/pyqs/ChapterResultBar";

/**
 * "34 of 120 done · 71% right" on a PYQs chapter page (2026-12-04), for a
 * signed-in student who has answered something here. % right counts only
 * the answers with a pick (migration 0313's rule: a written or numeric
 * reveal has no right or wrong). Read after load (useMyChapterAnswers, shared
 * with the topics), so the page stays one cached copy; nothing shows until
 * then, and nothing for anyone else. The bar is the exam page's (right ·
 * wrong · seen · not done, 2026-12-05), so the two pages tell the same story;
 * its colour key is on that page only.
 *
 * Under it, Continue (2026-12-30): the topic the student was last on
 * (resumeTopic). A tap opens it at the next question not done. The page never
 * scrolls by itself, and with every question done there is no line.
 */
export default function ChapterProgress({
  chapterId,
  kind,
  total,
  topics,
}: {
  chapterId: string;
  kind: "pyq" | "practice";
  total: number;
  /** The chapter's topics as the page lists them, all years. */
  topics: { subtopicId: string | null; name: string; count: number }[];
}) {
  const answers = useMyChapterAnswers(chapterId, kind);
  if (!answers || answers.length === 0) return null;
  const done = Math.min(answers.length, total);
  const graded = answers.filter((a) => a.isRight !== null);
  const right = graded.filter((a) => a.isRight).length;
  const resume = resumeTopic(topics, answers);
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
      {resume && (
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event(PYQS_CONTINUE_EVENT))}
          className="-mb-3 mt-3 flex min-h-12 w-full items-center justify-between gap-3 border-t py-2 text-left text-ui font-semibold text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span>
            Continue: {topics[resume.index].name}
            <span className="font-normal text-muted-foreground"> · {resume.left} left</span>
          </span>
          <ArrowDown className="h-4 w-4 shrink-0" aria-hidden />
        </button>
      )}
    </div>
  );
}
