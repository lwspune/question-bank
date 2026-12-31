/** The lesson's read-only screens: its plan, what it teaches, and what it changed. page.tsx reads, these draw. */
import type { ReactNode } from "react";
import Link from "next/link";
import type { ConceptUnit } from "@/app/notes/_types";
import IdeaNote from "@/components/basics/IdeaNote";
import MathText from "@/components/chat/MathText";
import type { StepCheck } from "@/lib/steps/core";
import { LESSON, studyHref, whyLine, type LessonChapter, type LessonResult, type Minutes } from "@/lib/study/core";
import { AnotherWay, StartButtons } from "./parts";
import { CHOICES, FILLED, OUTLINED, PLAIN } from "./styles";
import VLine from "./VLine";

export function Title({ children }: { children: ReactNode }) {
  return (
    <>
      <h1 className="text-xl font-semibold tracking-tight">Study with V</h1>
      <p className="mb-5 text-sm text-muted-foreground">{children}</p>
    </>
  );
}

export const chapterLine = (c: Pick<LessonChapter, "chapter" | "place">) => [c.chapter, c.place].filter(Boolean).join(" · ");

export function PlanView({
  chapter,
  minutes,
  checks,
  canBeLonger,
  shortened,
  closesOpen,
  others,
}: {
  chapter: LessonChapter;
  minutes: Minutes;
  checks: number;
  /** Today's free questions leave room for 20 minutes. */
  canBeLonger: boolean;
  /** Free questions left, when they made this the short lesson. */
  shortened: number | null;
  /** Another lesson is open, and starting this one closes it. */
  closesOpen: boolean;
  others: LessonChapter[];
}) {
  const part = LESSON[minutes];
  const rows = [
    ["Check", `${checks} quick questions, to see what you know`, part.minutes.check],
    ["Learn", "Only the ideas you miss", part.minutes.learn],
    ["Practise", `${part.practice} new questions, on those ideas first`, part.minutes.practise],
    ["Fix", "1 old mistake, tried again", part.minutes.fix],
  ] as const;
  return (
    <>
      <Title>{chapterLine(chapter)}</Title>
      <div className="space-y-4">
        <VLine>
          <p>{whyLine(chapter.waiting)} Here is our plan. You only have to tap, and I will take you from one part to the next.</p>
          <dl className="divide-y">
            {rows.map(([name, what, mins]) => (
              <div key={name} className="flex items-baseline justify-between gap-3 py-2.5">
                <div>
                  <dt className="text-sm font-semibold">{name}</dt>
                  <dd className="text-sm text-muted-foreground">{what}</dd>
                </div>
                <dd className="shrink-0 text-sm font-medium tabular-nums">{mins} min</dd>
              </div>
            ))}
          </dl>
          {shortened !== null && (
            <p className="text-sm text-muted-foreground">You have {shortened} free questions left today, so this is the 10 minute lesson.</p>
          )}
          {closesOpen && <p className="text-sm text-muted-foreground">Starting this one closes the lesson you left halfway.</p>}
        </VLine>
        <StartButtons chapterId={chapter.chapterId} minutes={minutes}>
          {(minutes === 20 || canBeLonger) && (
            <Link href={studyHref({ chapterId: chapter.chapterId, minutes: minutes === 20 ? 10 : 20 })} prefetch={false} className={PLAIN}>
              {minutes === 20 ? "Only 10 minutes" : "20 minutes"}
            </Link>
          )}
        </StartButtons>
        {others.length > 0 && (
          <section aria-labelledby="other-chapters" className="scroll-mt-20 border-t pt-4">
            <h2 id="other-chapters" className="text-sm font-semibold">
              Another chapter
            </h2>
            <ul className="divide-y">
              {others.map((c) => (
                <li key={c.chapterId}>
                  <Link
                    href={studyHref({ chapterId: c.chapterId, minutes })}
                    prefetch={false}
                    className="flex min-h-11 items-center justify-between gap-3 rounded py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="min-w-0">
                      <span className="block font-medium text-brand-accent">{c.chapter}</span>
                      <span className="block text-xs text-muted-foreground">{c.place}</span>
                    </span>
                    <span className="shrink-0 text-xs text-muted-foreground">{c.waiting} mistakes</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}

/** Each idea missed: the quick question it was missed in, with its answer, then our notes on it. */
export function LearnView({ ideas }: { ideas: { name: string; note: ConceptUnit | null; check: StepCheck | null }[] }) {
  return (
    <>
      <p className="text-sm">
        {ideas.length === 1 ? "You missed one idea. Read this, and then we use it." : `You missed ${ideas.length} ideas. Read these, and then we use them.`}
      </p>
      {ideas.map(({ name, note, check }, i) => (
        <section key={name} aria-labelledby={`idea-${i}`} className="flex flex-col gap-3">
          <VLine wide>
            <h2 id={`idea-${i}`} className="text-lg font-semibold">
              {name}
            </h2>
            {check && (
              <div className="border-l-2 pl-3 text-sm">
                <div className="text-muted-foreground">
                  <MathText text={check.question} />
                </div>
                <div className="mt-1 font-medium">
                  Answer: <MathText text={check.options[check.right].text} />
                </div>
              </div>
            )}
            {note && <IdeaNote note={note} />}
          </VLine>
          <AnotherWay idea={name} />
        </section>
      ))}
    </>
  );
}

export function EndView({
  chapter,
  result: r,
  names,
  checked,
  missed,
  tomorrow,
}: {
  chapter: string;
  result: LessonResult;
  names: Record<string, string>;
  /** The quick questions were asked, not skipped over. */
  checked: boolean;
  /** Ideas missed in them. */
  missed: number;
  tomorrow: boolean;
}) {
  const list = (ideas: string[]) => ideas.map((i) => names[i]).join(" and ");
  const rows = [
    checked ? ["Check at the start", `${r.start.right} of ${r.start.total} right`] : null,
    r.practice.total > 0 ? ["Practice", `${r.practice.right} of ${r.practice.total} right`] : null,
    r.fix ? ["Old mistake", r.fix === "fixed" ? "Fixed" : "Still to fix"] : null,
  ].filter((x): x is string[] => x !== null);
  return (
    <>
      <h1 className="text-xl font-semibold tracking-tight">Lesson done</h1>
      <p className="mb-5 text-sm text-muted-foreground">{chapter}</p>
      <div className="space-y-4">
        <VLine>
          {r.can.length > 0 ? (
            <p>
              <span className="font-semibold">You can now do questions on this: {list(r.can)}.</span> You missed {r.can.length === 1 ? "it" : "them"} when we started.
            </p>
          ) : missed === 0 && checked ? (
            <p>
              <span className="font-semibold">You know the basics I asked about.</span> So we used the time to practise.
            </p>
          ) : (
            <p className="font-semibold">You finished the lesson.</p>
          )}
          <dl className="divide-y">
            {rows.map(([name, value]) => (
              <div key={name} className="flex items-baseline justify-between gap-3 py-2.5 text-sm">
                <dt className="font-medium">{name}</dt>
                <dd className="font-semibold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
          {r.practice.marked > 0 && (
            <p className="text-sm text-muted-foreground">
              You marked {r.practice.marked} written {r.practice.marked === 1 ? "answer" : "answers"} yourself.
            </p>
          )}
          {r.weak.length > 0 && (
            <p>
              <span className="font-semibold">Needs more practice:</span> {list(r.weak)}. We can do that next time.
            </p>
          )}
          {tomorrow && <p className="text-sm text-muted-foreground">Tomorrow I will ask you one question, to see if you still remember.</p>}
        </VLine>
        {/* Full loads: both pages are read again with these answers. */}
        <div className={CHOICES}>
          <a href="/me" className={FILLED}>
            Done for today
          </a>
          <a href={studyHref({ minutes: 10 })} className={OUTLINED}>
            10 more minutes
          </a>
        </div>
      </div>
    </>
  );
}
