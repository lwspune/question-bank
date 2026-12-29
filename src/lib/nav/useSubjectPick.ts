"use client";

import { useEffect, useRef } from "react";
import { parseSubjectHash, SUBJECT_PICK_EVENT } from "@/lib/nav/subjectPick";

/** Longer than the phone menu takes to close: closing it returns focus, and with it the scroll, to its button. */
const AFTER_MENU_MS = 400;

/**
 * Calls `onPick` with the subject the shared menu asked for: the address's
 * `#subject=` on arrival, or a tap while this page is already open. Then brings
 * the list into view. Call it AFTER the effect that restores the remembered
 * tab, so the asked-for subject wins.
 */
export function useSubjectPick(onPick: (key: string) => boolean, list: React.RefObject<HTMLElement | null>) {
  const latest = useRef(onPick);
  useEffect(() => {
    latest.current = onPick;
  });
  useEffect(() => {
    let timer: number | undefined;
    const pick = (key: string | null) => {
      if (!key || !latest.current(key)) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => list.current?.scrollIntoView({ block: "start" }), AFTER_MENU_MS);
    };
    pick(parseSubjectHash(window.location.hash));
    const onEvent = (e: Event) => pick((e as CustomEvent<string>).detail);
    window.addEventListener(SUBJECT_PICK_EVENT, onEvent);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(SUBJECT_PICK_EVENT, onEvent);
    };
  }, [list]);
}
