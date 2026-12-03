"use client";

/**
 * "Asked in NDA" (exam twins, migration 0220): the line under a board question
 * and the chapter's count, on /board and homework pages.
 *
 * The page loads the links on the server (it is cached for a day) and puts them
 * in ExamTwinsProvider once; ExamTwinLine reads them by question id wherever a
 * card is drawn, so the reader's panels need not pass them down. The student's
 * own exam (the qb_exam cookie) is read after mount, because a cached page is
 * one copy for everyone: the first paint names exams in the default order.
 *
 * "See it" opens a panel (2026-12-03, owner: "see it as panel"; was a box in
 * the card): full screen on a phone, sliding in from the right above that, one
 * tab per exam (lib/crossExam/panel). It shows each past question and its
 * options, never the answer: that stays behind the practice link, where the
 * free daily answer limit applies.
 */
import { createContext, useContext, useMemo, useRef, useState, useSyncExternalStore, type ReactNode, type RefObject } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, Target } from "lucide-react";
import BlockText from "@/components/math/BlockText";
import KatexRenderer from "@/components/math/KatexRenderer";
import { ZoomableImage } from "@/app/board/BoardQuestionItem";
import { publicImageUrl } from "@/lib/storage/imageUrl";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { getExamBySlug } from "@/lib/exam/examContext";
import { readExamSlugFromCookieString } from "@/lib/exam/examNav";
import { chapterTwinLine, summariseTwins, tallyChapterTwins, type TwinKind, type TwinLink, type TwinSummary } from "@/lib/crossExam/summary";
import { twinPanelTabs } from "@/lib/crossExam/panel";
import type { QuestionTwins, TwinTarget } from "@/lib/crossExam/query";
import { reportTwinOpened } from "./twinBeacon";

type Ctx = { twins: QuestionTwins; supabaseUrl: string; preferred: string | null };

const ExamTwinsContext = createContext<Ctx | null>(null);

/** The cookie changes only on /welcome and /account, which navigate away: nothing to listen to. */
const noSubscribe = () => () => {};

export function ExamTwinsProvider({
  twins,
  supabaseUrl,
  children,
}: {
  twins: QuestionTwins;
  supabaseUrl: string;
  children: ReactNode;
}) {
  // The server render (and the cached page) has no cookie: null there, the
  // student's exam once in the browser.
  const preferred = useSyncExternalStore(
    noSubscribe,
    () => getExamBySlug(readExamSlugFromCookieString(document.cookie))?.examName ?? null,
    () => null
  );
  const value = useMemo(() => ({ twins, supabaseUrl, preferred }), [twins, supabaseUrl, preferred]);
  return <ExamTwinsContext.Provider value={value}>{children}</ExamTwinsContext.Provider>;
}

const KIND_WORD: Record<TwinKind, string> = {
  exact: "same question",
  numbers: "new numbers",
  similar: "similar question",
};

/** The one line under a board question, and the panel "See it" opens. Nothing when it has no twin. */
export function ExamTwinLine({ questionId }: { questionId: string }) {
  const ctx = useContext(ExamTwinsContext);
  const links = ctx?.twins.links[questionId];
  const summary = useMemo(() => (links ? summariseTwins(links, ctx?.preferred) : null), [links, ctx?.preferred]);
  const [open, setOpen] = useState(false);
  // Mounted on the first open and kept, so closing animates and hands focus
  // back to "See it"; a page of cards never builds a panel nobody opened.
  const [everOpened, setEverOpened] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  if (!ctx || !summary) return null;

  return (
    <>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
        {summary.tone === "asked" ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-brand/10 px-2 py-0.5 font-semibold text-brand-accent">
            <Target className="h-3.5 w-3.5" aria-hidden />
            {summary.label}
          </span>
        ) : (
          <span className="text-muted-foreground">{summary.label}</span>
        )}
        {summary.detail && <span className="text-muted-foreground">{summary.detail}</span>}
        <button
          ref={opener}
          type="button"
          onClick={() => {
            reportTwinOpened();
            setEverOpened(true);
            setOpen(true);
          }}
          aria-haspopup="dialog"
          className="inline-flex items-center gap-0.5 rounded font-medium text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          See it
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
        </button>
      </div>
      {everOpened && (
        <ExamTwinPanel
          open={open}
          onOpenChange={setOpen}
          summary={summary}
          targets={ctx.twins.targets}
          supabaseUrl={ctx.supabaseUrl}
          preferred={ctx.preferred}
          returnFocusTo={opener}
        />
      )}
    </>
  );
}

/** The panel: one tab per exam, asked questions first, similar ones under their own heading. */
function ExamTwinPanel({
  open,
  onOpenChange,
  summary,
  targets,
  supabaseUrl,
  preferred,
  returnFocusTo,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  summary: TwinSummary;
  targets: Record<string, TwinTarget>;
  supabaseUrl: string;
  preferred: string | null;
  returnFocusTo: RefObject<HTMLButtonElement | null>;
}) {
  const tabs = useMemo(
    () =>
      twinPanelTabs(summary.links, preferred)
        .map((t) => ({ ...t, asked: t.asked.filter((l) => targets[l.targetId]), similar: t.similar.filter((l) => targets[l.targetId]) }))
        .filter((t) => t.asked.length + t.similar.length > 0),
    [summary.links, preferred, targets]
  );
  const [tabIndex, setTabIndex] = useState(0);
  const tab = tabs[Math.min(tabIndex, tabs.length - 1)];
  const first = tab ? targets[(tab.asked[0] ?? tab.similar[0]).targetId] : null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex flex-col gap-0 p-0 sm:max-w-[30rem]"
        onCloseAutoFocus={(e) => {
          if (!returnFocusTo.current) return;
          e.preventDefault();
          returnFocusTo.current.focus();
        }}
        closeClassName="right-3 top-3 flex h-11 w-11 items-center justify-center rounded-xl border bg-card opacity-100"
      >
        <div className="border-b px-4 pb-3 pt-4 pr-16 font-sans">
          <SheetTitle className="flex items-center gap-2 text-base font-bold">
            <Target className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden />
            {summary.tone === "asked" ? "Asked in past papers" : "Similar past questions"}
          </SheetTitle>
          <SheetDescription className="mt-1 text-[13px] leading-snug">
            {summary.label}
            {summary.detail ? ` · ${summary.detail}` : ""}
          </SheetDescription>
          {tabs.length > 1 && (
            <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Exams">
              {tabs.map((t, i) => (
                <button
                  key={t.examName}
                  type="button"
                  onClick={() => setTabIndex(i)}
                  aria-pressed={t === tab}
                  className={cn(
                    "min-h-9 rounded-full border px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    t === tab ? "border-brand bg-brand/10 text-brand-accent" : "bg-card text-foreground hover:bg-accent"
                  )}
                >
                  {t.examLabel} <span className="font-normal text-muted-foreground">{t.count}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto bg-background px-4 py-4">
          {tab?.asked.map((l) => (
            <TwinQuestion key={l.targetId} link={l} target={targets[l.targetId]} supabaseUrl={supabaseUrl} />
          ))}
          {tab && tab.similar.length > 0 && (
            <>
              {/* Only under asked questions: alone, the title already says "Similar". */}
              {tab.asked.length > 0 && (
                <p className="pt-1 font-sans text-xs font-semibold uppercase tracking-wide text-muted-foreground">Similar</p>
              )}
              {tab.similar.map((l) => (
                <TwinQuestion key={l.targetId} link={l} target={targets[l.targetId]} supabaseUrl={supabaseUrl} />
              ))}
            </>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t px-4 py-1 font-sans">
          <span className="text-xs text-muted-foreground">Close to go back to your question</span>
          {tab && first && (
            <Link
              href={first.practiseHref}
              prefetch={false}
              className="inline-flex min-h-11 items-center gap-1 rounded-sm text-right text-sm font-semibold text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Practise {tab.examLabel} {first.chapterName} questions
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
            </Link>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

/** One past question: its paper and kind, the passage, the stem, a figure and the options. Never the answer. */
function TwinQuestion({ link, target, supabaseUrl }: { link: TwinLink; target: TwinTarget; supabaseUrl: string }) {
  return (
    <div className="space-y-2.5 rounded-md border bg-card p-3">
      <p className="font-sans text-xs font-semibold text-muted-foreground">
        {link.paper} · {KIND_WORD[link.kind]}
      </p>
      {target.context && (
        <div className="font-serif text-sm text-muted-foreground [&_.katex]:max-w-full">
          <BlockText text={target.context} />
        </div>
      )}
      <div className="font-serif text-[15px] leading-relaxed [&_.katex]:max-w-full">
        <BlockText text={target.text} />
      </div>
      {target.imageUrl && <ZoomableImage src={publicImageUrl(supabaseUrl, target.imageUrl)} alt={`${link.paper} figure`} />}
      {target.options.length > 0 && (
        <ol className="grid gap-1.5 sm:grid-cols-2">
          {target.options.map((o) => (
            <li key={o.label} className="flex items-start gap-2 rounded-md border bg-background px-2.5 py-1.5">
              <span className="mt-0.5 shrink-0 font-mono text-xs font-bold text-muted-foreground">{o.label}.</span>
              <div className="min-w-0 flex-1 font-serif [&_.katex]:max-w-full">
                <KatexRenderer text={o.text} />
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

/**
 * The chapter's count, one line (2026-11-07; was a ~130 px box): "51 of the
 * 142 questions here were asked in NDA · 21 similar". Several exams: one
 * number per exam. "Similar" never counts as asked (lib/crossExam/summary
 * chapterTwinLine). The total counts every question on the page, textbook and
 * board papers, which is why the line names it.
 */
export function ExamTwinChapterLine({ questionIds }: { questionIds: string[] }) {
  const ctx = useContext(ExamTwinsContext);
  const tally = useMemo(
    () => (ctx ? tallyChapterTwins(questionIds.map((id) => ctx.twins.links[id] ?? []), ctx.preferred) : []),
    [ctx, questionIds]
  );
  const parts = chapterTwinLine(tally, questionIds.length);
  if (parts.length === 0) return null;

  return (
    <p className="mb-3 flex items-start gap-1.5 text-sm text-foreground">
      <Target className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" aria-hidden />
      <span>
        {parts.map((p, i) => (p.bold ? <b key={i}>{p.text}</b> : <span key={i}>{p.text}</span>))}
      </span>
    </p>
  );
}
