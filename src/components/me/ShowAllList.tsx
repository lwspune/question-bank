"use client";

import { Children, useId, useState, type ReactNode } from "react";

/**
 * A list that opens on its first few rows, with "Show all N" below it (Review's
 * chapters and Progress's subjects, 2026-12-30). The rows arrive as children,
 * so the page that renders them stays a server component.
 */
export default function ShowAllList({
  children,
  visible,
  noun,
  className,
}: {
  children: ReactNode;
  visible: number;
  /** Plural, for the button: "chapters". */
  noun: string;
  className?: string;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const rows = Children.toArray(children);
  return (
    <>
      <ul id={id} className={className}>
        {open ? rows : rows.slice(0, visible)}
      </ul>
      {rows.length > visible && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="mt-1 inline-flex min-h-9 items-center rounded-md text-sm font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {open ? "Show fewer" : `Show all ${rows.length} ${noun}`}
        </button>
      )}
    </>
  );
}
