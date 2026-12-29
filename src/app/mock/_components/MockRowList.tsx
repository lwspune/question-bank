"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ChapterTitle } from "./ChapterTitle";
import { MockAttemptBadge, useOwnAttempts } from "./OwnAttempts";

/** `free`: a paper marked free on an exam that frees marked papers only (0256, IMAT). */
export type HubMockRow = { id: string; slug: string; title: string; meta: string; free?: boolean; /** A chapter test's chapter, all a phone shows of the title. */ name?: string };

/** The boxed list of tests on an exam's hub, with the link to the full list under it. */
export default function MockRowList({
  rows,
  more,
  empty,
}: {
  rows: HubMockRow[];
  more: { href: string; label: string } | null;
  /** Said instead of an empty box. */
  empty?: string;
}) {
  return (
    <ul className="divide-y rounded-lg border bg-card">
      {rows.length === 0 && empty && <li className="px-4 py-3 text-sm text-muted-foreground">{empty}</li>}
      {rows.map((r) => (
        <li key={r.id}>
          <Link
            href={`/mock/${r.slug}`}
            className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-brand/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
          >
            <span className="min-w-0">
              <span className="block text-[15px] font-medium">
                <ChapterTitle title={r.title} name={r.name} />
                {r.free && (
                  <span className="ml-2 rounded border border-brand-accent/40 px-1.5 py-0.5 align-middle text-[10px] font-semibold uppercase tracking-wide text-brand-accent">
                    Free
                  </span>
                )}
              </span>
              <span className="block text-xs text-muted-foreground tabular-nums">{r.meta}</span>
            </span>
            <RowStatus mockId={r.id} />
          </Link>
        </li>
      ))}
      {more && (
        <li>
          <Link
            href={more.href}
            className="flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-brand-accent hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
          >
            {more.label}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </li>
      )}
    </ul>
  );
}

/** The student's badge for a paper they have opened, else a "Start" cue. */
function RowStatus({ mockId }: { mockId: string }) {
  const { summaries } = useOwnAttempts();
  if (summaries.has(mockId)) return <MockAttemptBadge mockId={mockId} />;
  return (
    <span
      aria-hidden
      className="shrink-0 rounded-md border border-brand/40 px-2.5 py-1 text-xs font-semibold text-brand-accent"
    >
      Start
    </span>
  );
}
