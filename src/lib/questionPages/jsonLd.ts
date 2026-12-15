/**
 * schema.org structured data for a question page: Google's Education Q&A shape
 * (a Quiz holding one Question), as PYQBox and Allen use. Pure.
 * Spec: tests/question-pages.test.ts.
 *
 * Text is plain (displayStem): maths markup in structured data reads as noise.
 * Positions are the options' order (A = 0), as the format asks.
 */
import { displayStem } from "./slug";

export type JsonLdOption = { label: string; text: string; isCorrect: boolean };

export function questionJsonLd(input: {
  url: string;
  stem: string;
  chapter: string;
  format: string | undefined;
  options: readonly JsonLdOption[];
  /** The answer when there are no options: a numeric key or a model answer. */
  answerText: string | null;
  solution: string | null;
}): Record<string, unknown> {
  const explanation = input.solution ? { answerExplanation: { "@type": "Comment", text: displayStem(input.solution) } } : {};
  const hasOptions = input.options.length > 0;

  const question: Record<string, unknown> = {
    "@type": "Question",
    eduQuestionType: !hasOptions ? "Flashcard" : input.format === "msq" ? "Checkbox" : "Multiple choice",
    learningResourceType: "Practice problem",
    text: displayStem(input.stem),
  };

  if (hasOptions) {
    const answers = input.options.map((o, i) => ({ "@type": "Answer", position: i, text: displayStem(o.text), correct: o.isCorrect }));
    const right = answers.filter((a) => a.correct).map(({ correct: _c, ...a }) => ({ ...a, ...explanation }));
    const wrong = answers.filter((a) => !a.correct).map(({ correct: _c, ...a }) => a);
    question.acceptedAnswer = right.length === 1 ? right[0] : right;
    if (wrong.length) question.suggestedAnswer = wrong;
  } else {
    question.acceptedAnswer = { "@type": "Answer", text: displayStem(input.answerText ?? input.solution ?? ""), ...explanation };
  }

  return {
    "@context": "https://schema.org",
    "@type": "Quiz",
    url: input.url,
    about: { "@type": "Thing", name: input.chapter },
    hasPart: [question],
  };
}
