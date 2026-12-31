import type { ReactNode } from "react";
import { Check, X } from "lucide-react";
import BlockText from "@/components/math/BlockText";
import KatexRenderer from "@/components/math/KatexRenderer";
import { publicImageUrl } from "@/lib/storage/imageUrl";
import { cn } from "@/lib/utils";
import type { PresentableQuestion } from "@/lib/present/viewModel";
import { pictureOpen } from "@/lib/lessons/pictures";
import type { Slide } from "@/lib/lessons/types";
import LessonPicture from "./LessonPicture";

export type LessonQuestion = PresentableQuestion & {
  /** "AFCAT 2019" for a past question, null for practice. */
  past: string | null;
};

const Title = ({ children }: { children: ReactNode }) => (
  <h2 className="mb-[0.6em] font-sans text-[1.15em] font-semibold leading-tight">{children}</h2>
);

const Kicker = ({ children }: { children: ReactNode }) => (
  <p className="mb-[0.6em] font-sans text-[0.6em] font-semibold text-muted-foreground">{children}</p>
);

/**
 * The slide's picture: beside its text on a board, so nothing scrolls away, and
 * under the question on a phone. The space is kept from the start, so an
 * answer's picture does not move the words when it opens.
 */
function Beside({ slide, shown, children }: { slide: Slide; shown: number; children: ReactNode }) {
  if (!("picture" in slide) || !slide.picture) return <>{children}</>;
  return (
    <div className="lg:grid lg:grid-cols-[11fr_9fr] lg:items-start lg:gap-[1em]">
      <div className={cn("min-w-0 lg:order-2", slide.picture.withAnswer && "max-lg:hidden")}>
        {pictureOpen(slide, shown) && <LessonPicture picture={slide.picture} />}
      </div>
      <div className="min-w-0">{children}</div>
      {slide.picture.withAnswer && pictureOpen(slide, shown) && (
        <div className="lg:hidden">
          <LessonPicture picture={slide.picture} />
        </div>
      )}
    </div>
  );
}

/** What a tap opened: always headed by the word, never by colour alone. */
function Answer({ children }: { children: ReactNode }) {
  return (
    <div className="mt-[0.8em] rounded-lg bg-result-right/10 px-[0.7em] py-[0.45em]">
      <span className="mr-[0.5em] font-sans text-[0.7em] font-semibold">Answer</span>
      {children}
    </div>
  );
}

function Points({ points, shown }: { points: string[]; shown: number }) {
  return (
    <ul className="space-y-[0.6em]" aria-live="polite">
      {points.slice(0, shown + 1).map((p) => (
        <li key={p} className="flex gap-[0.6em]">
          <span aria-hidden className="mt-[0.6em] h-[0.3em] w-[0.3em] shrink-0 rounded-full bg-current" />
          <span className="min-w-0">
            <KatexRenderer text={p} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function Question({
  q,
  slide,
  shown,
  supabaseUrl,
}: {
  q: LessonQuestion;
  slide: Extract<Slide, { kind: "question" }>;
  shown: number;
  supabaseUrl: string;
}) {
  const kind = q.past ? `Past question, ${q.past}` : "Practice question";
  return (
    <>
      <Kicker>{slide.challenge ? `${kind}. For those who finish first` : kind}</Kicker>
      {q.context && (
        <div className="mb-[0.6em] text-[0.82em] text-muted-foreground">
          <BlockText text={q.context} />
        </div>
      )}
      <BlockText text={q.text} />
      {q.imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={publicImageUrl(supabaseUrl, q.imageUrl)}
          alt="Question diagram"
          className="mt-[0.5em] max-h-[30vh] w-auto max-w-full rounded border bg-white"
        />
      )}
      <Beside slide={slide} shown={shown}>
        <ul className={cn("mt-[0.7em] grid list-none gap-x-[1.5em] gap-y-[0.3em] sm:grid-cols-2", slide.picture && q.options.some((o) => longOption(o.text)) && "lg:grid-cols-1")}>
          {q.options.map((o) => {
            const right = shown > 0 && o.label === q.answer?.correctLabel;
            return (
              <li
                key={o.label}
                className={cn(
                  "flex items-start gap-[0.4em] rounded-md px-[0.4em] py-[0.15em]",
                  right && "bg-result-right/10"
                )}
              >
                <span className="shrink-0 font-sans font-semibold">({o.label.toLowerCase()})</span>
                <span className="min-w-0">
                  <KatexRenderer text={o.text} />
                </span>
                {right && <Check className="mt-[0.2em] h-[1em] w-[1em] shrink-0 text-result-right" aria-label="Right answer" />}
              </li>
            );
          })}
        </ul>
      </Beside>
      {shown > 1 && q.answer?.solution && (
        <div className="mt-[0.8em] border-t pt-[0.6em] text-[0.85em]">
          <Kicker>Working</Kicker>
          {/* A long working in two columns, so the board does not scroll. */}
          <div className={cn(longWorking(q.answer.solution) && "lg:columns-2 lg:gap-[1.6em]")}>
            <BlockText text={q.answer.solution} solution />
          </div>
        </div>
      )}
    </>
  );
}

/** Beside a picture there is room for two short options in a row, not for two long ones. */
function longOption(option: string): boolean {
  return option.replace(/\\[a-z]+|\\[()]|[{}\s]/gi, "").length > 18;
}

/** Four lines or more. A table is never split between columns. */
function longWorking(solution: string): boolean {
  const lines = solution.split("\n").filter((l) => l.trim());
  return lines.length >= 4 && !lines.some((l) => l.trim().startsWith("|"));
}

/** One slide with its first `shown` parts open. Sizes are in em: the deck sets one text size for the room. */
export default function LessonSlide({
  slide,
  shown,
  questions,
  homeworkFrom,
  supabaseUrl,
}: {
  slide: Slide;
  shown: number;
  questions: ReadonlyMap<string, LessonQuestion>;
  /** The number of this slide's first homework question. */
  homeworkFrom: number;
  supabaseUrl: string;
}) {
  switch (slide.kind) {
    case "idea":
      return (
        <>
          <Title>{slide.title}</Title>
          {slide.formula && (
            <div className="mb-[0.8em] overflow-x-auto text-[1.15em]">
              <KatexRenderer text={`\\(\\displaystyle ${slide.formula}\\)`} />
            </div>
          )}
          <Beside slide={slide} shown={shown}>
            <Points points={slide.points} shown={shown} />
          </Beside>
        </>
      );
    case "worked":
      return (
        <>
          <Kicker>Worked example: {slide.title.toLowerCase()}</Kicker>
          <BlockText text={slide.prompt} />
          <Beside slide={slide} shown={shown}>
            <ol className="mt-[0.7em] space-y-[0.5em]" aria-live="polite">
              {slide.steps.slice(0, shown).map((step, i) => (
                <li key={step} className="flex gap-[0.6em]">
                  <span className="w-[1.1em] shrink-0 font-sans font-semibold text-muted-foreground">{i + 1}.</span>
                  <span className="min-w-0">
                    <KatexRenderer text={step} />
                  </span>
                </li>
              ))}
            </ol>
            {shown > slide.steps.length && (
              <Answer>
                <KatexRenderer text={slide.answer} />
              </Answer>
            )}
          </Beside>
        </>
      );
    case "try":
      return (
        <>
          <Kicker>Your turn: {slide.title.toLowerCase()}</Kicker>
          <BlockText text={slide.prompt} />
          <Beside slide={slide} shown={shown}>
            {shown > 0 && (
              <Answer>
                <KatexRenderer text={slide.answer} />
              </Answer>
            )}
            {shown > 1 && slide.working && (
              <div className="mt-[0.7em] text-[0.85em]">
                <KatexRenderer text={slide.working} />
              </div>
            )}
          </Beside>
        </>
      );
    case "question": {
      const q = questions.get(slide.questionId);
      return q ? <Question q={q} slide={slide} shown={shown} supabaseUrl={supabaseUrl} /> : null;
    }
    case "mistake":
      return (
        <>
          <Kicker>Common mistake</Kicker>
          <Title>{slide.title}</Title>
          <p className="flex items-start gap-[0.5em] rounded-lg bg-result-wrong/10 px-[0.7em] py-[0.45em]">
            <X className="mt-[0.2em] h-[1em] w-[1em] shrink-0 text-result-wrong" aria-hidden />
            <span className="shrink-0 font-sans font-semibold">Wrong</span>
            <KatexRenderer text={slide.wrong} />
          </p>
          {shown > 0 && (
            <p className="mt-[0.6em] flex items-start gap-[0.5em] rounded-lg bg-result-right/10 px-[0.7em] py-[0.45em]">
              <Check className="mt-[0.2em] h-[1em] w-[1em] shrink-0 text-result-right" aria-hidden />
              <span className="shrink-0 font-sans font-semibold">Right</span>
              <KatexRenderer text={slide.right} />
            </p>
          )}
          {slide.picture && pictureOpen(slide, shown) && <LessonPicture picture={slide.picture} />}
        </>
      );
    case "recap":
      return (
        <>
          <Title>What we learnt today</Title>
          <Points points={slide.points} shown={shown} />
        </>
      );
    case "homework":
      return (
        <>
          <Title>Homework</Title>
          <ol className="space-y-[0.8em] text-[0.85em]">
            {slide.questionIds.map((id, i) => {
              const q = questions.get(id);
              return q ? (
                <li key={id} className="flex gap-[0.6em]">
                  <span className="w-[1.1em] shrink-0 font-sans font-semibold text-muted-foreground">{homeworkFrom + i}.</span>
                  <div className="min-w-0">
                    <BlockText text={q.text} />
                    <ul className="mt-[0.2em] flex list-none flex-wrap gap-x-[1.4em] text-[0.9em]">
                      {q.options.map((o) => (
                        <li key={o.label} className="flex gap-[0.35em]">
                          <span className="font-sans font-semibold">({o.label.toLowerCase()})</span>
                          <KatexRenderer text={o.text} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : null;
            })}
          </ol>
        </>
      );
  }
}
