"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { toast } from "sonner";
import MathText from "./MathText";
import MathBlockText from "./MathBlockText";
import SignInLink from "@/components/reveal/SignInLink";
import { askVAbout } from "@/lib/chat/askVEvent";
import type { CardQuestion } from "@/lib/chat/questionCard";
import { NEXT_QUESTION_LABEL, followUpAskDetail, followUpCardCopy } from "@/lib/chat/followUp";
import { parseVPassOffer, type VPassOffer as Offer } from "@/lib/chat/passOffer";
import { liftDailyLimit } from "@/components/reveal/useRevealMeter";
import VPassOffer from "./VPassOffer";
import { noteStudyQuestion } from "@/lib/studyTime/clientStore";
import { noteAnswered } from "@/lib/chat/onScreen";

type Result = { correct: boolean; answer: string } | { offer: Offer } | null;

const OPTION =
  "flex w-full items-start gap-2 rounded-lg border bg-background px-3 py-2 text-left text-sm transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default disabled:hover:bg-background";
const ACTION =
  "inline-flex items-center rounded-lg border bg-card px-3 py-1.5 text-sm font-semibold text-brand-accent transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
/** "Next question" after a right follow-up: filled blue, the nudge (2026-12-08). */
const NEXT =
  "inline-flex items-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-sm font-semibold text-brand-foreground shadow-sm transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

/**
 * A bank question inside V (2026-10-19, study-partner Phase 1).
 * - "try": a similar question to answer here. The pick is checked on the
 *   server (POST /api/chat/question), where it is one of the day's free
 *   answers; then "Ask V why" explains it.
 * - "confirm": the closest match to a pasted question. The student says
 *   whether it is theirs, so V never explains the wrong one.
 * Past the day's free answers the card offers the pass in place (2026-10-28),
 * and once it is bought checks the pick it was holding.
 * - `after` (2026-11-10, V_LEARNING_LOOP.md step 2): the question V explained
 *   before "One more like this". Sent with the pick, so the server can link
 *   the two; the result line then says what the student showed, a right pick
 *   offers another (`onMore`), and a wrong one asks V where it went wrong,
 *   with V told which question it explained before.
 * - `onNotMine` (photo questions, 0364): on a photo's match, "No, it is
 *   another one" also tells V, which then explains the concept instead.
 * - `bare` (2026-12-24): drawn inside a panel that is already the frame (the
 *   stuck offer's question to try), so no border of its own, and a load
 *   failure says so instead of leaving the panel empty.
 * - `onAsk`: called as the student taps the follow-up Ask V button, before V
 *   opens, so a panel holding the card can close first.
 */
export default function VQuestionCard({
  id,
  kind,
  after,
  onMore,
  onNavigate,
  heading,
  again = false,
  onNotMine,
  bare = false,
  onAsk,
}: {
  id: string;
  kind: "try" | "confirm";
  after?: string;
  onMore?: () => void;
  onNavigate?: () => void;
  /** In place of "Try this one": a chapter lesson's question is "Your turn" (2026-11-21). */
  heading?: string;
  /** The student's own mistake, asked again (2026-11-23): one line says so under the heading. */
  again?: boolean;
  /** A photo's match (0364): "No, it is another one" tells V too. */
  onNotMine?: () => void;
  bare?: boolean;
  onAsk?: () => void;
}) {
  const [q, setQ] = useState<CardQuestion | null>(null);
  const [failed, setFailed] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const [result, setResult] = useState<Result>(null);
  const [dismissed, setDismissed] = useState(false);
  const [signIn, setSignIn] = useState(false);
  const [moreTaken, setMoreTaken] = useState(false);

  useEffect(() => {
    let live = true;
    fetch(`/api/chat/question?id=${encodeURIComponent(id)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j: { question: CardQuestion }) => live && setQ(j.question))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [id]);

  async function answer(label: string) {
    if (picked) return;
    setPicked(label);
    await check(label);
  }

  async function check(label: string) {
    // The study clock puts the time around this answer on its chapter. At the
    // answer, not on mount: reopening V re-mounts old cards.
    noteStudyQuestion(id);
    try {
      const res = await fetch("/api/chat/question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, chose: label, ...(after ? { after } : {}) }),
      });
      if (res.status === 401) {
        setSignIn(true);
        setPicked(null);
        return;
      }
      const j = (await res.json().catch(() => ({}))) as { ok?: boolean; correct?: boolean; answer?: string; limit?: number; pass?: unknown; error?: string };
      const offer = parseVPassOffer({ limit: j.limit, pass: j.pass });
      if (offer) setResult({ offer });
      else if (j.ok && typeof j.correct === "boolean" && j.answer) {
        setResult({ correct: j.correct, answer: j.answer });
        noteAnswered(id, label);
      }
      else throw new Error(j.error ?? "not checked");
    } catch {
      setPicked(null);
      toast.error("Could not check that answer. Please try again.");
    }
  }

  if (failed && bare) {
    return (
      <p className="font-sans text-sm text-muted-foreground" role="alert">
        Could not load the question. Close and try again.
      </p>
    );
  }
  if (failed || dismissed) return null;
  if (!q) return <div className={bare ? "h-32 animate-pulse rounded-xl bg-muted/40" : "mt-2 h-24 animate-pulse rounded-xl border bg-muted/40"} aria-hidden />;

  return (
    <div
      className={bare ? "space-y-3 text-[15px]" : "mt-2 space-y-2 rounded-xl border bg-card p-3 text-sm shadow-sm"}
      aria-label={kind === "try" ? "A question to try" : "Is this your question?"}
    >
      {kind === "try" && heading ? (
        // A lesson's check question reads as a turn, not a suggestion (mockup's "YOUR TURN", owner 2026-11-21).
        <p className="text-xs text-muted-foreground">
          <span className="font-bold uppercase tracking-wide text-brand-accent">{heading}</span> · {q.where}
        </p>
      ) : (
        <p className="text-xs font-medium text-muted-foreground">{kind === "try" ? `Try this one · ${q.where}` : `Is this your question? · ${q.where}`}</p>
      )}
      {kind === "try" && again && <p className="text-xs text-muted-foreground">You got this one wrong before. Try it again.</p>}
      {q.context && (
        <div className="whitespace-pre-wrap font-serif text-muted-foreground">
          <MathBlockText text={q.context} />
        </div>
      )}
      <div className="whitespace-pre-wrap font-serif">
        <MathBlockText text={q.text} />
      </div>
      {q.imageUrl && (
        // A question figure from our own storage, the same file the card on the site shows.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={q.imageUrl} alt="Figure for this question" className="max-h-48 rounded border bg-white object-contain" />
      )}

      {kind === "try" && (
        <div className="space-y-1.5" role="group" aria-label="Options">
          {q.options.map((o) => {
            const graded = result && "correct" in result;
            const isKey = graded && o.label === result.answer;
            const isWrongPick = graded && o.label === picked && !result.correct;
            return (
              <button
                key={o.label}
                type="button"
                disabled={picked !== null}
                onClick={() => void answer(o.label)}
                aria-label={`Option ${o.label}`}
                className={`${OPTION} ${isKey ? "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40" : ""} ${isWrongPick ? "border-red-600 bg-red-50 dark:bg-red-950/40" : ""}`}
              >
                <span className="font-semibold">({o.label})</span>
                <span className="font-serif">
                  <MathText text={o.text} />
                </span>
                {isKey && <CheckCircle2 className="ml-auto h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-label="Correct answer" />}
                {isWrongPick && <XCircle className="ml-auto h-4 w-4 shrink-0 text-red-700 dark:text-red-400" aria-label="Your pick" />}
              </button>
            );
          })}
        </div>
      )}

      {signIn && (
        <p>
          <SignInLink className="font-semibold text-brand-accent underline underline-offset-2">Sign in</SignInLink>{" "}
          to answer and get explanations.
        </p>
      )}
      {result && "offer" in result && picked && (
        <VPassOffer
          offer={result.offer}
          onNavigate={onNavigate}
          onPaid={() => {
            liftDailyLimit();
            setResult(null);
            void check(picked);
          }}
        />
      )}
      {result && "correct" in result && (() => {
        const copy = followUpCardCopy(result, Boolean(after));
        return (
          <div className="flex flex-wrap items-center gap-2" role="status">
            <span className="font-semibold">{copy.line}</span>
            <button
              type="button"
              className={ACTION}
              onClick={() => {
                onAsk?.();
                askVAbout(followUpAskDetail(id, picked, result, after));
              }}
            >
              {copy.askLabel}
            </button>
            {copy.offerMore && onMore && !moreTaken && (
              <button
                type="button"
                className={NEXT}
                onClick={() => {
                  setMoreTaken(true);
                  onMore();
                }}
              >
                <ArrowRight className="h-4 w-4" aria-hidden />
                {NEXT_QUESTION_LABEL}
              </button>
            )}
          </div>
        );
      })()}

      {kind === "confirm" && (
        <div className="flex flex-wrap gap-2">
          <button type="button" className={ACTION} onClick={() => askVAbout({ questionId: id, chose: null, explainNow: true })}>
            Yes, explain this one
          </button>
          <button
            type="button"
            className="inline-flex items-center rounded-lg px-3 py-1.5 text-sm text-muted-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => {
              setDismissed(true);
              onNotMine?.();
            }}
          >
            No, it is another one
          </button>
        </div>
      )}
    </div>
  );
}
