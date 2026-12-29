import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import { homeworkHref, marksText } from "@/lib/homework/core";
import type { StudentAssignmentView } from "@/lib/assignments/core";
import { cn } from "@/lib/utils";

const DUE_TONE = {
  overdue: "text-destructive",
  "due-soon": "text-amber-700 dark:text-amber-400",
  open: "text-foreground",
} as const;

/** Where a row goes: the review once done, else the page it is started from. */
export function studentWorkHref(a: StudentAssignmentView): string {
  if (a.result) return `/mock/attempt/${a.result.attemptId}/result`;
  return a.homework ? homeworkHref(a.mockSlug) : `/mock/${a.mockSlug}`;
}

/** What a teacher set for this student: to do with its due date, done with its marks. */
export default function StudentWorkList({ items, className }: { items: StudentAssignmentView[]; className?: string }) {
  return (
    <ul className={cn("divide-y", className)}>
      {items.map((a) => (
        <li key={a.id}>
          <Link
            prefetch={false}
            href={studentWorkHref(a)}
            className="flex min-h-11 items-center gap-3 px-4 py-3 hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{a.mockTitle}</p>
              <p className="mt-0.5 truncate text-sm text-muted-foreground">
                {a.done ? (
                  a.batchName
                ) : (
                  <>
                    <span className={cn("font-medium", a.closed ? "text-muted-foreground" : DUE_TONE[a.state])}>
                      {a.closed ? "Closed, not done" : a.label}
                    </span>
                    {` · ${a.batchName}`}
                  </>
                )}
              </p>
            </div>
            {a.done && (
              <span className="flex shrink-0 items-center gap-1.5 text-sm font-medium tabular-nums">
                <Check className="h-4 w-4 text-result-right" aria-label="Done" />
                {a.result && marksText(a.result.score, a.result.maxScore)}
              </span>
            )}
            {!a.done && a.started && <span className="shrink-0 text-sm text-muted-foreground">Started</span>}
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}
