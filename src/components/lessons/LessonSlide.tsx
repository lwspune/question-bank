import type { ReactNode } from "react";
import { AlertTriangle, Check, X, Zap } from "lucide-react";
import BlockText from "@/components/math/BlockText";
import KatexRenderer from "@/components/math/KatexRenderer";
import { publicImageUrl } from "@/lib/storage/imageUrl";
import { cn } from "@/lib/utils";
import type { PresentableQuestion } from "@/lib/present/viewModel";
import { pictureOpen } from "@/lib/lessons/pictures";
import { lowerFirst } from "@/lib/lessons/slideName";
import type { Slide } from "@/lib/lessons/types";
import LessonPicture from "./LessonPicture";

export type LessonQuestion = PresentableQuestion & {
  /** "AFCAT 2019" for a past question, null for practice. */
  past: string | null;
  /** "asked in 4 papers", null when it came once. */
  asked: string | null;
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
    <div className="lg:grid lg:grid-cols-[minmax(min-content,11fr)_9fr] lg:items-start lg:gap-[1em]">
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

/** The figure printed with a bank question. */
const Diagram = ({ url, supabaseUrl, tall }: { url: string; supabaseUrl: string; tall: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={publicImageUrl(supabaseUrl, url)} alt="Question diagram" className={cn("mt-[0.5em] w-auto max-w-full rounded border bg-white", tall)} />
);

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
  const kind = q.past ? `Past question, ${q.past}${q.asked ? `, ${q.asked}` : ""}` : "Practice question";
  const trapOpen = slide.trap && shown > 2;
  const fasterOpen = slide.faster && shown > (slide.trap ? 3 : 2);
  const long = isLong(q);
  // The wrong options have done their work once the working is open.
  const options = shown > 1 && q.options.some((o) => plain(o.text).length > 45) ? q.options.filter((o) => o.label === q.answer?.correctLabel) : q.options;
  return (
    <div className={cn(long && "sm:text-[0.8em]")}>
      <Kicker>{slide.challenge ? `${kind}. For those who finish first` : kind}</Kicker>
      {q.context && (
        <div className="mb-[0.6em] text-[0.82em] text-muted-foreground">
          <BlockText text={tight(q.context)} />
        </div>
      )}
      <BlockText text={tight(q.text)} />
      {q.imageUrl && <Diagram url={q.imageUrl} supabaseUrl={supabaseUrl} tall="max-h-[30vh]" />}
      <Beside slide={slide} shown={shown}>
        <ul className={cn("mt-[0.7em] grid list-none gap-x-[1.5em] gap-y-[0.3em] sm:grid-cols-2", slide.picture && (q.options.some((o) => longOption(o.text)) ? "lg:grid-cols-[1fr]" : "lg:grid-cols-[auto_auto] lg:justify-start"))}>
          {options.map((o) => {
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
                {/* Never narrower than its longest formula, or the tick would sit on it. */}
                <span>
                  <KatexRenderer text={o.text} />
                </span>
                {right && <Check className="mt-[0.2em] h-[1em] w-[1em] shrink-0 text-result-right" aria-label="Right answer" />}
              </li>
            );
          })}
        </ul>
      </Beside>
      {shown > 1 && q.answer?.solution && (
        <div className={cn("mt-[0.8em] border-t pt-[0.6em] text-[0.85em]", plain(q.answer.solution).length > 420 && "lg:text-[0.75em]")}>
          <Kicker>Working</Kicker>
          {/* A long working in two columns, so the board does not scroll. */}
          <div className={cn(longWorking(q.answer.solution) && "lg:columns-2 lg:gap-[1.6em]")}>
            <BlockText text={tight(q.answer.solution)} solution />
          </div>
        </div>
      )}
      {trapOpen && (
        <p className="mt-[0.7em] flex items-start gap-[0.5em] rounded-lg bg-result-wrong/10 px-[0.7em] py-[0.4em] text-[0.85em]">
          <AlertTriangle className="mt-[0.2em] h-[1em] w-[1em] shrink-0 text-result-wrong" aria-hidden />
          <span className="shrink-0 font-sans font-semibold">Trap</span>
          <span className="min-w-0">
            <KatexRenderer text={slide.trap!} />
          </span>
        </p>
      )}
      {fasterOpen && (
        <p className="mt-[0.5em] flex items-start gap-[0.5em] rounded-lg bg-muted px-[0.7em] py-[0.4em] text-[0.85em]">
          <Zap className="mt-[0.2em] h-[1em] w-[1em] shrink-0" aria-hidden />
          <span className="shrink-0 font-sans font-semibold">Faster</span>
          <span className="min-w-0">
            <KatexRenderer text={slide.faster!} />
          </span>
        </p>
      )}
    </div>
  );
}

/** The letters a class reads, without the maths commands. */
const plain = (text: string) => text.replace(/\\[a-z]+|\\[()]|[{}]/gi, "");

/** Statements printed with an empty line between them would push the options off the board. */
const tight = (text: string) => text.replace(/\n\s*\n/g, "\n");

/** Too much to read at full size without scrolling. */
function isLong(q: LessonQuestion): boolean {
  const all = plain(tight([q.context ?? "", q.text, ...q.options.map((o) => o.text)].join(" ")));
  return all.length + 40 * (all.split("\n").length - 1) > 330;
}

/** Beside a picture there is room for two short options in a row, not for two long ones. */
function longOption(option: string): boolean {
  return plain(option).replace(/\s/g, "").length > 14;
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
          <Kicker>Worked example: {lowerFirst(slide.title)}</Kicker>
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
          <Kicker>Your turn: {lowerFirst(slide.title)}</Kicker>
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
    case "check":
      return (
        <>
          <Kicker>Quick check: {lowerFirst(slide.skill)}</Kicker>
          <BlockText text={slide.prompt} />
          <Beside slide={slide} shown={shown}>
            {shown > 0 && (
              <Answer>
                <KatexRenderer text={slide.answer} />
              </Answer>
            )}
            {shown > 1 && (
              <div className="mt-[0.7em] rounded-lg bg-muted px-[0.7em] py-[0.4em] text-[0.85em]">
                <p>
                  <span className="mr-[0.5em] font-sans font-semibold">Reminder</span>
                  <KatexRenderer text={slide.reminder} />
                </p>
                {slide.more && <p className="mt-[0.4em] font-sans text-[0.75em] text-muted-foreground">Teach it again: {slide.more}</p>}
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
          {slide.picture && pictureOpen(slide, shown) && (
            // A tall picture would push the title off the board.
            <div className={cn("height" in slide.picture && slide.picture.height > 240 && "lg:max-w-md")}>
              <LessonPicture picture={slide.picture} />
            </div>
          )}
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
                    {q.context && <BlockText text={tight(q.context)} />}
                    <BlockText text={tight(q.text)} />
                    {q.imageUrl && <Diagram url={q.imageUrl} supabaseUrl={supabaseUrl} tall="max-h-[24vh]" />}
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
