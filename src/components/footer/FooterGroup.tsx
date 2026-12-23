"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWideScreen } from "@/lib/ui/useWideScreen";

/**
 * One footer column. On a phone it is a closed row that opens on a tap (UI
 * audit wave 1, 2026-12-23): open, the four columns ran about two and a half
 * phone screens on every page. From sm up it is always open, as before.
 *
 * The links stay in the server HTML either way (only hidden by CSS), so the
 * footer still links every hub for crawlers and the page stays cacheable.
 */
export default function FooterGroup({ title, children }: { title: string; children: ReactNode }) {
  const id = useId();
  const [tapped, setTapped] = useState(false);
  // From sm up the column is always shown, so aria-expanded says so too.
  const open = useWideScreen() || tapped;

  return (
    <div className="max-sm:border-t">
      <h2 className="text-[11px] font-medium uppercase tracking-wide text-foreground/70 sm:mb-2">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setTapped((v) => !v)}
          className="flex w-full items-center justify-between rounded text-left uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring max-sm:min-h-11 sm:pointer-events-none"
        >
          {title}
          <ChevronDown className={cn("h-4 w-4 transition-transform sm:hidden", open && "rotate-180")} aria-hidden />
        </button>
      </h2>
      <div id={id} className={cn(!open && "max-sm:hidden", "max-sm:pb-3")}>
        {children}
      </div>
    </div>
  );
}
