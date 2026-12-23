"use client";

/**
 * The Step by step solution view (owner 2026-12-23, migration 0374,
 * lib/steps). The steps come out one at a time: a step with a check waits
 * behind it (three answers and Skip, V's own card), and a pick lets the next
 * steps out up to the next check. Every pick goes to POST /api/steps/answer
 * with how long the check was on screen, signed out too (keyed by the visitor
 * counter's browser id); the card says a wrong pick went on the Review list
 * only when the server says it did.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import BlockText from "@/components/math/BlockText";
import VCheckCard from "@/components/chat/VCheckCard";
import {
  STEP_KIND_LABEL,
  type StepCheck,
  type StepSet,
} from "@/lib/steps/core";
import type { ReplyCheck } from "@/lib/chat/checkLine";
import { siteVisitorId } from "@/lib/analytics/siteBeacon";

type Props = {
  set: StepSet;
  questionId: string;
  /** Where the solution is shown, as the answer route takes it. */
  surface: string;
};

function asCard(check: StepCheck, step: number): ReplyCheck {
  return {
    after: step,
    question: check.question,
    options: check.options,
    right: check.right,
  };
}

function labelOf(check: StepCheck): string {
  const kind = `${STEP_KIND_LABEL[check.kind]} check`;
  return check.conceptName ? `${kind} · ${check.conceptName}` : kind;
}

export default function StepByStep({ set, questionId, surface }: Props) {
  const [picks, setPicks] = useState<Record<number, number>>({});
  const [review, setReview] = useState<Record<number, boolean>>({});
  const shownAt = useRef<Record<number, number>>({});

  // Everything up to the first check not yet answered.
  let waitingAt: number | null = null;
  for (let k = 0; k < set.steps.length; k++) {
    if (set.steps[k].check && picks[k] === undefined) {
      waitingAt = k;
      break;
    }
  }
  const limit = waitingAt ?? set.steps.length;

  useEffect(() => {
    if (waitingAt !== null && shownAt.current[waitingAt] === undefined)
      shownAt.current[waitingAt] = Date.now();
  }, [waitingAt]);

  const answer = (step: number, pick: number) => {
    if (picks[step] !== undefined) return;
    setPicks((p) => ({ ...p, [step]: pick }));
    const started = shownAt.current[step];
    const seconds = started ? (Date.now() - started) / 1000 : null;
    void fetch("/api/steps/answer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        questionId,
        step,
        pick,
        seconds,
        surface,
        visitorId: siteVisitorId(),
      }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((json: { review?: boolean } | null) => {
        if (json?.review) setReview((r) => ({ ...r, [step]: true }));
      })
      .catch(() => {
        // Best effort: a lost pick never gets in the student's way.
      });
  };

  const card = (k: number) => {
    const check = set.steps[k].check!;
    return (
      <li key={`c${k}`} className="list-none">
        <VCheckCard
          check={asCard(check, k)}
          picked={picks[k] ?? null}
          onPick={(p) => answer(k, p)}
          label={labelOf(check)}
          rightLine="Right. Here is the step."
          review={review[k] === true}
          flushOnPhone
        />
      </li>
    );
  };

  return (
    <ol className="mt-2 space-y-2" aria-label="Solution, step by step">
      {set.steps.slice(0, limit).map((s, k) => (
        <StepRow
          key={k}
          n={k + 1}
          text={s.text}
          before={s.check ? card(k) : null}
        />
      ))}
      {waitingAt !== null && card(waitingAt)}
      {waitingAt !== null && (
        <li className="list-none font-sans text-xs text-muted-foreground">
          Step {waitingAt + 1} of {set.steps.length} is waiting for this check.
        </li>
      )}
    </ol>
  );
}

function StepRow({
  n,
  text,
  before,
}: {
  n: number;
  text: string;
  before: ReactNode;
}) {
  return (
    <>
      {before}
      <li className="flex list-none gap-2.5">
        <span
          className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-accent/15 font-sans text-[11px] font-semibold text-brand-accent"
          aria-hidden
        >
          {n}
        </span>
        <div className="min-w-0 flex-1 font-serif">
          <span className="sr-only">Step {n}. </span>
          <BlockText text={text} solution />
        </div>
      </li>
    </>
  );
}
