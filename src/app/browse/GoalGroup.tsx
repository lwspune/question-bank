"use client";

import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWideScreen } from "@/lib/ui/useWideScreen";

/**
 * One goal group of /browse's exam list (School boards, Government jobs, ...).
 * On a phone it is a header row that opens on a tap (UI audit wave 2,
 * 2026-12-23): open, the groups ran about three phone screens of chips before
 * "Or jump straight into a chapter". The first group starts open; the server
 * orders the visitor's own exam's group first (qb_exam), so that is theirs.
 * From sm up every group is always open, as before.
 *
 * The exam links stay in the server HTML either way (only hidden by CSS).
 */
export default function GoalGroup({
  head,
  startOpen,
  className,
  style,
  children,
}: {
  head: ReactNode;
  startOpen: boolean;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const id = useId();
  const wide = useWideScreen();
  const [tapped, setTapped] = useState<boolean | null>(null);
  const open = wide || (tapped ?? startOpen);

  return (
    <li className={className} style={style}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        // From sm up the header is not a control: keep it out of the tab order.
        tabIndex={wide ? -1 : undefined}
        onClick={() => setTapped(!open)}
        className="flex w-full min-w-0 items-center gap-2.5 rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring max-sm:min-h-11 sm:pointer-events-none"
      >
        {head}
        <ChevronDown
          className={cn("ml-auto h-4 w-4 shrink-0 text-muted-foreground transition-transform sm:hidden", open && "rotate-180")}
          aria-hidden
        />
      </button>
      <div id={id} className={cn("min-w-0", !open && "max-sm:hidden")}>
        {children}
      </div>
    </li>
  );
}
