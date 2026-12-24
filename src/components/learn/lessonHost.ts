"use client";

import { createContext, type RefObject } from "react";

/**
 * The element a lesson page fills the screen with (2026-12-24), held by LessonPlayer around the
 * lesson so full screen survives a lesson loaded in place: the browser drops full screen when the
 * element in it leaves the page, and the stage is replaced with every lesson. Absent in V, whose
 * lesson window already fills the screen and swaps lessons inside it.
 */
export type LessonHost = {
  ref: RefObject<HTMLDivElement | null>;
  /** Covering the page, where the browser has no full screen (iPhone). */
  covering: boolean;
  setCovering: (on: boolean) => void;
  /** In the browser's full screen or covering the page. */
  filled: boolean;
  /** Back to the page, from either. */
  exit: () => void;
};

export const LessonHostContext = createContext<LessonHost | null>(null);

export const subscribeFullscreen = (cb: () => void) => {
  document.addEventListener("fullscreenchange", cb);
  return () => document.removeEventListener("fullscreenchange", cb);
};
