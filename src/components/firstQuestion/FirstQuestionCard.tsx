"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import QuestionCard from "@/app/browse/QuestionCard";
import { Button } from "@/components/ui/button";
import { FIRST_QUESTION_COPY, type FirstQuestionRequest } from "@/lib/firstQuestion/rules";
import type { QuestionRow } from "@/lib/questions/query";

/**
 * One question on day one (experiment "first-question", lib/firstQuestion/rules).
 * Asks /api/first-question once; the server decides whether this account gets
 * a card, and a "no" (204) or any failure renders nothing, so the box around
 * it is exactly as before. The question is the bank's own card on the bank
 * surface: the answer counts toward the day's limit and a miss goes to Fix
 * your mistakes, as on /browse.
 */
export default function FirstQuestionCard({
  request,
  variant,
  onShown,
  onEmpty,
  onDone,
}: {
  request: FirstQuestionRequest;
  /** "paper": a whole paper's first question. "set": a /browse selection's. "welcome": the welcome step. */
  variant: "paper" | "set" | "welcome";
  /** A card came back and is on screen. */
  onShown?: () => void;
  /** No card for this account (or the read failed): the welcome step moves on. */
  onEmpty?: () => void;
  /** The welcome step's Continue / Skip. */
  onDone?: () => void;
}) {
  const [state, setState] = useState<"loading" | "empty" | { question: QuestionRow; nextHref: string | null }>("loading");
  const asked = useRef(false);
  const body = JSON.stringify(request);

  useEffect(() => {
    if (asked.current) return;
    asked.current = true;
    void (async () => {
      try {
        const res = await fetch("/api/first-question", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body,
        });
        if (res.status !== 200) throw new Error(String(res.status));
        const data = (await res.json()) as { question: QuestionRow; nextHref: string | null };
        setState({ question: data.question, nextHref: data.nextHref });
        onShown?.();
      } catch {
        setState("empty");
        onEmpty?.();
      }
    })();
    // Asked once per mount; the callbacks are read at that moment.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [body]);

  if (state === "empty") return null;
  if (state === "loading") {
    return variant === "welcome" ? (
      <div className="flex min-h-[160px] items-center justify-center">
        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" aria-label="Loading a question" />
      </div>
    ) : null;
  }

  const copy = FIRST_QUESTION_COPY;
  const title = variant === "welcome" ? copy.welcomeStep : variant === "paper" ? copy.downloadTitle : copy.setTitle;
  const lead = variant === "welcome" ? copy.welcomeLead : variant === "paper" ? copy.downloadLead : copy.setLead;

  return (
    <section aria-labelledby="first-question-title" className="space-y-3">
      <div>
        <h2 id="first-question-title" className="text-sm font-semibold tracking-tight">
          {title}
        </h2>
        <p className="text-xs text-muted-foreground">{lead}</p>
      </div>
      {/* On the welcome step the card sits in the welcome panel (p-6 on a
          phone, ExamOnboarding): there it runs flush to the panel's edges,
          not as a card in a card (2026-12-21). */}
      <div className={variant === "welcome" ? "max-sm:-mx-6" : undefined}>
        <QuestionCard
          question={state.question}
          index={1}
          canEdit={false}
          supabaseUrl={process.env.NEXT_PUBLIC_SUPABASE_URL!}
          hideCart
          defaultExpanded
          flushOnPhone={variant === "welcome"}
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {variant === "welcome" && (
          <Button type="button" variant="brand" className="h-11 rounded-xl" onClick={onDone}>
            {copy.continue}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Button>
        )}
        {state.nextHref && (
          <Button asChild variant={variant === "welcome" ? "ghost" : "brandOutline"} className="h-11 rounded-xl">
            <Link href={state.nextHref} prefetch={false}>
              {copy.next}
              {variant !== "welcome" && <ArrowRight className="h-4 w-4" aria-hidden />}
            </Link>
          </Button>
        )}
      </div>
    </section>
  );
}
