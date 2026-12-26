"use client";

import { comeBackText, type ComeBack } from "@/lib/chat/comeBack";
import { MESSAGE_IN, V_BUBBLE } from "./chatStyles";
import { VTurnHead } from "./VFace";

/**
 * V comes back (lib/chat/comeBack.ts, 2026-12-26), in V's window: shown in
 * place of the "Your day" card the first time V opens while today's offer
 * waits. Try one puts a question from the same topic in the chat; Not now
 * sets it aside for the day, and the day card shows.
 */
export default function VComeBackCard({
  offer,
  disabled,
  onTry,
  onLater,
}: {
  offer: ComeBack;
  disabled: boolean;
  onTry: () => void;
  onLater: () => void;
}) {
  return (
    <div className="mt-2 space-y-2">
      <div className={MESSAGE_IN}>
        <VTurnHead avatar="talk" />
        <div className={`${V_BUBBLE} w-fit max-w-full`}>{comeBackText(offer)}</div>
      </div>
      <div className={`flex flex-wrap gap-2 pl-9 ${MESSAGE_IN}`} role="group" aria-label="Try a question like it?">
        <button
          type="button"
          onClick={onTry}
          disabled={disabled}
          className="inline-flex min-h-9 items-center rounded-full bg-brand px-3.5 py-1.5 text-sm font-semibold text-brand-foreground shadow-sm transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
        >
          Try one
        </button>
        <button
          type="button"
          onClick={onLater}
          disabled={disabled}
          className="inline-flex min-h-9 items-center rounded-full border border-brand-accent/40 bg-card px-3.5 py-1.5 text-sm font-semibold text-brand-accent shadow-sm transition-colors hover:bg-brand-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
        >
          Not now
        </button>
      </div>
    </div>
  );
}
