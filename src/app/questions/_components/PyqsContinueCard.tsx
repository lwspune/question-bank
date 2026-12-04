"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LAST_PYQ_CHAPTER_KEY, parseLastChapters, type LastChapter } from "@/lib/pyqs/lastChapter";

/**
 * "Continue: <chapter>" on the PYQs exam page, from the chapter this browser
 * was last on in this exam (lib/pyqs/lastChapter, written by the chapter
 * page). Nothing in the cached HTML: it appears after load, only when there is
 * a chapter to go back to.
 */
export default function PyqsContinueCard({ examSlug }: { examSlug: string }) {
  const [last, setLast] = useState<LastChapter | null>(null);

  useEffect(() => {
    try {
      setLast(parseLastChapters(window.localStorage.getItem(LAST_PYQ_CHAPTER_KEY))[examSlug] ?? null);
    } catch {
      /* storage unavailable: no card */
    }
  }, [examSlug]);

  if (!last) return null;
  return (
    <Link
      href={last.href}
      prefetch={false}
      className="mb-5 flex items-center justify-between gap-3 rounded-lg border bg-card px-4 py-3 transition-colors hover:bg-brand/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="min-w-0">
        <span className="block text-xs font-medium uppercase tracking-wide text-muted-foreground">Continue where you left off</span>
        <span className="block truncate font-semibold">{last.title}</span>
      </span>
      <ArrowRight className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden />
    </Link>
  );
}
