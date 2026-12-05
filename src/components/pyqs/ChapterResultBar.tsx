import { resultSegments } from "@/lib/pyqs/resultBar";

/**
 * One chapter's result as one bar (owner, 2026-12-05): green right, red
 * wrong, blue seen without a mark, the grey track not done. Shared by the
 * PYQs exam page and the chapter page's "Your progress" box, so both pages
 * tell the same story. A gap in the track colour separates neighbouring
 * segments (each clears 3:1 against the track: tests/theme-contrast.test.ts);
 * the words are in the aria-label and in the text beside the bar, so colour
 * is never the only signal.
 */
export default function ChapterResultBar({
  count,
  answered,
  graded,
  right,
  className = "",
}: {
  count: number;
  answered: number;
  graded: number;
  right: number;
  className?: string;
}) {
  const s = resultSegments({ count, answered, graded, right });
  return (
    <span role="img" aria-label={s.label} className={`flex h-2 gap-0.5 overflow-hidden rounded-full bg-muted ${className}`}>
      {s.right > 0 && <span className="h-full shrink-0 bg-result-right" style={{ width: `${s.right}%` }} />}
      {s.wrong > 0 && <span className="h-full shrink-0 bg-result-wrong" style={{ width: `${s.wrong}%` }} />}
      {s.seen > 0 && <span className="h-full shrink-0 bg-result-seen" style={{ width: `${s.seen}%` }} />}
    </span>
  );
}

/** "● Right ● Wrong ● Seen ● Not done", once above a list of bars. */
export function ChapterResultLegend({ className = "" }: { className?: string }) {
  const item = (dot: string, label: string) => (
    <span className="inline-flex items-center gap-1.5">
      <span className={`h-2.5 w-2.5 rounded-full ${dot}`} aria-hidden />
      {label}
    </span>
  );
  return (
    <p className={`flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground ${className}`}>
      {item("bg-result-right", "Right")}
      {item("bg-result-wrong", "Wrong")}
      {item("bg-result-seen", "Seen, no mark")}
      {item("bg-muted ring-1 ring-inset ring-border", "Not done")}
    </p>
  );
}
