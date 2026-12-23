"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { phoneShownChapters } from "@/lib/exam/chapterFold";

export type ExamChapterLink = { href: string; name: string; questionCount: number };

/**
 * One subject's chapter links on /exams/<slug>. On a phone (UI audit wave 2,
 * 2026-12-23) they sit in one box with dividers, six shown and "Show all N"
 * when the subject has more than eight: 86 MH HSC 12 chapters ran about seven
 * screens. From sm up, the grid of every chapter as before.
 *
 * Every link stays in the server HTML (the rest are hidden by CSS), so
 * crawlers still reach each chapter page and the page stays cacheable.
 */
export default function ExamChapterList({
  subjectName,
  chapters,
}: {
  subjectName: string;
  chapters: ExamChapterLink[];
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const shown = phoneShownChapters(chapters.length);
  const folds = shown < chapters.length;

  return (
    <div className="mt-3 max-sm:overflow-hidden max-sm:rounded-xl max-sm:border max-sm:bg-card">
      <ul id={id} className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 max-sm:gap-0 max-sm:divide-y">
        {chapters.map((c, i) => (
          <li key={c.href} className={cn(!open && i >= shown && "max-sm:hidden")}>
            <Link
              href={c.href}
              className="flex items-center justify-between gap-2 rounded-md border p-3 text-sm hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring max-sm:rounded-none max-sm:border-0 max-sm:px-4 max-sm:focus-visible:ring-inset"
            >
              <span className="min-w-0 truncate">{c.name}</span>
              <span className="shrink-0 text-xs text-muted-foreground">{c.questionCount}</span>
            </Link>
          </li>
        ))}
      </ul>
      {folds && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="flex min-h-11 w-full items-center justify-center gap-1.5 border-t px-4 text-sm font-semibold text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:hidden"
        >
          {open ? "Show fewer" : `Show all ${chapters.length} ${subjectName} chapters`}
          <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} aria-hidden />
        </button>
      )}
    </div>
  );
}
