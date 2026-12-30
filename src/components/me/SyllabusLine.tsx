import { segments } from "@/lib/me/charts";
import SegmentBar from "@/components/me/SegmentBar";
import type { SyllabusRow } from "@/lib/me/syllabus";
import { cn } from "@/lib/utils";

type Part = "mastered" | "practising";
/** Practising is amber, the Map's "nearly there" (2026-12-08); Home's bars
 *  since 2026-12-30. */
const PART_COLOR: Record<Part, string> = { mastered: "bg-emerald-500", practising: "bg-amber-500" };

type Counts = Pick<SyllabusRow, "mastered" | "practising" | "filledPct">;

/** The bar for the Map's line and Home's rows. SegmentBar draws nothing for an
 *  empty bar; a subject not started still shows its whole track. */
export function SyllabusBar({ line, size }: { line: Counts; size: "md" | "lg" }) {
  if (line.filledPct === 0) {
    return <span aria-hidden className={cn("block w-full rounded-full bg-foreground/10", size === "lg" ? "h-3" : "h-2")} />;
  }
  return (
    <SegmentBar
      parts={segments<Part>([
        { key: "mastered", n: line.mastered },
        { key: "practising", n: line.practising },
      ])}
      colorOf={PART_COLOR}
      width={line.filledPct}
      size={size}
      className="bg-foreground/10"
    />
  );
}

export function SyllabusLegend({ className }: { className?: string }) {
  const dot = (label: string, color: string) => (
    <span className="inline-flex items-center gap-1.5">
      <span className={cn("h-2.5 w-2.5 rounded-full", color)} aria-hidden />
      {label}
    </span>
  );
  return (
    <p className={cn("flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground", className)} aria-label="Legend">
      {dot("Mastered (70%+ over 3+ answers)", PART_COLOR.mastered)}
      {dot("Practising", PART_COLOR.practising)}
      {dot("Not started", "bg-foreground/10 ring-1 ring-border")}
    </p>
  );
}

/**
 * One subject's chapter line on the Map tab (2026-12-08): the counts Home's
 * syllabus row shows for the same subject (lib/me/syllabus subjectSyllabus),
 * so the two tabs say the same thing in the same unit. The bar is decorative;
 * the words beside it carry every number.
 */
export default function SyllabusLine({
  subject,
  line,
}: {
  subject: string;
  line: Pick<SyllabusRow, "mastered" | "practising" | "notStarted" | "total" | "filledPct">;
}) {
  return (
    <div>
      <p className="flex items-baseline justify-between gap-2">
        <span className="truncate font-semibold">{subject}</span>
        <span className="shrink-0 text-sm text-muted-foreground">
          {line.mastered} of {line.total} {line.total === 1 ? "chapter" : "chapters"} mastered
        </span>
      </p>
      <div className="mt-1.5">
        <SyllabusBar line={line} size="lg" />
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        {line.practising} practising · {line.notStarted} not started
      </p>
      <SyllabusLegend className="mt-2" />
    </div>
  );
}
