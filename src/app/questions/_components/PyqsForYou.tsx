"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, History, RotateCcw, Sparkles, Target } from "lucide-react";
import { buildForYou, type ForYouChapter } from "@/lib/pyqs/forYou";
import { LAST_PYQ_CHAPTER_KEY, parseLastChapters } from "@/lib/pyqs/lastChapter";
import { chapterWeightLines } from "@/lib/pyqs/examChapters";
import { useMyPyqProgress } from "@/lib/pyqs/useMyPyqProgress";
import { usePulse } from "@/lib/viewer/usePulse";

/**
 * "For you" on the PYQs exam page (2026-12-04): Continue, mistakes waiting,
 * Start next and a weak spot (rules: lib/pyqs/forYou). Nothing is in the
 * cached HTML; the cards appear after load. Signed out, only Continue from
 * this device: everything else comes from the student's own answers.
 *
 * On a phone the cards are one row that scrolls sideways, the next card
 * peeking in (2026-12-05: stacked, three cards took ~550 px of the first
 * screen); from `sm` up, a grid.
 */
export default function PyqsForYou({
  examSlug,
  examId,
  kind,
  chapters,
}: {
  examSlug: string;
  examId: string;
  kind: "pyq" | "practice";
  chapters: ForYouChapter[];
}) {
  const [local, setLocal] = useState<{ href: string; at: number } | null>(null);
  const [mounted, setMounted] = useState(false);
  const { signedIn, loading, progress } = useMyPyqProgress(examId, kind);
  const pulse = usePulse(signedIn);

  useEffect(() => {
    setMounted(true);
    try {
      const last = parseLastChapters(window.localStorage.getItem(LAST_PYQ_CHAPTER_KEY))[examSlug];
      if (last) setLocal({ href: last.href, at: last.at });
    } catch {
      /* storage unavailable: Continue from answers only */
    }
  }, [examSlug]);

  const fy = useMemo(
    () => buildForYou({ chapters, progress: progress ?? [], chapterDue: pulse?.chapterDue ?? null, local }),
    [chapters, progress, pulse?.chapterDue, local]
  );

  if (!mounted || loading) return null;
  const startNext = signedIn ? fy.startNext : null;
  const weakSpot = signedIn ? fy.weakSpot : null;
  const mistakes = signedIn ? fy.mistakes : null;
  if (!fy.continueAt && !startNext && !weakSpot && !mistakes) return null;

  const perPaper = (c: ForYouChapter) => chapterWeightLines(c.weight)?.questions ?? null;
  const pct = (right: number, of: number) => Math.round((100 * right) / of);

  return (
    <section aria-labelledby="pyqs-for-you" className="mb-6">
      <h2 id="pyqs-for-you" className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        For you
      </h2>
      <div
        aria-label="For you"
        className="-mx-1 flex snap-x snap-mandatory gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 [&>*]:w-[80%] [&>*]:shrink-0 [&>*]:snap-start [&>*:only-child]:w-full sm:[&>*]:w-auto"
      >
        {fy.continueAt && (
          <Card
            href={fy.continueAt.chapter.href}
            icon={<History className="h-4 w-4" aria-hidden />}
            title={`Continue: ${fy.continueAt.chapter.name}`}
            meta={
              fy.continueAt.answered > 0
                ? `${fy.continueAt.chapter.subjectName} · ${Math.min(fy.continueAt.answered, fy.continueAt.chapter.count)} of ${fy.continueAt.chapter.count} done`
                : `${fy.continueAt.chapter.subjectName} · where you left off`
            }
          />
        )}
        {mistakes && (
          <Card
            href={`/review?chapter=${mistakes.top.chapterId}`}
            icon={<RotateCcw className="h-4 w-4" aria-hidden />}
            title={`${mistakes.count} ${mistakes.count === 1 ? "mistake" : "mistakes"} waiting`}
            meta={
              mistakes.chapters === 1
                ? `in ${mistakes.top.name} · a quick redo fixes them`
                : `in ${mistakes.chapters} chapters · a quick redo fixes them`
            }
            go="Review"
          />
        )}
        {startNext && (
          <Card
            href={startNext.href}
            icon={<Sparkles className="h-4 w-4" aria-hidden />}
            title={`Start next: ${startNext.name}`}
            meta={[perPaper(startNext), "not started"].filter(Boolean).join(" · ")}
          />
        )}
        {weakSpot && (
          <Card
            href={weakSpot.chapter.href}
            icon={<Target className="h-4 w-4" aria-hidden />}
            title={`Weak spot: ${weakSpot.chapter.name}`}
            meta={[
              `${weakSpot.right} of ${weakSpot.graded} right (${pct(weakSpot.right, weakSpot.graded)}%)`,
              perPaper(weakSpot.chapter),
            ]
              .filter(Boolean)
              .join(" · ")}
          />
        )}
      </div>
    </section>
  );
}

function Card({ href, icon, title, meta, go }: { href: string; icon: React.ReactNode; title: string; meta: string; go?: string }) {
  return (
    <Link
      href={href}
      prefetch={false}
      className="flex items-center gap-2.5 rounded-lg border bg-card px-3 py-2.5 transition-colors hover:bg-brand/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:gap-3 sm:px-4 sm:py-3"
    >
      <span className="icon-tile flex h-8 w-8 shrink-0 items-center justify-center rounded-lg sm:h-9 sm:w-9">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-semibold">{title}</span>
        <span className="block truncate text-sm text-muted-foreground">{meta}</span>
      </span>
      <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-accent">
        {/* "Review" stays inside the card: the title truncates first. */}
        {go}
        <ArrowRight className="h-4 w-4" aria-hidden />
      </span>
    </Link>
  );
}
