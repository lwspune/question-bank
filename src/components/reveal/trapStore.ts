"use client";

import { useSyncExternalStore } from "react";
import type { TrapHit } from "@/lib/questions/commonTrap";

/**
 * The common trap for the bank card just answered (2026-12-03): the practice
 * route's `trap`, held for the one card it names. Its own slot beside the
 * teaching moment (momentStore): a fact about the question, not an offer.
 */
let current: TrapHit | null = null;
const listeners = new Set<() => void>();

export function showTrap(trap: TrapHit): void {
  current = trap;
  for (const l of listeners) l();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The trap's option letter for this card, or null. */
export function useTrap(questionId: string): string | null {
  return useSyncExternalStore(
    subscribe,
    () => (current?.questionId === questionId ? current.label : null),
    () => null
  );
}
