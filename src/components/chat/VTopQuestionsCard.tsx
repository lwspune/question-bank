"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Check, Flag, List } from "lucide-react";
import VFace from "./VFace";
import MathText from "./MathText";
import { V_BUBBLE } from "./chatStyles";
import BoardQuestionItem from "@/app/board/BoardQuestionItem";
import BoardPassage from "@/app/board/BoardPassage";
import BoardLangSwitch from "@/app/board/BoardLangSwitch";
import BlockText from "@/components/math/BlockText";
import { useBoardReveal } from "@/app/board/useBoardReveal";
import { fromBoardQuestion } from "@/lib/present/viewModel";
import { groupPanelText } from "@/lib/homework/display";
import { trackFunnel, trackFunnelOnce } from "@/lib/analytics/trackFunnel";
import { askedCount, topClosingLine, topStepLine, type VTopPayload } from "@/lib/chat/topQuestions";
import type { BoardQuestion } from "@/lib/board/query";
import type { HomeworkSlot } from "@/lib/homework/dayView";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";

const PRIMARY =
  "inline-flex min-h-9 items-center gap-1 rounded-full bg-brand px-3.5 py-1.5 text-xs font-semibold text-brand-foreground shadow-sm transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";
const SECONDARY =
  "inline-flex min-h-9 items-center gap-1 rounded-full border border-brand-accent/25 bg-brand-accent/[0.06] px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-brand-accent/45 hover:bg-brand-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

/**
 * A chapter's Top 10 inside V (owner, 2026-12-07, mockup A then B): one
 * question at a time with Next, and See all for the whole list in the chat.
 * The questions are the plan's own (GET /api/chat/top), and every answer opens
 * through the Top 10 page's own meter (useBoardReveal): the same free answers,
 * sign-in wall and Understood / Review later. Spans the chat's full width,
 * past the turn's 90% cap, so the question and its model answer get the room.
 * The lines between questions come from the plan's data (topStepLine).
 */
export default function VTopQuestionsCard({ chapterId }: { chapterId: string }) {
  const [top, setTop] = useState<VTopPayload | null>(null);
  const [failed, setFailed] = useState(false);
  const [at, setAt] = useState(0);
  const [finished, setFinished] = useState(false);
  const [view, setView] = useState<"one" | "all">("one");
  const [openAt, setOpenAt] = useState<number | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    let live = true;
    fetch(`/api/chat/top?chapter=${encodeURIComponent(chapterId)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j: { top: VTopPayload }) => {
        if (!live) return;
        setTop(j.top);
        trackFunnelOnce("v_top_shown", `v_top_shown:${chapterId}`, { exam: j.top.examName });
      })
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [chapterId]);

  const byId = useMemo(() => {
    const m = new Map<string, BoardQuestion>();
    for (const s of top?.slots ?? []) for (const q of s.questions) m.set(q.id, q);
    return m;
  }, [top]);
  const reveal = useBoardReveal(top?.examName ?? "", `${top?.chapterName ?? ""} top PYQs`, byId);

  // A new question replaces the old in place: bring its top into view, never on the first draw.
  useEffect(() => {
    if (!moved.current) return;
    const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    cardRef.current?.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
  }, [at, view]);

  if (failed) return null;
  if (!top) return <div className="mt-2 h-40 w-[calc(100%/0.9)] animate-pulse rounded-xl border bg-muted/40" aria-hidden />;

  const total = top.slots.length;
  const slot = top.slots[at];
  const exam = top.examName;
  const done = (s: HomeworkSlot<BoardQuestion>) => s.questions.every((q) => reveal.revealed.has(q.id));
  const doneCount = top.slots.filter(done).length;

  const go = (next: () => void) => {
    moved.current = true;
    next();
  };

  const body = (s: HomeworkSlot<BoardQuestion>, index: number) => (
    <SlotBody slot={s} order={index + 1} reveal={reveal} />
  );

  if (view === "all") {
    return (
      <div ref={cardRef} className="mt-2 w-[calc(100%/0.9)] scroll-mt-2 space-y-2">
        <div className="flex items-end gap-2">
          <VFace avatar="idle" className="h-7 w-7 shrink-0 object-contain" />
          <div className={V_BUBBLE}>Here are all {total}. Tap one to try it.</div>
        </div>
        <section className="overflow-hidden rounded-xl border bg-card text-sm shadow-sm" aria-label={`Top ${total} most asked: ${top.chapterName}`}>
          <header className="border-b px-3 py-2.5">
            <p className="font-semibold">
              Top {total} most asked · {top.chapterName}
            </p>
            <p className="text-xs text-muted-foreground">
              {top.planTitle} · {doneCount} of {total} done
            </p>
          </header>
          <BoardLangSwitch questions={top.slots.flatMap((s) => s.questions)} className="px-3 pt-2" />
            <ol>
              {top.slots.map((s, i) => {
                const open = openAt === i;
                const count = askedCount(s.note);
                const isDone = done(s);
                return (
                  <li key={s.position} className={`border-b last:border-b-0 ${open ? "bg-brand-accent/[0.04]" : ""}`}>
                    <button
                      type="button"
                      onClick={() => setOpenAt(open ? null : i)}
                      aria-expanded={open}
                      className="flex w-full items-start gap-2.5 px-3 py-2.5 text-left transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    >
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          isDone ? "bg-emerald-600 text-white" : "bg-brand-accent/10 text-brand-accent"
                        }`}
                      >
                        {isDone ? <Check className="h-3.5 w-3.5" aria-label="Done" /> : i + 1}
                      </span>
                      <span className={`min-w-0 flex-1 font-serif ${open ? "" : "line-clamp-2"}`}>
                        <MathText text={s.questions[0]?.text ?? ""} />
                      </span>
                      {count !== null && (
                        <span className="mt-0.5 shrink-0 rounded-full border border-amber-300 bg-amber-50 px-1.5 text-[11px] font-semibold text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-100">
                          {count}×
                        </span>
                      )}
                    </button>
                    {open && <div className="px-3 pb-3">{body(s, i)}</div>}
                  </li>
                );
              })}
            </ol>
          <footer className="flex flex-wrap items-center justify-between gap-2 border-t px-3 py-2 text-xs text-muted-foreground">
            <span>How often each was asked, in {exam} papers</span>
            <button
              type="button"
              className="font-semibold text-brand-accent underline underline-offset-2 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onClick={() =>
                go(() => {
                  setAt(openAt ?? at);
                  setFinished(false);
                  setView("one");
                })
              }
            >
              Back to one at a time
            </button>
          </footer>
        </section>
      </div>
    );
  }

  const label = slot.group != null ? (top.labels[slot.group] ?? null) : null;
  const asked = groupPanelText(slot.note);
  const next = top.slots[at + 1];
  const last = at === total - 1;

  return (
    <div ref={cardRef} className="mt-2 w-[calc(100%/0.9)] scroll-mt-2 space-y-2">
      <section className="rounded-xl border bg-card p-3 text-sm shadow-sm" aria-label={`Most asked question ${at + 1} of ${total}`}>
        <p className="text-xs text-muted-foreground">
          <span className="font-bold uppercase tracking-wide text-brand-accent">
            Most asked · {at + 1} of {total}
          </span>{" "}
          · {top.planTitle} · {top.chapterName}
        </p>
        {label && <p className="mt-1 font-semibold leading-snug">{label}</p>}
        {(asked || slot.note) && (
          <p className="mt-1.5 text-xs">
            <span className="rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 font-semibold text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-100">
              {asked ? asked.title : slot.note}
            </span>
            {asked?.description && <span className="ml-1.5 text-muted-foreground">{asked.description}</span>}
          </p>
        )}
        <BoardLangSwitch questions={slot.questions} className="mt-2" />
        <div className="mt-2">{body(slot, at)}</div>
        <div className="mt-3 flex items-center gap-1.5" role="img" aria-label={`${doneCount} of ${total} opened`}>
          {top.slots.map((s, i) => (
            <span
              key={s.position}
              aria-hidden
              className={`h-1.5 rounded-full ${i === at ? "w-4 bg-brand" : done(s) ? "w-1.5 bg-emerald-600" : "w-1.5 bg-muted-foreground/25"}`}
            />
          ))}
          <span className="ml-auto text-xs text-muted-foreground">
            {at + 1} of {total}
          </span>
        </div>
      </section>

      <div className="flex items-end gap-2">
        <VFace avatar="idle" className="h-7 w-7 shrink-0 object-contain" />
        <div className={V_BUBBLE}>
          {finished ? topClosingLine(total, top.chapterName) : next ? topStepLine(at + 2, total, { label: next.group != null ? (top.labels[next.group] ?? null) : null, note: next.note }) : "That was the last one."}
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {!last && (
          <button
            type="button"
            className={PRIMARY}
            onClick={() =>
              go(() => {
                trackFunnel("v_top_next_click", { exam, n: at + 1 });
                setAt(at + 1);
              })
            }
          >
            Next question
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </button>
        )}
        {last && !finished && (
          <button
            type="button"
            className={PRIMARY}
            onClick={() => {
              trackFunnel("v_top_finish_click", { exam, n: total });
              setFinished(true);
            }}
          >
            <Flag className="h-3.5 w-3.5" aria-hidden />
            Finish
          </button>
        )}
        <button
          type="button"
          className={SECONDARY}
          onClick={() =>
            go(() => {
              trackFunnel("v_top_see_all_click", { exam, n: at + 1 });
              setOpenAt(null);
              setView("all");
            })
          }
        >
          <List className="h-3.5 w-3.5" aria-hidden />
          See all {total}
        </button>
      </div>
    </div>
  );
}

/** One slot: a case study's passage once, then each part with the Top 10 page's own question card. */
function SlotBody({
  slot,
  order,
  reveal,
}: {
  slot: HomeworkSlot<BoardQuestion>;
  order: number;
  reveal: ReturnType<typeof useBoardReveal>;
}) {
  return (
    <div className="space-y-2">
      {slot.passage && (
        <div className="rounded-md border-l-2 border-brand-accent/40 bg-muted/30 px-3 py-2 font-serif text-sm text-muted-foreground">
          <BlockText text={slot.passage} />
        </div>
      )}
      {slot.questions.map((q, i) => (
        <Fragment key={q.id}>
          {q.context && (
            <div className="rounded-md border-l-2 border-brand-accent/40 bg-muted/30 px-3 py-2 font-serif text-sm text-muted-foreground">
              <BoardPassage q={q} />
            </div>
          )}
          <BoardQuestionItem
            q={q}
            supabaseUrl={SUPABASE_URL}
            present={fromBoardQuestion({ ...q, context: q.context ?? slot.passage }, { chapter: slot.chapter, sectionLabel: null })}
            order={order + i}
            revealed={reveal.revealed.has(q.id)}
            blocked={reveal.blocked.has(q.id)}
            lockedLink={reveal.lock.isLocked(q.id) ? reveal.lock.link : null}
            onToggleReveal={() => reveal.toggleOne(q.id)}
            pick={reveal.picks.get(q.id) ?? null}
            onPick={(label) => reveal.pickOne(q.id, label)}
            // In the chat the card's own "1 of 10" numbers the question, and Project has no place (owner, 2026-12-07).
            showRef={false}
            showPresent={false}
          />
        </Fragment>
      ))}
    </div>
  );
}
