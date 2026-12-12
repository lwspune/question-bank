"use client";

import { useId, useMemo, useState } from "react";
import { Check, ExternalLink, ListChecks, X } from "lucide-react";
import { toast } from "sonner";
import { FigureFrame } from "@/components/learn/FigureFrame";
import { FigureView } from "@/components/learn/FigureView";
import { RenderedInlineNodes, RenderedRichText } from "@/components/learn/RenderedRichText";
import { SolutionPanel } from "@/components/learn/SolutionReveal";
import type { DiagnoseSource, VerdictView } from "@/lib/diagnose/run";
import type { ProbeFeedback, RunView } from "@/lib/diagnose/service";
import { displayOrder } from "@/lib/learn/engine/optionOrder";

/**
 * "Find what's missing" under a wrong answer (knowledge-graph pilot, 2026-12-12): up to three
 * short Learn questions on the basics the missed question is built on, then the most basic
 * one the student is missing, with its lesson; or that their basics look fine; or that it
 * could not tell. Optional and one tap away: nothing happens until the student asks.
 *
 * Every answer is graded on the server (/api/diagnose/answer): the questions arrive without
 * their keys. Probe answers do not count towards Learn progress (owner, "keep separate").
 */

const ACTION =
  "inline-flex items-center gap-1.5 rounded-lg border bg-card px-3 py-1.5 text-sm font-semibold text-brand-accent transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60";
const ok = "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40";
const bad = "border-red-600 bg-red-50 dark:bg-red-950/40";

type Reply<T> = { ok?: boolean; data?: T; error?: string };

async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const j = (await res.json().catch(() => ({}))) as Reply<T>;
  if (!res.ok || !j.ok || j.data === undefined) throw new Error(j.error ?? "Something went wrong.");
  return j.data;
}

export default function FindWhatsMissing({ questionId, source }: { questionId: string; source: DiagnoseSource }) {
  const [view, setView] = useState<RunView | null>(null);
  const [busy, setBusy] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<ProbeFeedback | null>(null);
  // The view after the answer shown: the next question, or the verdict.
  const [next, setNext] = useState<RunView | null>(null);
  const [solutionOpen, setSolutionOpen] = useState(false);
  const solutionId = useId();
  const panelId = useId();

  async function start() {
    setBusy(true);
    try {
      setView(await post<RunView>("/api/diagnose/start", { questionId, source }));
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not start the check.");
    } finally {
      setBusy(false);
    }
  }

  async function answer(key: string) {
    if (!view?.probe || picked || busy) return;
    setPicked(key);
    setBusy(true);
    try {
      const out = await post<{ answer: ProbeFeedback | null; view: RunView }>("/api/diagnose/answer", { runId: view.runId, key });
      if (out.answer) {
        setFeedback(out.answer);
        setNext(out.view);
      } else {
        // Already answered (another tab): move on to where the run stands.
        moveTo(out.view);
      }
    } catch (e) {
      setPicked(null);
      toast.error(e instanceof Error ? e.message : "Could not check that answer.");
    } finally {
      setBusy(false);
    }
  }

  function moveTo(v: RunView) {
    setView(v);
    setNext(null);
    setPicked(null);
    setFeedback(null);
    setSolutionOpen(false);
  }

  const options = useMemo(() => (view?.probe ? displayOrder(view.probe.item.options, view.probe.seed) : []), [view]);

  if (!view) {
    return (
      <button type="button" className={ACTION} onClick={() => void start()} disabled={busy} aria-controls={panelId}>
        <ListChecks className="h-4 w-4" aria-hidden />
        {busy ? "Starting..." : "Find what's missing"}
        <span className="font-normal text-muted-foreground">(3 quick questions)</span>
      </button>
    );
  }

  if (view.verdict) return <VerdictCard id={panelId} runId={view.runId} verdict={view.verdict} />;

  const probe = view.probe!;
  const labelOf = (key: string) => options.find((o) => o.key === key)?.label ?? key;

  return (
    <section id={panelId} className="w-full space-y-2 rounded-xl border bg-card p-3 text-sm shadow-sm" aria-label="Find what's missing">
      <p className="text-xs text-muted-foreground">
        <span className="font-bold uppercase tracking-wide text-brand-accent">Question {probe.n}</span> of up to {probe.of} · on the basics this
        question needs. It does not count anywhere.
      </p>
      <div className="font-serif">
        <RenderedRichText blocks={probe.item.stem} />
      </div>
      {probe.item.figure && (
        <FigureFrame>
          <FigureView figure={probe.item.figure} className="h-auto w-full" />
        </FigureFrame>
      )}
      <div className="space-y-1.5" role="group" aria-label="Options">
        {options.map((o) => {
          const isKey = feedback?.correctKey === o.key;
          const isWrongPick = feedback && picked === o.key && !feedback.correct;
          return (
            <button
              key={o.key}
              type="button"
              disabled={picked !== null}
              onClick={() => void answer(o.key)}
              aria-label={`Option ${o.label}`}
              className={`flex w-full items-start gap-2 rounded-lg border bg-background px-3 py-2 text-left text-sm transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default disabled:hover:bg-background ${isKey ? ok : ""} ${isWrongPick ? bad : ""}`}
            >
              <span className="font-semibold">({o.label})</span>
              <span className="min-w-0 flex-1 font-serif">
                <RenderedInlineNodes nodes={o.text} />
              </span>
              {isKey && <Check className="ml-auto h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-label="Correct answer" />}
              {isWrongPick && <X className="ml-auto h-4 w-4 shrink-0 text-red-700 dark:text-red-400" aria-label="Your answer" />}
            </button>
          );
        })}
      </div>

      {feedback && next && (
        <div className="space-y-2" role="status">
          <p className={feedback.correct ? "font-semibold text-emerald-700 dark:text-emerald-400" : "font-semibold text-red-700 dark:text-red-400"}>
            {feedback.correct ? "Right." : `Not quite. The answer is (${labelOf(feedback.correctKey)}).`}
          </p>
          {!feedback.correct && feedback.remediation && <RenderedRichText blocks={feedback.remediation} className="text-sm" />}
          <div className="flex flex-wrap gap-2">
            <button type="button" className={ACTION} onClick={() => moveTo(next)}>
              {next.verdict ? "See what we found" : "Next question"}
            </button>
            <button type="button" className={ACTION} aria-expanded={solutionOpen} aria-controls={solutionId} onClick={() => setSolutionOpen((s) => !s)}>
              {solutionOpen ? "Hide the working" : "See the working"}
            </button>
          </div>
          {solutionOpen && <SolutionPanel solution={feedback.solution} panelId={solutionId} />}
        </div>
      )}
    </section>
  );
}

function LessonLink({ runId, href, children }: { runId: string; href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className={ACTION}
      onClick={() => {
        // Best effort: the readout's "did it lead anywhere". Never blocks the link.
        void fetch("/api/diagnose/lesson", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ runId }),
          keepalive: true,
        }).catch(() => undefined);
      }}
    >
      {children}
      <ExternalLink className="h-3.5 w-3.5" aria-hidden />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

function VerdictCard({ id, runId, verdict }: { id: string; runId: string; verdict: VerdictView }) {
  return (
    <section id={id} className="w-full space-y-2 rounded-xl border bg-card p-3 text-sm shadow-sm" aria-label="What we found" role="status">
      {verdict.kind === "missing" && (
        <>
          <p className="font-semibold">Start here: {verdict.title}</p>
          <p className="text-muted-foreground">
            {verdict.below
              ? "The question you missed is built on this, and the short question on it went wrong too."
              : `You missed ${verdict.misses} short questions on it, so it is worth a fresh look.`}{" "}
            A few minutes on its lesson, then try the question again.
          </p>
          <LessonLink runId={runId} href={verdict.lessonHref}>
            Open the lesson
          </LessonLink>
        </>
      )}
      {verdict.kind === "basics-ok" && (
        <>
          <p className="font-semibold">Your basics look fine.</p>
          <p className="text-muted-foreground">
            You got the short questions right, so the slip was most likely in this question&apos;s own step. Go through its solution once more.
          </p>
        </>
      )}
      {verdict.kind === "unsure" && (
        <>
          <p className="font-semibold">We could not pin it down this time.</p>
          <p className="text-muted-foreground">
            {verdict.suspect
              ? `Your answers were mixed. If you want one place to start: ${verdict.suspect.title}.`
              : "Your answers were mixed. Go through this question's solution, and try a few more from the chapter."}
          </p>
          {verdict.suspect && (
            <LessonLink runId={runId} href={verdict.suspect.lessonHref}>
              Open the lesson
            </LessonLink>
          )}
        </>
      )}
    </section>
  );
}
