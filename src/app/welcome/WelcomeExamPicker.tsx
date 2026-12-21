"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, Search } from "lucide-react";
import ProfileChips from "@/components/ProfileChips";
import { PYQVAULT_EXAMS } from "@/lib/exam/examContext";
import { searchWelcomeExams, welcomeExamRows } from "@/lib/profile/examChoices";
import type { Stage } from "@/lib/profile/onboarding";

/**
 * The /welcome exam question (2026-12-22): a short board row and a short exam
 * row for the class (WELCOME_SHORTLISTS, from what that class actually picks),
 * then a search box over every exam. It replaced 18-36 chips plus "Show all
 * exams", which pushed Continue two screens down on a phone. A search pick
 * joins its row above, so every choice stays visible and can be undone there.
 *
 * Only /welcome uses this; /account keeps the full list (TierExamChips).
 */
export default function WelcomeExamPicker({
  stage,
  selected,
  onToggle,
  disabled = false,
}: {
  stage: Stage | null;
  selected: readonly string[];
  onToggle: (slug: string) => void;
  disabled?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [lookingForBoard, setLookingForBoard] = useState(false);
  // What the last search pick did, for screen readers (the chip appears above).
  const [said, setSaid] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const inputId = useId();
  const rows = welcomeExamRows(stage, selected, PYQVAULT_EXAMS);
  const hits = searchWelcomeExams(query, PYQVAULT_EXAMS, { stage });
  const typed = query.trim().length > 0;

  // The results open below the box, where the pinned Continue bar (and on a
  // phone the keyboard) would cover them: scroll just enough to show them.
  // scroll-mb-32 keeps them clear of the bar.
  const hitCount = hits.length;
  useEffect(() => {
    if (!typed) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
    results.current?.scrollIntoView({
      block: "nearest",
      behavior: smooth ? "smooth" : "auto",
    });
  }, [typed, hitCount]);

  function pick(slug: string, label: string) {
    const removing = selected.includes(slug);
    onToggle(slug);
    setSaid(removing ? `Removed ${label}` : `Added ${label}`);
    setQuery("");
    setLookingForBoard(false);
  }

  return (
    <div className="space-y-6">
      {rows.boards.length > 0 && (
        <div>
          <ProfileChips
            legend="Your board"
            legendStyle="question"
            options={rows.boards}
            selected={selected}
            onToggle={onToggle}
            disabled={disabled}
          />
          <button
            type="button"
            disabled={disabled}
            onClick={() => {
              setLookingForBoard(true);
              input.current?.focus();
            }}
            className="mt-2 rounded-sm text-sm font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
          >
            Other board
          </button>
        </div>
      )}

      {rows.exams.length > 0 && (
        <ProfileChips
          legend={rows.examsLegend}
          legendStyle="question"
          options={rows.exams}
          selected={selected}
          onToggle={onToggle}
          disabled={disabled}
        />
      )}

      <div>
        <label
          htmlFor={inputId}
          className="text-base font-semibold tracking-tight text-foreground"
        >
          {stage ? "Not listed? Type any exam" : "Or type your exam"}
        </label>
        <div className="relative mt-3">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <input
            ref={input}
            id={inputId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={disabled}
            autoComplete="off"
            enterKeyHint="search"
            placeholder={
              lookingForBoard
                ? "Like Bihar or Kerala"
                : "Like JEE Advanced or CUET"
            }
            className="h-11 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-base placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 sm:text-sm"
          />
        </div>
        <div ref={results} className="scroll-mb-32">
          {typed &&
            (hits.length > 0 ? (
              <ul
                aria-label="Matching exams"
                className="mt-2 divide-y overflow-hidden rounded-xl border"
              >
                {hits.map((h) => {
                  const on = selected.includes(h.value);
                  return (
                    <li key={h.value}>
                      <button
                        type="button"
                        aria-pressed={on}
                        disabled={disabled}
                        onClick={() => pick(h.value, h.label)}
                        className="flex w-full items-center justify-between gap-3 bg-background px-3 py-2.5 text-left text-sm hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:opacity-50"
                      >
                        <span
                          className={
                            on
                              ? "inline-flex items-center gap-1.5 font-medium text-brand-accent"
                              : "font-medium"
                          }
                        >
                          {on && <Check className="h-3.5 w-3.5" aria-hidden />}
                          {h.label}
                        </span>
                        <span className="shrink-0 text-xs text-muted-foreground">
                          {h.kind}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">
                No exam matches that. Try another name.
              </p>
            ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {said}
        </p>
      </div>
    </div>
  );
}
