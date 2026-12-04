"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, FileText, NotebookPen } from "lucide-react";
import { chapterChip, type ChipTone } from "@/lib/pyqs/forYou";
import { useMyPyqProgress } from "@/lib/pyqs/useMyPyqProgress";

export type TabChapter = {
  chapterId: string;
  name: string;
  count: number;
  href: string;
  /** "24 of 300 marks a paper (8%)"; null when no published paper asked it. */
  marks: string | null;
  /** "about 10 questions a paper". */
  questions: string | null;
  /** Bar width against the subject's biggest chapter, 3-100; null when unweighed. */
  pct: number | null;
};

export type TabSubject = {
  key: string;
  name: string;
  strip: { title: string; line: string; marking: string | null } | null;
  chapters: TabChapter[];
};

const CHIP_TONE: Record<ChipTone, string> = {
  none: "bg-muted text-muted-foreground",
  progress: "bg-brand/10 text-brand-accent",
  weak: "bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200",
  done: "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-200",
};

/** Chapters shown before "Show all": the rest are in the HTML, hidden, so crawlers still reach every link. */
const SHOWN = 12;

/**
 * An exam's chapters, one tab per subject, in order of marks a paper: the
 * PYQs exam page (/questions/<exam>, 2026-12-04), shaped like the board hub
 * (BoardHubTabs). Every panel and link is in the cached HTML; the chosen tab
 * is remembered on this device. A signed-in student's chip per chapter ("Not
 * started", "34/120 · 70% right") is read after load (get_my_pyq_progress,
 * migrations 0312 + 0313, shared with the For you cards), so the page stays
 * one cached copy for everyone.
 */
export default function ExamChapterTabs({
  examSlug,
  examId,
  kind,
  noun,
  pastPapersHref,
  notesHref,
  subjects,
}: {
  examSlug: string;
  examId: string;
  kind: "pyq" | "practice";
  /** "PYQs", or "questions" on a practice-only exam. */
  noun: string;
  pastPapersHref: string | null;
  notesHref: string | null;
  subjects: TabSubject[];
}) {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { progress } = useMyPyqProgress(examId, kind);
  const byChapter = new Map((progress ?? []).map((p) => [p.chapterId, p]));
  const storageKey = `qb_pyqs_tab:${examSlug}`;

  useEffect(() => {
    try {
      const i = subjects.findIndex((s) => s.key === window.localStorage.getItem(storageKey));
      if (i > 0) setActive(i);
    } catch {
      /* storage unavailable: start on the first tab */
    }
  }, [storageKey, subjects]);

  function choose(i: number, focus = false) {
    setActive(i);
    try {
      window.localStorage.setItem(storageKey, subjects[i].key);
    } catch {
      /* not remembered, still switched */
    }
    if (focus) tabRefs.current[i]?.focus();
  }

  function onKey(e: React.KeyboardEvent, i: number) {
    const last = subjects.length - 1;
    const next =
      e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    choose(next, true);
  }

  const multi = subjects.length > 1;

  return (
    <section aria-label="Chapters">
      {multi && (
        <div role="tablist" aria-label="Subjects" className="-mx-1 mb-4 flex gap-2 overflow-x-auto px-1 pb-1">
          {subjects.map((s, i) => (
            <button
              key={s.key}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`pyqs-tab-${s.key}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`pyqs-panel-${s.key}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => choose(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`min-h-10 shrink-0 whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                i === active ? "border-brand bg-brand text-brand-foreground" : "bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      )}

      {subjects.map((s, i) => {
        const open = expanded[s.key] === true;
        return (
          <div
            key={s.key}
            id={`pyqs-panel-${s.key}`}
            role={multi ? "tabpanel" : undefined}
            aria-labelledby={multi ? `pyqs-tab-${s.key}` : undefined}
            hidden={i !== active}
          >
            {(s.strip || pastPapersHref || notesHref) && (
              <div className="mb-3 rounded-lg bg-accent px-4 py-3 text-sm">
                {s.strip && (
                  <>
                    <p className="font-semibold">{s.strip.title}</p>
                    <p className="mt-0.5 text-muted-foreground">
                      {s.strip.line}
                      {s.strip.marking && <span className="block sm:inline sm:before:content-['_·_']">{s.strip.marking}</span>}
                    </p>
                  </>
                )}
                {(pastPapersHref || notesHref) && (
                  <p className={`flex flex-wrap gap-x-5 gap-y-1 font-semibold ${s.strip ? "mt-2" : ""}`}>
                    {pastPapersHref && (
                      <Link href={pastPapersHref} prefetch={false} className="inline-flex min-h-8 items-center gap-1.5 text-brand-accent hover:underline">
                        <FileText className="h-4 w-4" aria-hidden />
                        Past papers as mocks
                      </Link>
                    )}
                    {notesHref && (
                      <Link href={notesHref} prefetch={false} className="inline-flex min-h-8 items-center gap-1.5 text-brand-accent hover:underline">
                        <NotebookPen className="h-4 w-4" aria-hidden />
                        Notes
                      </Link>
                    )}
                  </p>
                )}
              </div>
            )}

            <ul className="overflow-hidden rounded-lg border border-b-0 bg-card sm:grid sm:grid-cols-2 [&>li]:border-b">
              {s.chapters.map((c, j) => {
                const chip = progress ? chapterChip(byChapter.get(c.chapterId), c.count) : null;
                return (
                  <li key={c.chapterId} className={!open && j >= SHOWN ? "hidden" : undefined}>
                    {/* prefetch off: a subject lists up to ~30 chapters, and each
                        prefetch is a request for a page the student may never open. */}
                    <Link
                      href={c.href}
                      prefetch={false}
                      className="flex h-full flex-col gap-1.5 px-4 py-3 transition-colors hover:bg-brand/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    >
                      <span className="flex items-baseline justify-between gap-3">
                        <span className="text-[15px] font-medium leading-snug">{c.name}</span>
                        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                          {c.count} {noun}
                        </span>
                      </span>
                      {c.marks && (
                        <span className="text-sm text-muted-foreground">
                          <strong className="font-semibold text-foreground">{c.marks}</strong>
                          {c.questions && ` · ${c.questions}`}
                        </span>
                      )}
                      <span className="flex items-center gap-3">
                        {c.pct !== null && (
                          <span className="h-1.5 flex-1 rounded-full bg-muted" aria-hidden>
                            <span className="block h-1.5 rounded-full bg-brand" style={{ width: `${c.pct}%` }} />
                          </span>
                        )}
                        {chip && (
                          <span className={`ml-auto inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${CHIP_TONE[chip.tone]}`}>
                            {chip.tone === "done" && <Check className="h-3.5 w-3.5" aria-hidden />}
                            {chip.label}
                          </span>
                        )}
                      </span>
                    </Link>
                  </li>
                );
              })}
              {s.chapters.length > SHOWN && (
                <li className="sm:col-span-2">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setExpanded((e) => ({ ...e, [s.key]: !open }))}
                    className="flex min-h-12 w-full items-center justify-center gap-1.5 px-4 py-3 text-sm font-semibold text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                  >
                    {open ? "Show fewer" : `Show all ${s.chapters.length} ${s.name} chapters`}
                    <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
                  </button>
                </li>
              )}
            </ul>
          </div>
        );
      })}
    </section>
  );
}
