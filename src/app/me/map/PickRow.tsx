"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * A row of Map pickers (exam or subject). On a phone it is one row that
 * scrolls sideways, not three wrapped rows (UI audit wave 3, 2026-12-23);
 * the chosen pill is scrolled into view, since a later subject (Marathi,
 * ninth) would otherwise sit off screen. Wider screens wrap as before.
 */
export default function PickRow({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const row = ref.current;
    const active = row?.querySelector<HTMLElement>("[aria-current]");
    if (!row || !active || row.scrollWidth <= row.clientWidth) return;
    row.scrollLeft = active.offsetLeft - (row.clientWidth - active.offsetWidth) / 2;
  }, []);
  return (
    <nav
      ref={ref}
      aria-label={label}
      className="relative flex flex-wrap gap-2 max-sm:-mx-4 max-sm:flex-nowrap max-sm:overflow-x-auto max-sm:py-1 max-sm:pl-4 max-sm:pr-8 max-sm:[scrollbar-width:none] max-sm:[&>*]:shrink-0 scroll-fade-x"
    >
      {children}
    </nav>
  );
}
