"use client";

import { useId, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronDown } from "lucide-react";
import type { ExamSlug } from "@/lib/exam/examContext";
import { useWideScreen } from "@/lib/ui/useWideScreen";
import { useMyExams } from "@/lib/viewer/useMyExams";
import { cn } from "@/lib/utils";

/**
 * One exam on the /notes list (owner, 2026-12-30). On a phone it is a row that
 * opens on a tap, the viewer's own exams open after load (the page is cached
 * for everyone), as on the Most Asked list: 43 open exams had made the page
 * about 21 phone screens long. From sm up every exam is open, as before.
 * Every link stays in the HTML.
 */
export default function NotesExamFold({
  slug,
  label,
  subjectCount,
  children,
}: {
  slug: ExamSlug;
  label: string;
  subjectCount: number;
  /** The exam's subject cards, as <li>s rendered on the server. */
  children: ReactNode;
}) {
  const id = useId();
  const { slugs } = useMyExams();
  // null = the viewer has not touched it: follow "is this my exam".
  const [touched, setTouched] = useState<boolean | null>(null);
  const wide = useWideScreen();
  const open = wide || (touched ?? slugs.includes(slug));
  return (
    <section aria-labelledby={`${id}-h`}>
      <div className="flex items-center justify-between gap-2 max-sm:flex-col max-sm:items-stretch max-sm:gap-0">
        <h2
          id={`${id}-h`}
          className="min-w-0 text-base font-semibold sm:text-sm sm:uppercase sm:tracking-wide sm:text-muted-foreground"
        >
          <button
            type="button"
            aria-expanded={open}
            aria-controls={`${id}-subjects`}
            tabIndex={wide ? -1 : undefined}
            onClick={() => setTouched(!open)}
            className={cn(
              "flex w-full items-center justify-between gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:pointer-events-none sm:gap-2 sm:uppercase sm:tracking-wide",
              "max-sm:min-h-[52px] max-sm:rounded-lg max-sm:border max-sm:bg-card max-sm:px-4",
              open && "max-sm:rounded-b-none"
            )}
          >
            <span className="flex min-w-0 items-center gap-2">
              <BookOpen className="hidden h-4 w-4 text-brand-accent sm:block" aria-hidden />
              {label}
            </span>
            <span className="flex shrink-0 items-center gap-1 text-sm font-normal text-muted-foreground sm:hidden">
              {`${subjectCount} subject${subjectCount === 1 ? "" : "s"}`}
              <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} aria-hidden />
            </span>
          </button>
        </h2>
        <Link
          href={`/notes/${slug}`}
          className={cn(
            "inline-flex shrink-0 items-center gap-1 rounded text-xs font-medium text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            "max-sm:min-h-[44px] max-sm:rounded-none max-sm:border-x max-sm:border-b max-sm:bg-card max-sm:px-4 max-sm:text-sm max-sm:focus-visible:ring-inset max-sm:focus-visible:ring-offset-0",
            !open && "max-sm:hidden"
          )}
        >
          All {label} notes
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
      </div>
      <ul
        id={`${id}-subjects`}
        className={cn(
          "sm:mt-3 sm:grid sm:grid-cols-2 sm:gap-3 lg:grid-cols-3",
          "max-sm:divide-y max-sm:overflow-hidden max-sm:rounded-b-lg max-sm:border max-sm:border-t-0 max-sm:bg-card",
          !open && "max-sm:hidden"
        )}
      >
        {children}
      </ul>
    </section>
  );
}
