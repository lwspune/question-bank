"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { drillChapterHref } from "@/lib/drill/from";
import type { Pulse } from "@/lib/pulse/cache";
import { barWidth } from "@/lib/me/charts";
import SegmentBar from "@/components/me/SegmentBar";
import TeachChapterButton from "@/components/chat/TeachChapterButton";

/**
 * The chapters where most of the student's waiting mistakes sit, each with a
 * Fix button that drills that chapter alone (deliberate practice) and V's
 * lesson on it. Was the card "Your weak spots" (2026-11-06); since 2026-12-30
 * it is folded under the Today card's mistakes line, which it repeated: of 82
 * busy students shown the card, 2 tapped Fix. From the shared pulse, grouped
 * from the due pool the drill serves, so a row's count is what it serves from.
 *
 * A native <details>: the rows are in the server's HTML and need no script.
 */
export default function MistakeChapters({
  weak,
  staff,
  open = false,
}: {
  weak: Pulse["weak"];
  staff: boolean;
  /** The homepage's picture of Home shows them unfolded. */
  open?: boolean;
}) {
  // V's button records itself as shown, so it waits for the first opening.
  const [seen, setSeen] = useState(open);
  if (!weak || weak.length === 0) return null;
  // A bar per chapter against the biggest (2026-11-10), in Review's "wrong"
  // red, so the chapter holding the most stands out; the count is in words too.
  const max = Math.max(...weak.map((w) => w.due));

  return (
    <details open={open} onToggle={(e) => e.currentTarget.open && setSeen(true)} className="group mt-1">
      <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-1 rounded-md text-sm font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
        See by chapter
        <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden />
      </summary>
      <ul className="divide-y">
        {weak.map((w) => (
          <li key={w.chapterId} className="flex items-center gap-3 py-2.5">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{w.name}</p>
              <SegmentBar
                parts={[{ key: "due", n: w.due, pct: 100 }]}
                colorOf={{ due: "bg-red-500" }}
                width={barWidth(w.due, max)}
                size="sm"
                className="mt-1.5 max-w-xs"
              />
              <p className="mt-0.5 truncate text-xs text-muted-foreground">
                <span className="font-medium tabular-nums text-foreground">{w.due.toLocaleString("en-IN")} to fix</span>
                {w.place && <> {" · "} {w.place}</>}
              </p>
            </div>
            {/* V teaches the chapter from these mistakes (2026-11-21). Not on the staff
                view: it would open the STAFF member's V, not the student's. */}
            {!staff && seen && (
              <TeachChapterButton
                chapter={w.name}
                place={w.place}
                chapterId={w.chapterId}
                from="me_weak"
                className="inline-flex h-9 shrink-0 items-center justify-center rounded-md border border-brand-accent/30 bg-brand-accent/[0.06] px-3 text-sm font-medium text-brand-accent transition-colors hover:bg-brand-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            )}
            <Link
              href={drillChapterHref("me_weak", w.chapterId)}
              prefetch={false}
              aria-label={`Fix ${w.due} ${w.due === 1 ? "mistake" : "mistakes"} in ${w.name}`}
              className="inline-flex h-9 shrink-0 items-center justify-center rounded-md border px-4 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Fix
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
