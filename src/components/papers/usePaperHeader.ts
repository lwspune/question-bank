"use client";

/**
 * A download box's "Print name and logo" (0394): what the institute has saved,
 * asked for once when a staff member opens the box, and this browser's choice.
 * `on` is what the box sends; the server prints a header only for staff whose
 * institute saved one, so a failed read here changes nothing that prints.
 */
import { useEffect, useState } from "react";
import { PAPER_HEADER_KEY, readPaperHeaderChoice, type PaperHeaderState } from "@/lib/institute/paperHeaderRules";

export type PaperHeaderControl = { state: PaperHeaderState | null; on: boolean; setOn: (on: boolean) => void };

export function usePaperHeader(enabled: boolean): PaperHeaderControl {
  const [state, setState] = useState<PaperHeaderState | null>(null);
  const [on, setOnState] = useState(true);

  useEffect(() => {
    if (!enabled) return;
    try {
      setOnState(readPaperHeaderChoice(window.localStorage.getItem(PAPER_HEADER_KEY)));
    } catch {
      // Storage blocked: stay on.
    }
    let live = true;
    fetch("/api/institute/paper-header", { cache: "no-store" })
      .then((r) => (r.ok ? (r.json() as Promise<PaperHeaderState>) : null))
      .then((s) => live && setState(s))
      .catch((e) => console.error("paper header read failed", e));
    return () => {
      live = false;
    };
  }, [enabled]);

  function setOn(next: boolean) {
    setOnState(next);
    try {
      window.localStorage.setItem(PAPER_HEADER_KEY, next ? "on" : "off");
    } catch {
      // Storage blocked (private mode): the choice lasts until the page closes.
    }
  }
  return { state: enabled ? state : null, on, setOn };
}
