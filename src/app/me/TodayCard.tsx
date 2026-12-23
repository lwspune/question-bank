"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, CalendarDays, Target } from "lucide-react";
import { usePulse } from "@/lib/viewer/usePulse";
import type { Pulse } from "@/lib/pulse/cache";
import { examCountdownSentence } from "@/lib/exam/calendar";
import { pickTodayAction } from "@/lib/me/today";
import type { SyllabusBars } from "@/lib/me/syllabus";
import { SYLLABUS_ROWS, syllabusFold } from "@/lib/me/syllabusFold";
import { cn } from "@/lib/utils";
import { segments } from "@/lib/me/charts";
import SegmentBar from "@/components/me/SegmentBar";

type Part = "mastered" | "practising";
const PART_COLOR: Record<Part, string> = { mastered: "bg-emerald-500", practising: "bg-blue-500" };

/**
 * The one brand card on /me (2026-10-05). It replaced three cards that each
 * carried a full-width blue button (continue, the week strip's "Fix N", and
 * the welcome card): ONE lead action (lib/me/today.ts pickTodayAction), then
 * the week on quiet lines, the goal behind a "change" link.
 *
 * The due count arrives from the shared pulse (the header badge's read), so
 * the lead can move from "Continue" to "Fix N mistakes" once it lands; the
 * button keeps its place, only its words change.
 *
 * The study-days ring and its goal picker were removed 2026-11-08 (owner): the
 * ring sat at 0 for about 6 in 10 visitors and 13 students ever chose a goal,
 * and students here study in bursts, so a weekly count read as "you did
 * nothing". The exam countdown stays: a deadline is the pace that matters.
 *
 * Syllabus bars (2026-12-08, owner): once the student has answered anything,
 * the card leads with every chapter of each exam (or each subject of the exam
 * in focus) as mastered / practising / not started, each row opening the Map
 * on it, and "Fix N mistakes" became one quiet line under them.
 */
export default function TodayCard({
  resume,
  cont,
  mockHref,
  pulse: given,
  initialPulse,
  readOnly = false,
  syllabus,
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
  /** Syllabus bars (lib/me/syllabus.ts); null keeps the card as before. */
  syllabus?: SyllabusBars | null;
}) {
  const live = usePulse(!given, initialPulse);
  const pulse = given ?? live;
  const bars = syllabus && syllabus.rows.length > 0 ? syllabus : null;
  const [showAll, setShowAll] = useState(false);
  // NDA has 11 subjects, too long for a phone: 3 rows there, 5 wider (lib/me/syllabusFold).
  const { phoneHidden, wideHidden } = syllabusFold(bars ? bars.rows.length : 0);
  const shownRows = bars ? (showAll ? bars.rows : bars.rows.slice(0, SYLLABUS_ROWS.wide)) : [];
  const action = pickTodayAction({ resume, due: pulse?.due ?? null, cont, mockHref, bars: bars !== null });
  const title =
    action.kind === "syllabus" && bars?.scope === "subjects" && bars.examLabel
      ? `${bars.examLabel}, subject by subject`
      : action.title;
  const subtitle =
    action.kind === "syllabus"
      ? `Chapters in each ${bars?.scope === "subjects" ? "subject" : "exam"}, by how you score on them.`
      : action.subtitle;

  return (
    <section aria-labelledby="today-heading" className="hero-soft rounded-2xl p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent">{action.eyebrow}</p>
          <h2 id="today-heading" className="mt-1 truncate text-xl font-semibold tracking-tight sm:text-2xl">
            {title}
          </h2>
          {subtitle && <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>}
        </div>
        {action.cta && action.href && (
          <Link
            href={action.href}
            prefetch={false}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-brand px-6 text-sm font-medium text-brand-foreground transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {action.cta}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        )}
      </div>

      {bars && (
        <>
          <ul id="syllabus-rows" className="mt-4 space-y-3.5">
            {shownRows.map((r, i) => (
              <li key={r.key} className={cn(!showAll && i >= SYLLABUS_ROWS.phone && "max-sm:hidden")}>
                <Link
                  href={r.href}
                  prefetch={false}
                  className="-mx-2 block rounded-lg px-2 py-1 transition-colors hover:bg-brand/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="truncate font-medium">{r.label}</span>
                    <span className="shrink-0 text-sm text-muted-foreground">
                      {r.mastered} of {r.total} mastered
                    </span>
                  </span>
                  <span className="mt-1.5 block">
                    {/* SegmentBar draws nothing for an empty bar; a not-started
                        subject still shows its whole track. */}
                    {r.filledPct === 0 ? (
                      <span aria-hidden className="block h-2 w-full rounded-full bg-foreground/10" />
                    ) : (
                      <SegmentBar
                        parts={segments<Part>([
                          { key: "mastered", n: r.mastered },
                          { key: "practising", n: r.practising },
                        ])}
                        colorOf={PART_COLOR}
                        width={r.filledPct}
                        size="md"
                        className="bg-foreground/10"
                      />
                    )}
                  </span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {r.practising} practising · {r.notStarted} not started
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {phoneHidden > 0 && (
            <button
              type="button"
              aria-expanded={showAll}
              aria-controls="syllabus-rows"
              onClick={() => setShowAll((v) => !v)}
              className={cn(
                "mt-2 rounded-md text-sm font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                wideHidden === 0 && "sm:hidden"
              )}
            >
              {showAll ? (
                "Show fewer"
              ) : (
                <>
                  <span className="sm:hidden">Show {phoneHidden} more</span>
                  <span className="max-sm:hidden">Show {wideHidden} more</span>
                </>
              )}
            </button>
          )}
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground" aria-label="Legend">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" aria-hidden />
              Mastered (70%+ over 3+ answers)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-500" aria-hidden />
              Practising
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-foreground/10 ring-1 ring-border" aria-hidden />
              Not started
            </span>
          </p>
        </>
      )}

      {/* The mistakes to fix as one quiet line under the bars (2026-12-08):
          still tagged `today`, as the old lead button was. */}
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

      {/* A separate, plainly clickable link: grey text right under the button
          read as part of it, so "Start" seemed to start the reading. */}
      {action.secondary && (
        <p className="mt-3 flex min-w-0 items-center gap-1.5 text-sm text-muted-foreground">
          <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden />
          <span className="shrink-0">{action.kind === "syllabus" && !action.fix ? "Continue:" : "Or continue:"}</span>
          <Link
            href={action.secondary.href}
            className="inline-flex min-w-0 items-center gap-1 font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="truncate">{action.secondary.label}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
          </Link>
        </p>
      )}

      {/* The exam countdown, on a quiet line under a rule. */}
      {pulse?.exam && (
        <p className="mt-4 flex items-center gap-2 border-t border-brand/15 pt-4 text-sm text-muted-foreground">
          <CalendarDays className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden />
          <span>
            {examCountdownSentence({ ...pulse.exam, source: "calendar", exam: null, date: "" })}
            {!pulse.exam.official && !readOnly && (
              <>
                {" · "}
                <Link href="/account" className="text-brand-accent underline-offset-4 hover:underline">
                  set your date
                </Link>
              </>
            )}
          </span>
        </p>
      )}
    </section>
  );
}
