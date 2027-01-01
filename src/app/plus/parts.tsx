"use client";

/** What the student taps in V+ (0402, lib/plus). page.tsx picks the screen from the stored answers; `router.refresh()` asks it again. */
import { useEffect, useRef, useState, useTransition, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { useRouter } from "next/navigation";
import { Check, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import ReportQuestionDialog from "@/app/browse/ReportQuestionDialog";
import { CHOICES, FILLED, OUTLINED, PLAIN } from "@/app/study/styles";
import VLine from "@/app/study/VLine";
import VCheckCard from "@/components/chat/VCheckCard";
import BlockText from "@/components/math/BlockText";
import SolutionViews from "@/components/visuals/SolutionViews";
import type { ServedQuestion } from "@/lib/drill/service";
import { TAKE_OUT } from "@/lib/plus/choice";
import type { PickResult, Shown } from "@/lib/plus/query";
import { DAYS_MAX, REASONS, type Reason } from "@/lib/plus/session";
import type { TalkState } from "@/lib/plus/talk";
import ReportConceptDialog from "@/app/notes/_components/ReportConceptDialog";
import { stepDone, type Teaching } from "@/lib/plus/teach/core";
import { PLUS_PATH, afterHow } from "@/lib/plus/words";
import type { StepCheck } from "@/lib/steps/core";
import { publicImageUrl } from "@/lib/storage/imageUrl";
import { cn } from "@/lib/utils";
import { AskPart, TalkPart, useTalk } from "./talk";
import { TeachSteps } from "./teach";

async function send<T>(body: Record<string, unknown>, quiet = false): Promise<T | null> {
  try {
    const res = await fetch("/api/plus", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const got = (await res.json().catch(() => ({}))) as { error?: string };
    if (res.ok) return got as T;
    if (!quiet) toast.error(got.error ?? "That did not work. Please try again.");
  } catch {
    if (!quiet) toast.error("Couldn't reach the server. Check your connection.");
  }
  return null;
}

function useOn() {
  const router = useRouter();
  const [loading, start] = useTransition();
  return { loading, on: () => start(() => router.refresh()) };
}

/** Each step starts at its top: "Go on" sits at the bottom of the last one, and the page keeps its scroll. */
export function FromTop() {
  useEffect(() => {
    // Braces: Chrome's scrollTo returns a promise, which React would take for a clean-up.
    window.scrollTo(0, 0);
  }, []);
  return null;
}

/** The note behind a step is what gets reported, with where it was seen. */
const Report = ({ idea, name, where }: { idea: string; name: string; where: string }) => {
  const [subtopicSlug, conceptSlug] = idea.split("/");
  return <ReportConceptDialog subtopicSlug={subtopicSlug} conceptSlug={conceptSlug} conceptName={name} step={where} />;
};

const Spin = () => <Loader2 className="h-4 w-4 animate-spin" aria-hidden />;

export function StartButton({ label = "Start" }: { label?: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const go = async () => {
    setBusy(true);
    if (!(await send({ action: "start" }))) return setBusy(false);
    // The same address without ?done; the refresh covers a page already at it.
    router.replace(PLUS_PATH);
    router.refresh();
  };
  return (
    <button type="button" disabled={busy} onClick={() => void go()} className={FILLED}>
      {busy && <Spin />}
      {label}
    </button>
  );
}

/** Days a week they can study (0405): asked once, changed on the plan page. */
export function DaysPart({ days }: { days: number | null }) {
  const { loading, on } = useOn();
  const [picked, setPicked] = useState(days);
  const [busy, setBusy] = useState(false);
  const pick = async (n: number) => {
    const before = picked;
    setPicked(n);
    setBusy(true);
    const ok = await send({ action: "days", days: n });
    setBusy(false);
    if (ok) on();
    else setPicked(before);
  };
  return (
    <fieldset disabled={busy || loading}>
      <legend className="text-sm">How many days a week can you study with me? One lesson a day, about 15 minutes.</legend>
      <div className="mt-3 flex gap-1.5">
        {Array.from({ length: DAYS_MAX }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={picked === n}
            aria-label={`${n} ${n === 1 ? "day" : "days"} a week`}
            onClick={() => void pick(n)}
            className={cn(
              "h-11 min-w-0 flex-1 rounded-xl border text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:max-w-14",
              picked === n ? "border-brand bg-brand text-white" : "bg-card hover:bg-accent/50"
            )}
          >
            {n}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** One line of the plan, and the way to take it out: the first tap asks, the second does it. */
export function PlanRow({ what, name, says, children }: { what: { idea: string } | { chapterId: string }; name: string; /** What goes with it. */ says: string; children: ReactNode }) {
  const { loading, on } = useOn();
  const [asking, setAsking] = useState(false);
  const [busy, setBusy] = useState(false);
  const keep = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLButtonElement>(null);
  const ask = (to: boolean) => {
    flushSync(() => setAsking(to));
    (to ? keep : first).current?.focus();
  };
  const out = async () => {
    setBusy(true);
    const ok = await send({ action: "choose", to: "out", ...what });
    setBusy(false);
    if (ok) on();
  };
  return (
    <li className="py-1.5">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1 py-1.5 text-sm">{children}</div>
        {!asking && (
          <button ref={first} type="button" onClick={() => ask(true)} aria-label={`${TAKE_OUT}: ${name}`} className={cn(PLAIN, "shrink-0 px-2 font-medium text-muted-foreground")}>
            {TAKE_OUT}
          </button>
        )}
      </div>
      {asking && (
        <div className="pb-2">
          <p className="text-sm">{says}</p>
          <div className="mt-2 flex flex-wrap justify-end gap-2">
            <button ref={keep} type="button" disabled={busy || loading} onClick={() => ask(false)} className={OUTLINED}>
              Keep it
            </button>
            <button type="button" disabled={busy || loading} onClick={() => void out()} className={OUTLINED}>
              {busy || loading ? <Spin /> : null}
              Take it out
            </button>
          </div>
        </div>
      )}
    </li>
  );
}

export function PutBack({ what, name }: { what: { idea: string } | { chapterId: string }; name: string }) {
  const { loading, on } = useOn();
  const [busy, setBusy] = useState(false);
  const back = async () => {
    setBusy(true);
    const ok = await send({ action: "choose", to: "back", ...what });
    setBusy(false);
    if (ok) on();
  };
  return (
    <button type="button" disabled={busy || loading} onClick={() => void back()} aria-label={`Put back: ${name}`} className={cn(PLAIN, "shrink-0 px-2")}>
      {busy || loading ? <Spin /> : null}
      Put back
    </button>
  );
}

/** The idea in short steps, then the way on. The full note stays one tap away. */
export function TeachPart({ idea, name, teaching, taps, state, children }: { idea: string; name: string; teaching: Teaching; taps: number[][]; state: TalkState; /** The full note. */ children: ReactNode }) {
  const [done, setDone] = useState(() => teaching.steps.every((s, i) => stepDone(s, taps[i])));
  // One after another, so they are kept in the order made. One that fails costs only the place they come back to.
  const saving = useRef<Promise<unknown>>(Promise.resolve());
  const save = (step: number, pick: number, seconds: number) => {
    saving.current = saving.current.then(() => send({ action: "teach", step, pick, seconds }, true));
  };
  return (
    <div className="space-y-4">
      <TeachSteps teaching={teaching} taps={taps} onTap={save} onDone={() => setDone(true)}
        under={(i, here) => (
          <AskPart
            state={state}
            moment="teach"
            on={{ at: "teach", step: i }}
            here={here}
            label="Which part loses you?"
            before={() => saving.current}
            report={<Report idea={idea} name={name} where={`V+ lesson, teaching step ${i + 1}`} />}
          />
        )}
      />
      {done && (
        <>
          <TaughtPart state={state} step={teaching.steps.length} before={() => saving.current} />
          <details className="rounded-2xl border bg-card px-4 sm:px-6">
            <summary className="flex min-h-11 cursor-pointer items-center text-sm font-semibold text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Read the full note</summary>
            <div className="pb-4">{children}</div>
          </details>
        </>
      )}
    </div>
  );
}

/** After the idea: on to a question, or say what is not clear. `before`: what must be kept first. */
export function TaughtPart({ state, step, before }: { state: TalkState; /** lib/plus/point: the number of steps, 0 when none are written. */ step: number; before?: () => Promise<unknown> }) {
  const { loading, on } = useOn();
  const [busy, setBusy] = useState(false);
  const go = async () => {
    setBusy(true);
    await before?.();
    const ok = await send({ action: "taught" });
    setBusy(false);
    if (ok) on();
  };
  return (
    <div className="space-y-4">
      <div className={CHOICES}>
        <button type="button" disabled={busy || loading} onClick={() => void go()} className={FILLED}>
          {(busy || loading) && <Spin />}
          Got it, let me try one
        </button>
      </div>
      <AskPart state={state} moment="teach" on={{ at: "teach", step }} ask="I do not get this" label="Which part loses you? If you tried something, add a photo of it." before={before} />
    </div>
  );
}

/** Seconds since the screen, or the second try, was opened. */
function useClock(key: unknown) {
  const from = useRef(0);
  useEffect(() => {
    from.current = Date.now();
  }, [key]);
  return () => (Date.now() - from.current) / 1000;
}

export function CheckPart({ check, state }: { check: StepCheck; state: TalkState }) {
  const { loading, on } = useOn();
  const [picked, setPicked] = useState<number | null>(null);
  const [waiting, setWaiting] = useState(false);
  const secs = useClock(check.checkId);
  const saving = useRef<Promise<boolean> | null>(null);
  const save = (p: number) => (saving.current = send({ action: "check", checkId: check.checkId, pick: p < 0 ? null : p, seconds: secs() }).then((ok) => ok !== null));
  const pick = (p: number) => {
    if (picked !== null) return;
    setPicked(p);
    void save(p);
  };
  // "Go on" waits for the save already running: a second one would be refused. Only a failed one is sent again.
  const next = async (p: number) => {
    setWaiting(true);
    const ok = (await saving.current) || (await save(p));
    setWaiting(false);
    if (ok) on();
  };
  const here = { at: "check", ref: check.checkId! } as const;
  const report = check.concept && <Report idea={check.concept} name={check.conceptName ?? "this idea"} where="V+ lesson, quick question" />;
  return (
    <div className="space-y-4">
      <VCheckCard check={{ ...check, after: 1 }} picked={picked} onPick={pick} label="Quick question" rightLine="Right." review={false} roomy />
      {picked !== null && (
        <div className={CHOICES}>
          <button type="button" disabled={loading || waiting} onClick={() => void next(picked)} className={FILLED}>
            {(loading || waiting) && <Spin />}
            Go on
          </button>
        </div>
      )}
      {/* One box for before the tap and one for after: what may be said changes with it, and so does the count. */}
      <AskPart state={state} moment="check" on={here} label={picked === null ? "What is not clear in the question?" : "What do you want to ask?"} before={() => saving.current ?? Promise.resolve()} report={report} />
    </div>
  );
}

type Phase =
  | { at: "open" }
  /** One wrong. The options wait until they say they have worked it again. */
  | { at: "again"; hint: string | null; ready: boolean }
  | { at: "how" }
  | { at: "closed"; line: string; right: boolean; shown: Shown };

/** One question: two tries, then V asks how they got there. The key comes only when it is closed. */
export function QuestionPart({
  question,
  struck: struckBefore,
  how,
  hint,
  last,
  supabaseUrl,
  talk: talkBefore,
}: {
  question: ServedQuestion;
  /** Options already tried, when the page is opened again halfway. */
  struck: string[];
  how: boolean;
  hint: string | null;
  last: string;
  supabaseUrl: string;
  talk: TalkState;
}) {
  const { loading, on } = useOn();
  const [struck, setStruck] = useState(struckBefore);
  const [phase, setPhase] = useState<Phase>(how ? { at: "how" } : struckBefore.length > 0 ? { at: "again", hint, ready: false } : { at: "open" });
  const [pending, setPending] = useState<string | null>(null);
  const secs = useClock(phase.at === "again" && phase.ready);
  const talk = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (phase.at === "open" || (phase.at === "again" && phase.ready)) return;
    talk.current?.scrollIntoView({ block: "nearest", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [phase]);

  const canPick = pending === null && (phase.at === "open" || (phase.at === "again" && phase.ready));
  const pick = async (label: string) => {
    setPending(label);
    const got = await send<{ result: PickResult }>({ action: "pick", questionId: question.id, label, seconds: secs() });
    setPending(null);
    if (!got) return;
    const r = got.result;
    if (r.status === "right") {
      const line = r.firstTry ? "Right, first time." : r.helped ? "Right, with a little help. I count this one as half, so I will give you another." : "Right, on the second try. I count this one as half, so I will give you another.";
      return setPhase({ at: "closed", line, right: true, shown: r.shown });
    }
    setStruck([...struck, label]);
    setPhase(r.status === "again" ? { at: "again", hint: r.hint, ready: false } : { at: "how" });
  };

  const key = phase.at === "closed" ? phase.shown.correctLabel : null;
  return (
    <div className="space-y-4">
      <article className="rounded-2xl border bg-card p-4 sm:p-6">
        {question.context && (
          <div className="mb-3 border-l-2 pl-3 font-serif text-sm italic text-muted-foreground">
            <BlockText text={question.context} />
          </div>
        )}
        <div className="font-serif text-base leading-relaxed [&_.katex]:max-w-full">
          <BlockText text={question.text} />
        </div>
        {question.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={publicImageUrl(supabaseUrl, question.imageUrl)} alt="Question diagram" className="mt-3 max-h-60 w-auto rounded border bg-white" />
        )}
        <ul className="mt-4 space-y-2">
          {question.options.map((o) => {
            const isKey = key === o.label;
            const wrong = struck.includes(o.label);
            return (
              <li key={o.label}>
                <button
                  type="button"
                  disabled={!canPick || wrong}
                  aria-busy={pending === o.label || undefined}
                  onClick={() => void pick(o.label)}
                  className={cn(
                    "flex min-h-[3.25rem] w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    canPick && !wrong && "hover:bg-accent/50",
                    pending === o.label && "border-brand bg-brand/5",
                    isKey && "border-result-right bg-result-right/10",
                    ((!canPick && !isKey) || wrong) && pending !== o.label && "opacity-60"
                  )}
                >
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs font-bold">{o.label}</span>
                  <span className="min-w-0 flex-1 font-serif text-base leading-relaxed [&_.katex]:max-w-full">
                    <BlockText text={o.text} />
                    {o.imageUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={publicImageUrl(supabaseUrl, o.imageUrl)} alt="" className="mt-2 max-h-32 w-auto rounded border bg-white" />
                    )}
                  </span>
                  {pending === o.label && <Loader2 className="mt-0.5 h-5 w-5 shrink-0 animate-spin text-brand-accent" aria-hidden />}
                  {isKey && <Check className="mt-0.5 h-5 w-5 shrink-0 text-result-right" aria-label="Right answer" />}
                  {wrong && <X className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" aria-label="You tried this" />}
                </button>
              </li>
            );
          })}
        </ul>
        <div className="mt-2 flex justify-end">
          <ReportQuestionDialog questionId={question.id} />
        </div>
      </article>

      <AskPart
        state={talkBefore}
        moment="try"
        on={{ at: "question", ref: question.id }}
        here={phase.at === "open" || phase.at === "again"}
        label="Where are you stuck? You can add a photo of your working."
        note={struck.length === 0 ? "If I help before you answer, I count this one as half." : null}
      />

      <div ref={talk} aria-live="polite" className="scroll-mb-6 space-y-4">
        {phase.at === "again" && (
          <VLine>
            <p>
              Not {struck[struck.length - 1]}.{" "}
              {phase.ready ? "One more try." : "Do not pick another one yet. Go back to your working first."}
            </p>
            {phase.hint && (
              <div className="text-sm text-muted-foreground">
                <BlockText text={phase.hint} />
              </div>
            )}
          </VLine>
        )}
        {phase.at === "again" && !phase.ready && (
          <div className={CHOICES}>
            <button type="button" onClick={() => setPhase({ ...phase, ready: true })} className={FILLED}>
              I have worked it again
            </button>
          </div>
        )}
        {phase.at === "how" && <HowPart questionId={question.id} state={talkBefore} onDone={(line, shown) => setPhase({ at: "closed", line, right: false, shown })} />}
        {phase.at === "closed" && (
          <>
            <VLine>
              <p className={cn(phase.right && "font-semibold")}>{phase.line}</p>
            </VLine>
            <div className="rounded-2xl border bg-card p-4 sm:p-6">
              <h2 className="text-sm font-semibold">Solution</h2>
              <SolutionViews
                visual={phase.shown.solution ? phase.shown.solutionVisual : null}
                track={{ questionId: question.id, surface: "drill" }}
                solution={phase.shown.solution}
                header={null}
                still={
                  <>
                    {phase.shown.solution && (
                      <div className="mt-2 font-serif text-base leading-relaxed [&_.katex]:max-w-full">
                        <BlockText text={phase.shown.solution} solution />
                      </div>
                    )}
                    {phase.shown.solutionImageUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={publicImageUrl(supabaseUrl, phase.shown.solutionImageUrl)} alt="Solution diagram" className="mt-2 max-h-60 w-auto rounded border bg-white" />
                    )}
                  </>
                }
              />
            </div>
            <div className={CHOICES}>
              <button type="button" disabled={loading} onClick={on} className={FILLED}>
                {loading && <Spin />}
                {last}
              </button>
            </div>
            <AskPart state={talkBefore} moment="after" on={{ at: "question", ref: question.id }} label="Which line of the solution is not clear?" />
          </>
        )}
      </div>
    </div>
  );
}

/** After the second wrong try V+ asks first: their working, when it can read it (0403), else one tap. Either way the solution is never further than two taps. */
function HowPart({ questionId, state, onDone }: { questionId: string; state: TalkState; onDone: (line: string, shown: Shown) => void }) {
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState<Reason | null>(null);
  const on = { at: "question", ref: questionId } as const;
  const talk = useTalk(state, "how", on);
  const [reasons, setReasons] = useState(!state.live && talk.turns.length === 0);
  const [away, setAway] = useState(false);
  const kind = talk.last?.kind ?? null;
  const canTalk = state.live && !away && !reasons;
  const say = async (reason: Reason) => {
    setBusy(reason);
    const got = await send<{ shown: Shown }>({ action: "how", questionId, reason, note: note.trim().slice(0, 500) || null });
    setBusy(null);
    if (got) onDone(afterHow(reason), got.shown);
  };
  return (
    <div className="space-y-4">
      <VLine>
        <p>{canTalk || kind ? "Let us stop here. Show me how you worked it, and I will find the line where it turned." : "Let us stop here. Before I show you the answer, tell me how you got there."}</p>
      </VLine>
      {(canTalk || kind) && (
        <TalkPart talk={canTalk ? talk : { ...talk, over: true }} on={on} main label="Your working, line by line" text={note} setText={setNote} onAway={() => (setAway(true), setReasons(kind === null))} />
      )}
      {away && (
        <VLine>
          <p>{kind ? "I cannot read more of it just now, so let us look at the solution." : "I cannot read your working just now. Tell me in one tap instead."}</p>
        </VLine>
      )}
      <div className={CHOICES}>
        {kind ? (
          <button type="button" disabled={busy !== null || talk.busy} onClick={() => void say(kind)} className={canTalk && !talk.over ? PLAIN : FILLED}>
            {busy && <Spin />}
            Show me the solution
          </button>
        ) : reasons ? (
          <>
            {!away && (
              <label htmlFor="plus-note" className="self-stretch text-sm text-muted-foreground">
                In your own words, if you like
                <textarea
                  id="plus-note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  maxLength={500}
                  rows={2}
                  className="mt-1 block w-full rounded-lg border bg-card p-3 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </label>
            )}
            {(Object.keys(REASONS) as Reason[]).map((r) => (
              <button key={r} type="button" disabled={busy !== null} onClick={() => void say(r)} className={OUTLINED}>
                {busy === r && <Spin />}
                {REASONS[r]}
              </button>
            ))}
          </>
        ) : (
          <button type="button" disabled={talk.busy} onClick={() => setReasons(true)} className={PLAIN}>
            I have no working to show
          </button>
        )}
      </div>
    </div>
  );
}
