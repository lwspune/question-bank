"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Target } from "lucide-react";
import { usePulse } from "@/lib/viewer/usePulse";
import type { Pulse } from "@/lib/pulse/cache";
import { pickTodayAction } from "@/lib/me/today";
import ExamCountdown from "./ExamCountdown";
import MistakeChapters from "./MistakeChapters";

/**
 * The one brand card on /me (2026-10-05): ONE lead action (lib/me/today.ts
 * pickTodayAction), the student's waiting mistakes on a line under it, and
 * those mistakes by chapter behind a fold.
 *
 * The due count arrives from the shared pulse (the header badge's read).
 *
 * The syllabus bars led here from 2026-12-08 to 2026-12-30, with Continue a
 * small text link under them. It was the most used thing on Home, so it leads
 * now and the bars have their own card (SyllabusCard), below the next chapters.
 */
export default function TodayCard({
  resume,
  cont,
  mockHref,
  pulse: given,
  initialPulse,
  readOnly = false,
  hasSyllabus = false,
  chaptersOpen = false,
}: {
  resume?: { title: string; href: string };
  cont?: { title: string; chapter: string; href: string };
  mockHref: string;
  /** The staff view of a student's /me passes the STUDENT's pulse, built on
   *  the server; left to fetch, this card would show the viewer's own. */
  pulse?: Pulse;
  /** The student's own Home: the pulse /me built on the server, shown from
   *  the first render and kept live (2026-11-08). */
  initialPulse?: Pulse | null;
  /** Staff view: nothing on the card may save as the student. */
  readOnly?: boolean;
  /** The syllabus card is on the page, so it carries the exam countdown. */
  hasSyllabus?: boolean;
  /** The mistakes by chapter start unfolded (the homepage's picture). */
  chaptersOpen?: boolean;
}) {
  const live = usePulse(!given, initialPulse);
  const pulse = given ?? live;
  const action = pickTodayAction({ resume, due: pulse?.due ?? null, cont, mockHref });

  return (
    <section aria-labelledby="today-heading" className="hero-soft rounded-2xl p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent">{action.eyebrow}</p>
          <h2 id="today-heading" className="mt-1 line-clamp-2 text-xl font-semibold tracking-tight sm:text-2xl">
            {action.title}
          </h2>
          {action.subtitle && <p className="mt-0.5 text-sm text-muted-foreground">{action.subtitle}</p>}
        </div>
        <Link
          href={action.href}
          prefetch={false}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-brand px-6 text-sm font-medium text-brand-foreground transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          {action.cta}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      {/* The mistakes to fix as one quiet line under the lead, still tagged
          `today`, as the old lead button was. */}
      {action.fix && (
        <Link
          href={action.fix.href}
          prefetch={false}
          className="mt-4 flex min-h-11 items-center justify-between gap-3 rounded-xl bg-brand/10 px-4 py-2.5 text-sm transition-colors hover:bg-brand/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="inline-flex items-center gap-2">
            <Target className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden />
            <span>
              <span className="font-semibold">{action.fix.label}</span> waiting
            </span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 font-medium text-brand-accent">
            Fix them
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </span>
        </Link>
      )}

      {!!pulse?.due && <MistakeChapters weak={pulse.weak} staff={!!given} open={chaptersOpen} />}

      {/* A separate, plainly clickable link: grey text right under the button
          read as part of it, so "Start" seemed to start the reading. */}
      {action.secondary && (
        <p className="mt-3 flex min-w-0 items-center gap-1.5 text-sm text-muted-foreground">
          <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden />
          <span className="shrink-0">Or continue:</span>
          <Link
            href={action.secondary.href}
            className="inline-flex min-w-0 items-center gap-1 font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="truncate">{action.secondary.label}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
          </Link>
        </p>
      )}

      {/* With syllabus bars the countdown closes that card instead. */}
      {!hasSyllabus && <ExamCountdown exam={pulse?.exam} readOnly={readOnly} />}
    </section>
  );
}
