"use client";

/**
 * "Can I check your basics?" in V's window (0398, lib/basics/check): the offer,
 * the three questions one at a time, then the topic to learn. The window keeps
 * the state on V's turn, so closing V does not lose the place; this draws it.
 */
import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import { BASICS_BUTTONS, BASICS_OFFER_LINE, conceptLabel, verdictOf } from "@/lib/basics/check";
import { backHref } from "@/lib/basics/back";
import type { Basic } from "@/lib/basics/plan";
import VCheckCard from "./VCheckCard";
import VReplyChoices from "./VReplyChoices";
import { VTurnHead } from "./VFace";
import { MESSAGE_IN, USER_BUBBLE, V_BUBBLE } from "./chatStyles";

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";
const FILLED = `inline-flex min-h-9 items-center gap-1.5 rounded-full bg-brand px-3.5 py-1.5 text-xs font-semibold text-brand-foreground shadow-sm transition-colors hover:bg-brand/90 disabled:pointer-events-none disabled:opacity-50 ${FOCUS}`;
const LINK = `rounded font-medium text-brand-accent underline underline-offset-2 ${FOCUS}`;

export type BasicsTurn = {
  set: Basic[];
  state: "offer" | "asking" | "done";
  /** The question on screen, 0-based. */
  at: number;
  /** An answer for each question so far (0 to 2, or CHECK_SKIP). */
  picks: number[];
  /** What the student said to the offer: the choice tapped, or their own typed yes or no. */
  said?: string;
  /** False once a pick could not be kept: V then does not say it is on Home. */
  saved: boolean;
};

export default function VBasicsCheck({
  basics,
  busy,
  replyBelow,
  onAnswer,
  onPick,
  onNext,
  onLearn,
  onGrow,
}: {
  basics: BasicsTurn;
  busy: boolean;
  /** V's explanation comes next in this same turn, so V's face goes above it. */
  replyBelow: boolean;
  onAnswer: (answer: "yes" | "no" | "stop") => void;
  onPick: (pick: number, seconds: number) => void;
  onNext: () => void;
  /** Learn it now was tapped: V's window closes. */
  onLearn: () => void;
  /** The check grew: keep the list scrolled to the bottom. */
  onGrow: () => void;
}) {
  const { set, state, at, picks } = basics;
  const shownAt = useRef(0);
  const box = useRef<HTMLDivElement>(null);
  const seen = useRef(false);
  useEffect(() => {
    shownAt.current = Date.now();
    // A new question takes the focus, so a keyboard or screen reader does not stay on a button that has gone.
    if (seen.current && state === "asking") box.current?.focus({ preventScroll: true });
    seen.current = true;
  }, [at, state]);
  useEffect(() => {
    onGrow();
    // onGrow is fresh each render; the place in the check drives this.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [at, state, picks.length]);

  const offerLine = <div className={`${V_BUBBLE} w-fit max-w-full font-medium`}>{BASICS_OFFER_LINE}</div>;
  if (state === "offer") {
    return (
      <div>
        {offerLine}
        <VReplyChoices
          label={BASICS_OFFER_LINE}
          choices={[
            { key: "yes", text: BASICS_BUTTONS.yes, onTap: () => onAnswer("yes"), disabled: busy },
            { key: "no", text: BASICS_BUTTONS.no, onTap: () => onAnswer("no"), disabled: busy },
          ]}
        />
      </div>
    );
  }
  // The offer and what they said to it stay in the chat.
  const exchange = basics.said ? (
    <div className="space-y-3 pb-1.5">
      {offerLine}
      <div className={`${USER_BUBBLE} ${MESSAGE_IN}`}>{basics.said}</div>
    </div>
  ) : null;

  if (state === "asking") {
    const basic = set[at];
    const picked = picks[at];
    return (
      <div>
        {exchange}
        <div ref={box} tabIndex={-1} className="outline-none">
          <VCheckCard
            key={basic.checkId}
            check={{ ...basic, after: 1 }}
            picked={picked ?? null}
            onPick={(p) => onPick(p, (Date.now() - shownAt.current) / 1000)}
            label={`Basics ${at + 1} of ${set.length} · ${conceptLabel(basic.concept ?? basic.checkId, basic.conceptName)}`}
            rightLine="Right."
            review={false}
            flushOnPhone
          />
          <div className="mt-1.5 flex flex-wrap items-center gap-3">
            {picked !== undefined && (
              <button type="button" onClick={onNext} className={FILLED}>
                {at === set.length - 1 ? "See how you did" : "Next"}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </button>
            )}
            {!(picked !== undefined && at === set.length - 1) && (
              <button type="button" onClick={() => onAnswer("stop")} className={`min-h-9 px-1 text-xs ${LINK}`}>
                {BASICS_BUTTONS.stop}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const verdict = verdictOf(set, picks, basics.saved);
  if (!verdict)
    return exchange ? (
      <div>
        {exchange}
        {replyBelow && <VTurnHead avatar="talk" />}
      </div>
    ) : null;
  return (
    <div>
      {exchange}
      {exchange && <VTurnHead avatar="talk" />}
      <div className={`${V_BUBBLE} w-full max-w-full space-y-2`} aria-live="polite">
        <p className="font-semibold">{verdict.line}</p>
        <ul className="divide-y border-y">
          {verdict.rows.map((r) => (
            <li key={r.concept} className="flex items-start gap-2 py-1.5">
              {r.result === "right" ? (
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-result-right" aria-hidden />
              ) : (
                <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-result-wrong" aria-hidden />
              )}
              <span className="min-w-0 flex-1">{r.name}</span>
              <span className="shrink-0 text-xs font-semibold leading-5">{r.result === "right" ? "Right" : "To learn"}</span>
            </li>
          ))}
        </ul>
        {verdict.added && (
          <p>
            I&apos;ve added {verdict.added === "one" ? "it" : "them"} to <strong>Back to basics</strong> on your Home.
          </p>
        )}
        {verdict.added && verdict.learn && (
          <Link href={backHref(verdict.learn)} prefetch={false} onClick={onLearn} className={`inline-flex min-h-9 items-center ${LINK}`}>
            {BASICS_BUTTONS.learn}
          </Link>
        )}
      </div>
    </div>
  );
}
