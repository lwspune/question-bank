"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PenLine, X } from "lucide-react";
import { istTodayKey } from "@/lib/chat/daySeen";
import {
  ANSWER_CHECK_PROMO_COPY as COPY,
  CIRCLE_CHECK_HIDE_KEY,
  circleCheckHidden,
  circleCheckHref,
} from "@/lib/answerSheets/promo";

/**
 * Answer-sheet checking in a board exam's circle (owner, 2026-12-04): one
 * slim row under the pinned question, linking the exam's past papers, where
 * the upload box is. No price here (owner). Closing it hides it on this
 * device until the next IST day; storage that cannot be read shows it.
 */
export default function CircleCheckCard({ slug, onOpen }: { slug: string; onOpen: () => void }) {
  const href = circleCheckHref(slug);
  // Hidden until read, so a card closed today never flashes on opening.
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(CIRCLE_CHECK_HIDE_KEY);
    } catch {
      stored = null;
    }
    setHidden(circleCheckHidden(stored, istTodayKey(new Date())));
  }, []);

  if (!href || hidden) return null;

  function close() {
    setHidden(true);
    try {
      localStorage.setItem(CIRCLE_CHECK_HIDE_KEY, istTodayKey(new Date()));
    } catch {
      // A browser that blocks storage closes it for this visit only.
    }
  }

  return (
    <div className="flex shrink-0 items-center gap-2 border-b border-border bg-card px-3 py-2">
      <PenLine className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden />
      <Link
        href={href}
        onClick={onOpen}
        className="min-w-0 flex-1 text-sm hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="text-foreground">{COPY.circleTitle}.</span>{" "}
        <span className="font-medium text-brand-accent">{COPY.circleLink}</span>
      </Link>
      <button
        type="button"
        onClick={close}
        aria-label="Hide for today"
        className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <X className="h-4 w-4" aria-hidden />
      </button>
    </div>
  );
}
