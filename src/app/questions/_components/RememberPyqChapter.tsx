"use client";

import { useEffect } from "react";
import {
  LAST_PYQ_CHAPTER_EVENT,
  LAST_PYQ_CHAPTER_KEY,
  parseLastChapters,
  rememberLastChapter,
  serializeLastChapters,
} from "@/lib/pyqs/lastChapter";

/**
 * Remembers this chapter as the one to come back to in its exam (owner,
 * 2026-12-04: on this device only). The PYQs tab and the exam page's Continue
 * card read it. Renders nothing.
 */
export default function RememberPyqChapter({ examSlug, href, title }: { examSlug: string; href: string; title: string }) {
  useEffect(() => {
    try {
      const map = parseLastChapters(window.localStorage.getItem(LAST_PYQ_CHAPTER_KEY));
      window.localStorage.setItem(LAST_PYQ_CHAPTER_KEY, serializeLastChapters(rememberLastChapter(map, { examSlug, href, title }, Date.now())));
      window.dispatchEvent(new Event(LAST_PYQ_CHAPTER_EVENT));
    } catch {
      /* storage unavailable: nothing remembered, the tab opens the exam page */
    }
  }, [examSlug, href, title]);
  return null;
}
