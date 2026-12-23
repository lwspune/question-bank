"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { HomeworkPlanSummary } from "@/lib/homework/query";
import { orderHubGroups, type HubGroup } from "@/lib/homework/hub";
import { useMyExams } from "@/lib/viewer/useMyExams";
import { cn } from "@/lib/utils";
import { useWideScreen } from "@/lib/ui/useWideScreen";
import PlanCard from "./PlanCard";

/** What the hub's intro promises: five questions a day. A plan that differs says so. */
const HUB_PER_DAY = 5;

/**
 * The Most Asked hub's exams (UI audit wave 1, 2026-12-23). On a phone each
 * exam is one row that opens on a tap, the viewer's own exams first and open
 * (after load: the page is cached for everyone), and inside it the subjects
 * are rows in one box. 176 cards had made the page some 20 phone screens long.
 * From sm up every exam is open, as before. Every link stays in the HTML.
 */
export default function HubExamGroups({ groups }: { groups: HubGroup<HomeworkPlanSummary>[] }) {
  const { slugs } = useMyExams();
  const ordered = orderHubGroups(groups, slugs);
  return (
    <div className="mt-8 space-y-2 sm:space-y-8">
      {ordered.map((g) => (
        <ExamGroup key={g.examName} group={g} startOpen={g.open} />
      ))}
    </div>
  );
}

function ExamGroup({ group, startOpen }: { group: HubGroup<HomeworkPlanSummary>; startOpen: boolean }) {
  const id = useId();
  // null = the viewer has not touched it: follow "is this my exam".
  const [touched, setTouched] = useState<boolean | null>(null);
  const wide = useWideScreen();
  const open = wide || (touched ?? startOpen);
  const n = group.rows.length;
  return (
    <section aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="text-lg font-semibold">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          onClick={() => setTouched(!open)}
          className={cn(
            "flex w-full items-center justify-between gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:pointer-events-none",
            "max-sm:min-h-[52px] max-sm:rounded-lg max-sm:border max-sm:bg-card max-sm:px-4 max-sm:text-base",
            open && "max-sm:rounded-b-none"
          )}
        >
          <span className="section-title max-sm:before:hidden">{group.label}</span>
          <span className="flex shrink-0 items-center gap-1 text-sm font-normal text-muted-foreground sm:hidden">
            {n} subject{n === 1 ? "" : "s"}
            <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} aria-hidden />
          </span>
        </button>
      </h2>
      <ul
        id={`${id}-list`}
        className={cn(
          "sm:mt-3 sm:grid sm:gap-3 sm:grid-cols-2 lg:grid-cols-3",
          "max-sm:divide-y max-sm:overflow-hidden max-sm:rounded-b-lg max-sm:border max-sm:border-t-0 max-sm:bg-card",
          !open && "max-sm:hidden"
        )}
      >
        {group.rows.map(({ plan, label }) => (
          <li key={plan.slug}>
            <PlanCard plan={plan} label={label} hidePerDay={plan.perDay === HUB_PER_DAY} rowOnPhone />
          </li>
        ))}
      </ul>
    </section>
  );
}
