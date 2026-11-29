/**
 * Settle a blind pass against CBSE's final key. Pure; tested in
 * tests/ctet-keycheck.test.ts. The KEY supplies the letter; the PASS supplies the
 * working (stored as the solution). A disagreement is never settled here: it
 * goes to the main session, which reads the question and decides.
 */
import type { KeyAnswer } from "./lib";

export type PassAnswer = { id: string; answer: string; value: string; confidence: string; runnerUp?: string; reasoning: string };

export type Settled = {
  id: string;
  /** A-D, or CANCELLED for a question CBSE dropped. */
  answer: string;
  reasoning: string;
  notice?: string;
  grace?: true;
};

export type Dispute = { id: string; pass: string; key: string; confidence: string; runnerUp: string };

const LETTER = ["A", "B", "C", "D"];

export function settleAgainstKey(answers: PassAnswer[], key: Map<string, KeyAnswer>) {
  const settled: Settled[] = [];
  const disputes: Dispute[] = [];
  const cancelled: string[] = [];
  let agreed = 0;
  let scored = 0;
  let highWrong = 0;

  const byId = new Map(answers.map((a) => [a.id, a]));
  for (const id of key.keys()) if (!byId.has(id)) throw new Error(`${id} has no pass answer`);

  for (const a of answers) {
    const k = key.get(a.id);
    if (!k) throw new Error(`${a.id} has no key entry`);
    if (k.kind === "drop") {
      settled.push({ id: a.id, answer: "CANCELLED", reasoning: a.reasoning });
      cancelled.push(a.id);
      continue;
    }
    if (k.kind === "all") {
      settled.push({
        id: a.id,
        answer: a.answer,
        reasoning: a.reasoning,
        notice: "CBSE's final answer key accepts every option for this question: it was awarded to all candidates.",
        grace: true,
      });
      continue;
    }
    scored++;
    const accepted = k.kind === "one" ? [k.option] : k.options;
    const ok = accepted.map((o) => LETTER[o - 1]).includes(a.answer);
    if (!ok) {
      if (a.confidence === "HIGH") highWrong++;
      disputes.push({ id: a.id, pass: a.answer, key: accepted.map((o) => LETTER[o - 1]).join("/"), confidence: a.confidence, runnerUp: a.runnerUp ?? "" });
      continue;
    }
    agreed++;
    if (k.kind === "one") settled.push({ id: a.id, answer: a.answer, reasoning: a.reasoning });
    else
      settled.push({
        id: a.id,
        answer: a.answer,
        reasoning: a.reasoning,
        notice: `CBSE's final answer key accepts both option (${k.options[0]}) and option (${k.options[1]}) for this question.`,
        grace: true,
      });
  }
  return { settled, disputes, cancelled, score: { agreed, scored, highWrong } };
}
