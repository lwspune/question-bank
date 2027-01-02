"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ExamPick } from "@/lib/me/examPicks";
import type { FocusChoice } from "@/lib/me/focus";
import { focusChipClass } from "./focusChipClass";
import { useSaveFocus } from "./useSaveFocus";

/**
 * The exam row of Map and Progress (lib/me/examPicks): the exam on screen is
 * lit, and a tap opens another. Keyed by the exam on screen where it is
 * rendered, so a finished switch starts it afresh.
 */
export default function ExamPickChips({ picks }: { picks: ExamPick[] }) {
  const { saving, save } = useSaveFocus();
  const [tapped, setTapped] = useState<string | null>(null);

  return (
    <>
      {picks.map((p) => {
        const on = tapped ? p.exam === tapped : p.on;
        const className = cn(
          focusChipClass(on),
          !on && "hover:bg-accent",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-70"
        );
        const saves = p.saves;
        return saves === null ? (
          // Each chip is a full per-user render of the page: never prefetch.
          <Link
            key={p.exam}
            href={p.href ?? "#"}
            prefetch={false}
            aria-current={on ? "true" : undefined}
            className={className}
          >
            {p.label}
          </Link>
        ) : (
          <button
            key={p.exam}
            type="button"
            aria-current={on ? "true" : undefined}
            disabled={saving}
            onClick={async () => {
              if (saving || on) return;
              setTapped(p.exam);
              if (!(await save(saves as FocusChoice, p.label))) setTapped(null);
            }}
            className={className}
          >
            {p.label}
          </button>
        );
      })}
    </>
  );
}
