"use client";

/**
 * The card's Hint button, its panel and the hook that records it (migration
 * 0370, owner 2026-12-23). One copy for the bank card (/browse, the chapter
 * pages) and notes practice. When it shows is lib/questions/cardHint.
 *
 * Records, best effort: the first open per card ("hint_open", signed in or
 * out, our own counter) and what came next on that question ("hint_after":
 * right, wrong, or the answer opened instead). A signed-in student's steps also
 * land in user_activity (surface_viewed card_hint) with the question id, which
 * is what a later drill change can read.
 */
import { useCallback, useRef, useState } from "react";
import { ChevronDown, ChevronUp, Signpost } from "lucide-react";
import KatexRenderer from "@/components/math/KatexRenderer";
import { useSignedIn } from "@/components/auth/useSignedIn";
import { sendActivityOnce } from "@/lib/activity/clientBeacon";
import { trackFunnel, trackFunnelOnce } from "@/lib/analytics/trackFunnel";
import type { CardHintAction, CardHintFrom } from "@/lib/activity/clientEvents";
import { cn } from "@/lib/utils";

export function useCardHint(input: { questionId: string; from: CardHintFrom; exam: string }) {
  const { questionId, from, exam } = input;
  const [open, setOpen] = useState(false);
  // Opened at least once on this card: the mark after answering says "with a hint".
  const [used, setUsed] = useState(false);
  const reported = useRef(false);
  const { signedIn } = useSignedIn();

  const record = useCallback(
    (action: CardHintAction) => {
      if (signedIn) sendActivityOnce(`card_hint:${action}:${questionId}`, { kind: "surface_viewed", surface: "card_hint", action, from, questionId });
    },
    [signedIn, questionId, from]
  );

  const toggle = useCallback(() => {
    const next = !open;
    setOpen(next);
    if (next && !used) {
      setUsed(true);
      trackFunnelOnce("hint_open", `${from}:${questionId}`, { from, exam });
      record("open");
    }
  }, [open, used, from, questionId, exam, record]);

  /** The question was answered (or its answer opened): the hint closes, and after a hint the outcome is recorded once. */
  const answered = useCallback(
    (outcome: Exclude<CardHintAction, "open"> | null) => {
      setOpen(false);
      if (!used || reported.current || outcome === null) return;
      reported.current = true;
      trackFunnel("hint_after", { result: outcome, from });
      record(outcome);
    },
    [used, from, record]
  );

  return { open, used, toggle, answered };
}

/** First in the card's action row (owner, 2026-12-23): the nudge comes before the answer. */
export function HintButton({ open, onClick, panelId, className }: { open: boolean; onClick: () => void; panelId: string; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-controls={panelId}
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-brand-accent/45 px-3 py-1.5 text-sm font-semibold text-brand-accent transition-colors hover:bg-brand-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        open ? "bg-brand-accent/15" : "bg-brand-accent/5",
        className
      )}
    >
      <Signpost className="h-4 w-4" aria-hidden />
      {open ? "Hide hint" : "Hint"}
      {open ? <ChevronUp className="h-4 w-4" aria-hidden /> : <ChevronDown className="h-4 w-4" aria-hidden />}
    </button>
  );
}

/**
 * The hint itself, where the solution would open. `hints` is one entry per
 * chosen print language (lib/i18n/bilingual hintVersions, 0372): two for
 * "both", in the solution's order. `after` is the line under it, if any.
 */
export function HintPanel({ id, hints, after }: { id: string; hints: { lang?: string; text: string }[]; after?: string }) {
  return (
    <div id={id} className="rounded-xl border border-brand-accent/25 bg-brand-accent/5 p-3 text-sm motion-safe:animate-fade-in-up sm:p-4">
      <p className="flex items-center gap-1.5 font-sans text-xs font-bold uppercase tracking-wide text-brand-accent">
        <Signpost className="h-3.5 w-3.5" aria-hidden />
        Hint
      </p>
      {hints.map((h, i) => (
        <div key={h.lang ?? i} lang={h.lang} className={cn("mt-1.5 font-serif", i > 0 && "border-t border-dashed pt-1.5")}>
          <KatexRenderer text={h.text} />
        </div>
      ))}
      {after && <p className="mt-1.5 font-sans text-xs text-muted-foreground">{after}</p>}
    </div>
  );
}

/** The line under an open hint on a card that still waits for an answer. */
export const HINT_AFTER_MCQ = "Now pick an option above. Still stuck? Show solution has the full working.";
export const HINT_AFTER_OPEN = "Now try it yourself. Still stuck? The answer below has the full working.";
