/**
 * The "Key numbers" box under a trends report's hero: the four or five facts a
 * student wants first, and the ones another site or an AI answer quotes.
 * Sentences come from `keyInsights` (src/lib/guide/trendsInsights.ts), computed
 * from the page's own matrix, so the box can never disagree with the grid.
 *
 * `imageSlug` (2026-11-29) adds a link to the report's share image (the top
 * five chapters, with our address printed on it) for Telegram posts and video
 * thumbnails. Only the seven per-paper reports have one (lib/guide/weightageSubjects).
 */
import { Download, ListChecks } from "lucide-react";
import { weightageImagePath } from "@/lib/guide/weightageSubjects";

export default function KeyInsights({ lines, imageSlug }: { lines: string[]; imageSlug?: string }) {
  if (lines.length === 0) return null;
  return (
    <section aria-labelledby="key-numbers" className="mt-10 rounded-lg border bg-card p-6">
      <h2 id="key-numbers" className="flex scroll-mt-24 items-center gap-2 text-lg font-semibold tracking-tight">
        <ListChecks className="h-5 w-5 text-brand-accent" aria-hidden />
        Key numbers
      </h2>
      <ul className="mt-4 space-y-3">
        {lines.map((line) => (
          <li key={line} className="flex gap-3 font-serif leading-relaxed text-foreground/90">
            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent" aria-hidden />
            <span>{line}</span>
          </li>
        ))}
      </ul>
      {imageSlug && (
        <a
          href={weightageImagePath(imageSlug)}
          download={`${imageSlug}-chapter-weightage.png`}
          className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-md border px-4 text-sm font-medium text-brand-accent transition-colors hover:bg-brand/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <Download className="h-4 w-4" aria-hidden />
          Download the top 5 as an image
        </a>
      )}
    </section>
  );
}
