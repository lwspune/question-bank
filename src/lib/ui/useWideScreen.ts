"use client";

import { useEffect, useState } from "react";

/**
 * True from Tailwind's `sm` (640 px) up, after mount; false on the server and
 * on a phone. For a section that is a closed row on a phone and always open
 * from sm up: CSS does the showing, this keeps aria-expanded honest.
 */
export function useWideScreen(): boolean {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return wide;
}
