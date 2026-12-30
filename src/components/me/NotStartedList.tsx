"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { goPracticeHref } from "@/lib/performance/links";
import { marksLine, questionsLine, type NotStartedChapter, type StartNextFrom } from "@/lib/me/startNext";
import { sendActivity, sendActivityOnce } from "@/lib/activity/clientBeacon";

/** Rows shown before "Show all N". */
const VISIBLE = 3;

/**
 * The Map tab's "Not started" (2026-12-08): every chapter of the subject the
 * line above counts as not started, worth the most first (rankNotStarted), the
 * top three open and the rest behind "Show all N" (a button below the list,
 * as on Home's syllabus card). It replaced the top-three
 * "Not started yet" card, which counted started chapters by another rule and
 * could disagree with the line.
 *
 * Records itself seen and each Start tapped as Home's Start next does, with
 * its page as `from`. Also Home's "Next in Maths" since 2026-12-30.
 */
export default function NotStartedList({
  chapters,
  exam,
  subject,
  title = "Not started",
  place,
  from,
}: {
  chapters: NotStartedChapter[];
  /** The exam by name, as the practice link takes it. */
  exam: string;
  subject: string;
  /** Home names the subject: "Next in Maths" (2026-12-30). */
  title?: string;
  /** Home, for a student with 2+ exams: which exam the subject is of. */
  place?: string;
  /** The page, for the seen and tapped records; omitted in the staff view. */
  from?: StartNextFrom;
}) {
  const [showAll, setShowAll] = useState(false);
  const shown = chapters.length > 0;
  useEffect(() => {
    if (from && shown) sendActivityOnce(`start_next:${from}`, { kind: "surface_viewed", surface: "start_next", from });
  }, [from, shown]);
  if (!shown) return null;

  const weighted = chapters.some((c) => c.weight);
  const hidden = Math.max(0, chapters.length - VISIBLE);
  const rows = showAll ? chapters : chapters.slice(0, VISIBLE);
  const row = (c: NotStartedChapter) => (
    <li key={c.chapterId} className="flex items-center gap-3 py-2.5">
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium">{c.chapter}</p>
        {c.weight ? (
          <>
            <p className="mt-0.5 text-sm font-semibold tabular-nums text-brand-accent">{marksLine(c.weight)}</p>
            <p className="text-xs tabular-nums text-muted-foreground">{questionsLine(c.weight)}</p>
          </>
        ) : (
          <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
            {c.questionCount} {c.questionCount === 1 ? "question" : "questions"} to practise
          </p>
        )}
      </div>
      <Link
        href={goPracticeHref(exam, subject, c.chapter)}
        prefetch={false}
        onClick={
          from ? () => sendActivity({ kind: "surface_viewed", surface: "start_next_tap", chapterId: c.chapterId, from }) : undefined
        }
        aria-label={`Start ${c.chapter}`}
        className="inline-flex h-9 shrink-0 items-center justify-center rounded-md border px-4 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        Start
      </Link>
    </li>
  );

  return (
    <section aria-labelledby="not-started-heading" className="rounded-2xl border bg-card p-4 sm:p-5">
      <h2 id="not-started-heading" className="flex items-center gap-2 text-sm font-semibold tracking-tight">
        <Sparkles className="h-4 w-4 text-brand-accent" aria-hidden />
        {title}
      </h2>
      <p className="mt-0.5 text-xs text-muted-foreground">
        {place && `${place} · `}
        {chapters.length} {chapters.length === 1 ? "chapter" : "chapters"}
        {title !== "Not started" && " not started"}
        {weighted ? ", worth the most in a paper first." : "."}
      </p>
      <ul id="not-started-rows" className="mt-2 divide-y">
        {rows.map(row)}
      </ul>
      {hidden > 0 && (
        <button
          type="button"
          aria-expanded={showAll}
          aria-controls="not-started-rows"
          onClick={() => setShowAll((v) => !v)}
          className="mt-1 rounded-md text-sm font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {showAll ? "Show fewer" : `Show all ${chapters.length}`}
        </button>
      )}
    </section>
  );
}
