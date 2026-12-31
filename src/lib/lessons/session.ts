/** Moving through a class session. Pure; components/lessons renders it. Spec: tests/lesson-session.test.ts. */
import type { LessonSession, Slide, Stage } from "./types";

export type FlatSlide = { slide: Slide; stage: Stage };

/** Which slide is on screen, and how many of its parts have been opened. */
export type Position = { index: number; shown: number };

/** Taps needed to open everything on a slide after it first appears. */
export function presses(slide: Slide): number {
  switch (slide.kind) {
    case "idea":
    case "recap":
      return Math.max(0, slide.points.length - 1);
    case "worked":
      return slide.steps.length + 1;
    case "try":
      return slide.working ? 2 : 1;
    case "check":
      return 2;
    case "question":
      return 2 + (slide.trap ? 1 : 0) + (slide.faster ? 1 : 0);
    case "mistake":
      return 1;
    case "homework":
      return 0;
  }
}

export function flattenSession(session: LessonSession): FlatSlide[] {
  return session.stages.flatMap((stage) => stage.slides.map((slide) => ({ slide, stage })));
}

export const startPosition = (): Position => ({ index: 0, shown: 0 });

export function forward(slides: FlatSlide[], at: Position): Position {
  if (at.shown < presses(slides[at.index].slide)) return { ...at, shown: at.shown + 1 };
  return at.index < slides.length - 1 ? { index: at.index + 1, shown: 0 } : at;
}

/** The previous slide comes back fully open: the teacher is returning to something already shown. */
export function back(slides: FlatSlide[], at: Position): Position {
  if (at.shown > 0) return { ...at, shown: at.shown - 1 };
  return at.index > 0 ? { index: at.index - 1, shown: presses(slides[at.index - 1].slide) } : at;
}

export function goTo(slides: FlatSlide[], index: number): Position {
  return { index: Math.min(slides.length - 1, Math.max(0, index)), shown: 0 };
}

export function sessionMinutes(session: LessonSession): number {
  return session.stages.reduce((sum, s) => sum + s.minutes, 0);
}

export function bankQuestionIds(session: LessonSession): string[] {
  const ids = flattenSession(session).flatMap(({ slide }) =>
    slide.kind === "question" ? [slide.questionId] : slide.kind === "homework" ? slide.questionIds : []
  );
  return [...new Set(ids)];
}

/** The number of a homework slide's first question, so the list runs on over its slides. */
export function homeworkStart(slides: FlatSlide[], index: number): number {
  return slides.slice(0, index).reduce((n, { slide }) => n + (slide.kind === "homework" ? slide.questionIds.length : 0), 1);
}

/** What the forward button says: the next thing it will show. */
export function forwardLabel(slides: FlatSlide[], at: Position): string {
  const { slide } = slides[at.index];
  if (at.shown >= presses(slide)) return at.index < slides.length - 1 ? "Next slide" : "End of class";
  switch (slide.kind) {
    case "worked":
      return at.shown < slide.steps.length ? "Next step" : "Show answer";
    case "try":
      return at.shown === 0 ? "Show answer" : "Show working";
    case "check":
      return at.shown === 0 ? "Show answer" : "Show reminder";
    case "question":
      if (at.shown < 2) return at.shown === 0 ? "Show answer" : "Show working";
      return at.shown === 2 && slide.trap ? "Show the trap" : "Show the faster way";
    case "mistake":
      return "Show the right way";
    default:
      return "Next point";
  }
}

/** The session with only the questions the bank still shows, so a hidden one never leaves a blank slide. */
export function withQuestions(session: LessonSession, available: ReadonlySet<string>): LessonSession {
  return {
    ...session,
    stages: session.stages.map((stage) => ({
      ...stage,
      slides: stage.slides.flatMap((slide): Slide[] => {
        if (slide.kind === "question") return available.has(slide.questionId) ? [slide] : [];
        if (slide.kind !== "homework") return [slide];
        const questionIds = slide.questionIds.filter((id) => available.has(id));
        return questionIds.length > 0 ? [{ ...slide, questionIds }] : [];
      }),
    })),
  };
}
