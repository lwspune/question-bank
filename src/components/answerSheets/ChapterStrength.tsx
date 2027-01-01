import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SheetChapters } from "@/lib/answerSheets/chapterStrength";

/**
 * Marks by chapter on a checked sheet, weakest first (2027-01-02). Counted by
 * the same function as the PDF's "Chapter-wise strength", with the same colour
 * bands, so the page and the PDF cannot disagree.
 */
const fmt = (n: number) => String(Number(n));
const band = (pct: number) => (pct >= 75 ? "bg-result-right" : pct >= 50 ? "bg-amber-500" : "bg-result-wrong");

export default function ChapterStrength({
  chapters,
  practiseHref,
}: {
  chapters: SheetChapters;
  /** The chapter's practice page, by name; null for no link (the staff copy, or a chapter with none). */
  practiseHref: (chapter: string) => string | null;
}) {
  if (chapters.rows.length === 0) return null;
  return (
    <section className="mt-4 rounded-lg border bg-card p-4" aria-labelledby="chapter-strength">
      <h2 id="chapter-strength" className="text-sm font-semibold text-foreground">
        Chapter-wise strength
      </h2>
      <ul className="mt-3 space-y-3">
        {chapters.rows.map((c) => {
          const href = c.pct < 100 ? practiseHref(c.chapter) : null;
          return (
            <li key={c.chapter}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="font-medium text-foreground">{c.chapter}</span>
                <span className="shrink-0 tabular-nums text-foreground">
                  {fmt(c.awarded)} / {fmt(c.max)} · {c.pct}%
                </span>
              </div>
              {/* The marks and the percentage are written above: the bar adds nothing a screen reader needs. */}
              <div className="mt-1 h-2 rounded-full bg-muted" aria-hidden>
                <div className={`h-2 rounded-full ${band(c.pct)}`} style={{ width: `${Math.max(2, c.pct)}%` }} />
              </div>
              <p className="mt-1 flex flex-wrap items-center justify-between gap-x-3 text-xs text-muted-foreground">
                <span>
                  {c.questions} question{c.questions === 1 ? "" : "s"}
                </span>
                {href && (
                  <Link
                    href={href}
                    prefetch={false}
                    aria-label={`Practise ${c.chapter}`}
                    className="inline-flex items-center gap-1 py-1 text-sm font-medium text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Practise <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                )}
              </p>
            </li>
          );
        })}
      </ul>
      {chapters.leftOut > 0 && (
        <p className="mt-3 text-xs text-muted-foreground">
          {fmt(chapters.leftOut)} mark{chapters.leftOut === 1 ? "" : "s"} on questions left blank {chapters.leftOut === 1 ? "is" : "are"} not in these bars.
        </p>
      )}
    </section>
  );
}
