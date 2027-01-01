/**
 * What V is told when a message is sent from a Study with V lesson
 * (2027-01-01). The window sends ids and ideas; the server reads the quick
 * question itself, so the student's browser never writes V's instructions.
 * Pure. Spec: tests/study-in-v.test.ts.
 */
export type LessonRef = {
  /** Concept slugs being taught or checked. */
  ideas: string[];
  /** The quick question on screen: a step of this question's stored steps. */
  check?: { questionId: string; step: number } | null;
  /** A practice question is on screen and not answered yet. */
  unanswered?: boolean;
};

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SLUG_RE = /^[a-z0-9][a-z0-9/_-]{0,119}$/i;
const MAX_IDEAS = 3;

export function parseLessonRef(raw: unknown): { ideas: string[]; check: { questionId: string; step: number } | null; unanswered: boolean } | null {
  if (!raw || typeof raw !== "object") return null;
  const o = raw as { ideas?: unknown; check?: unknown; unanswered?: unknown };
  if (!Array.isArray(o.ideas)) return null;
  const ideas = o.ideas.filter((i): i is string => typeof i === "string" && SLUG_RE.test(i)).slice(0, MAX_IDEAS);
  const c = (o.check ?? {}) as { questionId?: unknown; step?: unknown };
  const check =
    typeof c.questionId === "string" && UUID_RE.test(c.questionId) && typeof c.step === "number" && Number.isInteger(c.step) && c.step >= 0 && c.step < 100
      ? { questionId: c.questionId, step: c.step }
      : null;
  const unanswered = o.unanswered === true;
  return ideas.length > 0 || check || unanswered ? { ideas, check, unanswered } : null;
}

export function lessonNote(l: { ideas: readonly string[]; check: { question: string; options: readonly string[] } | null; unanswered: boolean }): string {
  const parts = ["The student is in the middle of a Study with V lesson and sent this from it."];
  if (l.check) {
    parts.push(
      `On their screen is this quick question: "${l.check.question}" Options: ${l.check.options.join(" | ")}. If their message is about it, help them work it out in a few short lines before naming the answer. It is not a bank question, so never call explain_question or recent_questions for it.`
    );
  } else if (l.ideas.length > 0) {
    parts.push(`On their screen are our notes on ${l.ideas.join(" and ")}. If their message names no topic, it is about that.`);
  }
  if (l.unanswered) {
    parts.push("They have not answered the question on their screen yet: if they ask how to start or for help, give one step to begin with and not the answer, unless they ask for the full solution.");
  }
  parts.push("If their message is about something else, answer that. Keep it short, so they can go back to the lesson.");
  return parts.join(" ");
}
