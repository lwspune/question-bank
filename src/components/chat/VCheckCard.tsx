"use client";

/**
 * The check inside V's explanation or after its hint (check as it goes,
 * migration 0373, 2026-12-23; lib/chat/checkLine.ts). A short question, three
 * answers and Skip. A tap marks the answer right or wrong with an icon and a
 * word, never colour alone, marks the right one, and shows the line on why a
 * wrong answer is wrong. The window keeps the pick (`picked`) and sends it to
 * /api/chat/check; the card only draws it.
 *
 * The question card's Step by step view (lib/steps, 0374) draws the same card
 * with its own label and right line, and says the question went on the Review
 * list only once the server says so (`review`): a signed-out visitor has none.
 */
import { Check, ListChecks, X } from "lucide-react";
import { CHECK_SKIP, checkPickResult, type ReplyCheck } from "@/lib/chat/checkLine";
import Link from "next/link";
import { backHref } from "@/lib/basics/back";
import VReplyText from "./VReplyText";

const OPTION =
  "flex w-full items-start gap-2 rounded-xl border px-3 py-2 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/**
 * The card's box. Inside Step by step on a phone (`flushOnPhone`, owner
 * 2026-12-23) it drops the side padding and full border for a bar on the left,
 * so the options get the width; from sm up, and in V's chat, the full box.
 */
export function checkBoxClass(flushOnPhone = false): string {
  return flushOnPhone
    ? "w-full max-w-full bg-accent/40 border-0 border-l-[3px] border-l-brand-accent rounded-r-xl py-3 pl-2.5 pr-0 sm:rounded-2xl sm:border sm:border-brand-accent/25 sm:p-3"
    : "w-full max-w-full rounded-2xl border border-brand-accent/25 bg-accent/40 p-3";
}

export default function VCheckCard({
  check,
  picked,
  onPick,
  label = "Quick check",
  rightLine,
  review = true,
  flushOnPhone = false,
  learn = null,
  roomy = false,
}: {
  check: ReplyCheck;
  /** The answer tapped (0 to 2), CHECK_SKIP for Skip, null while it waits. */
  picked: number | null;
  onPick: (pick: number) => void;
  /** The card's title (Step by step: the check's kind and concept). */
  label?: string;
  /** The line under a right pick; V's own by default. */
  rightLine?: string;
  /** Whether a wrong pick put the question on the Review list. */
  review?: boolean;
  /** Step by step on a phone: a bar on the left in place of the full box (checkBoxClass). */
  flushOnPhone?: boolean;
  /** The idea the wrong pick put in Back to basics (0398), once the server says so. */
  learn?: { concept: string; name: string } | null;
  /** The card on a page of its own (Study with V): every tap 44 px high. */
  roomy?: boolean;
}) {
  const result = picked === null ? null : checkPickResult(check, picked);
  const waiting = result === null;
  const why = result === "wrong" && picked !== null ? check.options[picked]?.why : null;

  return (
    <div className={checkBoxClass(flushOnPhone)} role="group" aria-label={label}>
      <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-brand-accent">
        <ListChecks className="h-3.5 w-3.5" aria-hidden />
        {label}
      </p>
      <div className="mb-2 font-medium text-foreground">
        <VReplyText text={check.question} />
      </div>
      <div className="space-y-1.5">
        {check.options.map((o, k) => {
          const isRight = k === check.right;
          const isPicked = k === picked;
          const mark = !waiting && (isRight || isPicked);
          const tone = !mark
            ? "border-border bg-card"
            : isRight
              ? "border-emerald-600/60 bg-emerald-50 dark:border-emerald-400/50 dark:bg-emerald-950/40"
              : "border-rose-600/60 bg-rose-50 dark:border-rose-400/50 dark:bg-rose-950/40";
          return (
            <button
              key={k}
              type="button"
              disabled={!waiting}
              onClick={() => onPick(k)}
              aria-pressed={isPicked}
              className={`${OPTION} ${roomy ? "min-h-11 items-center" : ""} ${tone} ${waiting ? "hover:bg-accent" : "cursor-default"}`}
            >
              <span className="min-w-0 flex-1">
                <VReplyText text={o.text} />
              </span>
              {mark && (
                <span
                  className={`inline-flex shrink-0 items-center gap-1 text-xs font-semibold ${
                    isRight ? "text-emerald-700 dark:text-emerald-300" : "text-rose-700 dark:text-rose-300"
                  }`}
                >
                  {isRight ? <Check className="h-3.5 w-3.5" aria-hidden /> : <X className="h-3.5 w-3.5" aria-hidden />}
                  {isRight ? (isPicked ? "Right" : "Answer") : "Your pick"}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div aria-live="polite" className="mt-2 text-xs">
        {waiting ? (
          <button
            type="button"
            onClick={() => onPick(CHECK_SKIP)}
            className={`inline-flex ${roomy ? "min-h-11" : "min-h-8"} items-center rounded px-1 font-medium text-muted-foreground underline underline-offset-2 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`}
          >
            Skip
          </button>
        ) : result === "right" ? (
          <p className="font-medium text-foreground">
            {rightLine ?? (check.after === 0 ? "Right. Now try the question." : "Right. On to the next step.")}
          </p>
        ) : result === "wrong" ? (
          <div className="text-foreground">
            <p className="font-medium">{review ? "Not quite. This question is now on your Review list." : "Not quite."}</p>
            {why && (
              <div className="mt-0.5 text-muted-foreground">
                <VReplyText text={why} />
              </div>
            )}
            {learn && (
              <p className="mt-1">
                I&apos;ve added{" "}
                <Link
                  href={backHref(learn.concept)}
                  prefetch={false}
                  className="rounded font-medium text-brand-accent underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {learn.name}
                </Link>{" "}
                to Back to basics on your Home.
              </p>
            )}
          </div>
        ) : (
          <p className="text-muted-foreground">Skipped. The answer is marked above.</p>
        )}
      </div>
    </div>
  );
}
