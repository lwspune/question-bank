import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { dueDateText } from "@/lib/homework/view";
import type { AssignmentSummary } from "@/lib/homework/service";

/** Work a teacher has set, one row each, opening its own page. `showBatch` off
 *  on a batch's own page, where the name is the title. */
export default function SetWorkList({ rows, showBatch = true }: { rows: AssignmentSummary[]; showBatch?: boolean }) {
  return (
    <ul className="divide-y rounded-lg border bg-card">
      {rows.map((r) => (
        <li key={r.id}>
          <Link
            prefetch={false}
            href={`/dashboard/homework/${r.id}`}
            className="flex min-h-11 items-center gap-3 p-4 hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{r.title}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {[
                  showBatch ? r.batchName : null,
                  r.homework ? `${r.questions} question${r.questions === 1 ? "" : "s"}` : "Mock test",
                  `Due ${dueDateText(r.dueAt)}`,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </div>
            <p className="shrink-0 text-right text-sm tabular-nums">
              {r.state === "draft" ? (
                <span className="text-muted-foreground">Draft</span>
              ) : (
                <>
                  <span className="font-medium">
                    {r.handedIn} of {r.students}
                  </span>
                  <span className="block text-xs text-muted-foreground">{r.state === "closed" ? "closed" : "handed in"}</span>
                </>
              )}
            </p>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}
