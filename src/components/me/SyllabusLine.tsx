import { segments } from "@/lib/me/charts";
import SegmentBar from "@/components/me/SegmentBar";
import type { SyllabusRow } from "@/lib/me/syllabus";

type Part = "mastered" | "practising";
/** Practising is amber, the Map's "nearly there" (2026-12-08); Home's bars
 *  move to the same colour with the Home changes after ~22 Dec. */
const PART_COLOR: Record<Part, string> = { mastered: "bg-emerald-500", practising: "bg-amber-500" };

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
        {line.filledPct === 0 ? (
          <span aria-hidden className="block h-3 w-full rounded-full bg-foreground/10" />
        ) : (
          <SegmentBar
            parts={segments<Part>([
              { key: "mastered", n: line.mastered },
              { key: "practising", n: line.practising },
            ])}
            colorOf={PART_COLOR}
            width={line.filledPct}
            size="lg"
            className="bg-foreground/10"
          />
        )}
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        {line.practising} practising · {line.notStarted} not started
      </p>
      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground" aria-label="Legend">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" aria-hidden />
          Mastered (70%+ over 3+ answers)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500" aria-hidden />
          Practising
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-foreground/10" aria-hidden />
          Not started
        </span>
      </p>
    </div>
  );
}
