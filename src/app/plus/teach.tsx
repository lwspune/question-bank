"use client";

/** V+ teaches one idea in short steps (lib/plus/teach, 0404): a thing said, a quick question on it, then the next. */
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Check, X } from "lucide-react";
import { CHOICES, FILLED } from "@/app/study/styles";
import VLine from "@/app/study/VLine";
import BlockText from "@/components/math/BlockText";
import SceneSvg from "@/components/visuals/SceneSvg";
import { stepDone, type TeachStep, type Teaching } from "@/lib/plus/teach/core";
import { figureShapes, parseFigure } from "@/lib/visuals/figure";
import { cn } from "@/lib/utils";

const OPTION =
  "flex min-h-[3.25rem] w-full items-center gap-3 rounded-xl border bg-card px-4 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

/** A maths line: a long one scrolls inside its box, never the page. */
const Said = ({ text, className }: { text: string; className?: string }) => (
  <div className={cn("min-w-0 font-serif text-base leading-relaxed [&_.katex]:max-w-full", className)}>
    <BlockText text={text} />
  </div>
);

function Drawn({ figure }: { figure: unknown }) {
  const drawn = useMemo(() => {
    const f = parseFigure(figure);
    return "error" in f ? null : { title: f.title, ...figureShapes(f) };
  }, [figure]);
  if (!drawn) return null;
  return (
    <div className="viz max-w-[15rem] rounded-lg border bg-card p-2">
      <SceneSvg shapes={drawn.shapes} w={drawn.w} h={drawn.h} label={drawn.title} />
    </div>
  );
}

/** `onTap` keeps each answer; `onDone` once all steps are read. */
export function TeachSteps({ teaching, taps: before, onTap, onDone, under }: { teaching: Teaching; /** What they tapped on each step, when it is opened again halfway. */ taps: number[][]; onTap: (step: number, pick: number, seconds: number) => void; onDone: () => void; /** Under a step's question: Ask V+. `here`: it is the step they are on. */ under: (step: number, here: boolean) => ReactNode }) {
  const { steps } = teaching;
  const [taps, setTaps] = useState(before);
  /** A step missed twice waits for "Go on": its answer is worth a moment. */
  const [at, setAt] = useState(() => {
    const i = steps.findIndex((s, k) => !stepDone(s, before[k]));
    return i < 0 ? steps.length : i;
  });
  const now = useRef<HTMLDivElement>(null);
  const from = useRef(0);
  // Opened again halfway: straight to the step they are on.
  const moved = useRef(before.some((t) => t.length > 0));
  const misses = at < steps.length ? taps[at].filter((p) => p !== steps[at].right).length : 0;
  useEffect(() => {
    from.current = Date.now();
    if (moved.current) now.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [at, misses]);

  const go = (to: number) => {
    setAt(to);
    if (to === steps.length) onDone();
  };
  const pick = (p: number) => {
    const s = steps[at];
    if (taps[at].includes(p) || stepDone(s, taps[at])) return;
    moved.current = true;
    onTap(at, p, (Date.now() - from.current) / 1000);
    setTaps(taps.map((t, k) => (k === at ? [...t, p] : t)));
    if (p === s.right) go(at + 1);
  };

  return (
    <div className="space-y-4" aria-live="polite">
      {steps.slice(0, at + 1).map((s, i) => {
        const wrong = taps[i].filter((p) => p !== s.right);
        const done = stepDone(s, taps[i]);
        const last = i > 0 ? taps[i - 1] : [];
        return (
          <div key={i} className="space-y-4">
            <div ref={i === at && wrong.length === 0 ? now : undefined} className="scroll-mt-20">
              <VLine>
                {i > 0 && last.at(-1) === steps[i - 1].right && <p className="font-semibold">{last.length > 1 ? "Yes, that is it." : "Right."}</p>}
                <Said text={s.say} />
                <Drawn figure={s.figure} />
              </VLine>
            </div>
            {wrong.length > 0 && (
              <div ref={i === at && wrong.length === 1 ? now : undefined} className="scroll-mt-20">
                <VLine>
                  <p className="font-semibold">Not quite.</p>
                  <Said text={s.options[wrong[0]].why!} />
                  <p>Try it this way:</p>
                  <Said text={s.simpler} />
                </VLine>
              </div>
            )}
            <Ask step={s} struck={wrong} done={done} onPick={pick} />
            {under(i, i === at)}
            {wrong.length > 1 && (
              <div ref={i === at ? now : undefined} className="scroll-mt-20 space-y-4">
                <VLine>
                  <Said text={s.options[wrong[1]].why!} />
                  <Said text={`So it is ${s.options[s.right].text}. Look at it once more, then we go on.`} />
                </VLine>
                {i === at && (
                  <div className={CHOICES}>
                    <button type="button" onClick={() => go(at + 1)} className={FILLED}>
                      Go on
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
      {at === steps.length && (
        <div ref={now} className="scroll-mt-20">
          <VLine>
            {taps.at(-1)!.at(-1) === steps.at(-1)!.right && <p className="font-semibold">Right.</p>}
            <p>That is the whole idea. Keep this one line:</p>
            <Said text={teaching.keep} className="border-l-2 border-brand pl-3 font-semibold" />
          </VLine>
        </div>
      )}
    </div>
  );
}

function Ask({ step: s, struck, done, onPick }: { step: TeachStep; struck: number[]; done: boolean; onPick: (p: number) => void }) {
  return (
    <div role="group" aria-label="Quick question" className="space-y-2 sm:ml-10">
      <Said text={s.ask} className="font-semibold" />
      {s.options.map((o, p) => {
        const wrong = struck.includes(p);
        const right = done && p === s.right;
        return (
          <button key={p} type="button" disabled={done || wrong} onClick={() => onPick(p)} className={cn(OPTION, !done && !wrong && "hover:bg-accent/50", right && "border-result-right bg-result-right/10", (wrong || (done && !right)) && "opacity-60")}>
            <Said text={o.text} className="flex-1" />
            {right && <Check className="h-5 w-5 shrink-0 text-result-right" aria-label="Right answer" />}
            {wrong && <X className="h-5 w-5 shrink-0 text-muted-foreground" aria-label="You tried this" />}
          </button>
        );
      })}
    </div>
  );
}
