"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { History } from "lucide-react";
import { LAST_PYQ_CHAPTER_KEY, parseLastChapters, type LastChapter, type LastChapters } from "@/lib/pyqs/lastChapter";

// One read serves every card of a page view; a later visit reads afresh.
let stored: { at: number; value: LastChapters } | null = null;
function readStored(): LastChapters {
  if (stored && Date.now() - stored.at < 2_000) return stored.value;
  let value: LastChapters = {};
  try {
    value = parseLastChapters(window.localStorage.getItem(LAST_PYQ_CHAPTER_KEY));
  } catch {
    /* storage unavailable: no Continue line */
  }
  stored = { at: Date.now(), value };
  return value;
}

/**
 * "Continue: <chapter>" on an exam's card on /questions (2026-12-04): the
 * chapter this browser was last on in that exam (lib/pyqs/lastChapter). Read
 * once per page view for every card; nothing in the cached HTML.
 */
export default function PyqsContinueLine({ examSlug }: { examSlug: string }) {
  const [last, setLast] = useState<LastChapter | null>(null);
  useEffect(() => {
    setLast(readStored()[examSlug] ?? null);
  }, [examSlug]);
  if (!last) return null;
  return (
    <Link
      href={last.href}
      className="mt-2 inline-flex min-h-8 items-center gap-1.5 text-sm font-medium text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <History className="h-3.5 w-3.5" aria-hidden />
      <span className="min-w-0 truncate">Continue: {last.title}</span>
    </Link>
  );
}
