"use client";

import { useState } from "react";
import Link from "next/link";
import { usePulse } from "@/lib/viewer/usePulse";
import type { Pulse } from "@/lib/pulse/cache";
import type { SyllabusBars } from "@/lib/me/syllabus";
import { SYLLABUS_ROWS, syllabusFold } from "@/lib/me/syllabusFold";
import { cn } from "@/lib/utils";
import { SyllabusBar, SyllabusLegend } from "@/components/me/SyllabusLine";
import ExamCountdown from "./ExamCountdown";

/**
 * How far the student has got (2026-12-08; its own card since 2026-12-30, when
 * Continue took the top of Home): every chapter of each exam, or each subject
 * of the exam in focus, as mastered / practising / not started. Each row opens
 * the Map on it. The exam countdown closes the card: how far, and how long.
 */
export default function SyllabusCard({
  syllabus: bars,
  pulse: given,
  initialPulse,
  readOnly = false,
}: {
  syllabus: SyllabusBars;
  /** The staff view passes the STUDENT's pulse, as on the Today card. */
  pulse?: Pulse;
  initialPulse?: Pulse | null;
  readOnly?: boolean;
}) {
  const live = usePulse(!given, initialPulse);
  const pulse = given ?? live;
  const [showAll, setShowAll] = useState(false);
  // NDA has 11 subjects, too long for a phone: 3 rows there, 5 wider (lib/me/syllabusFold).
  const { phoneHidden, wideHidden } = syllabusFold(bars.rows.length);
  const shownRows = showAll ? bars.rows : bars.rows.slice(0, SYLLABUS_ROWS.wide);
  const bySubject = bars.scope === "subjects";

  return (
    <section aria-labelledby="syllabus-heading" className="rounded-2xl border bg-card p-4 sm:p-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent">Your syllabus</p>
      <h2 id="syllabus-heading" className="mt-1 text-xl font-semibold tracking-tight">
        {bySubject && bars.examLabel ? `${bars.examLabel}, subject by subject` : "How far you have got"}
      </h2>
      <p className="mt-0.5 text-sm text-muted-foreground">
        Chapters in each {bySubject ? "subject" : "exam"}, by how you score on them.
      </p>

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
                <SyllabusBar line={r} size="md" />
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
      <SyllabusLegend className="mt-3" />

      <ExamCountdown exam={pulse?.exam} readOnly={readOnly} />
    </section>
  );
}
