import { describe, expect, it } from "vitest";
import { settleAgainstKey, type PassAnswer } from "../scripts/ctet/keycheck-lib";
import type { KeyAnswer } from "../scripts/ctet/lib";

const pass = (id: string, answer: string, confidence = "HIGH"): PassAnswer => ({
  id,
  answer,
  value: "v",
  confidence,
  runnerUp: "",
  reasoning: `Working for ${id}.`,
});

describe("settleAgainstKey", () => {
  it("agreement: the key's letter with the pass's working", () => {
    const r = settleAgainstKey([pass("cdp:1", "B")], new Map<string, KeyAnswer>([["cdp:1", { kind: "one", option: 2 }]]));
    expect(r.settled).toEqual([{ id: "cdp:1", answer: "B", reasoning: "Working for cdp:1." }]);
    expect(r.disputes).toEqual([]);
    expect(r.score).toEqual({ agreed: 1, scored: 1, highWrong: 0 });
  });

  it("disagreement: held for the main session, never settled silently either way", () => {
    const r = settleAgainstKey([pass("cdp:2", "A")], new Map<string, KeyAnswer>([["cdp:2", { kind: "one", option: 3 }]]));
    expect(r.settled).toEqual([]);
    expect(r.disputes).toEqual([{ id: "cdp:2", pass: "A", key: "C", confidence: "HIGH", runnerUp: "" }]);
    expect(r.score).toEqual({ agreed: 0, scored: 1, highWrong: 1 });
  });

  it("two accepted: the pass's letter if it is one of them, a notice naming both, grace in mocks", () => {
    const key = new Map<string, KeyAnswer>([
      ["evs:70", { kind: "any", options: [2, 4] }],
      ["evs:71", { kind: "any", options: [1, 3] }],
    ]);
    const r = settleAgainstKey([pass("evs:70", "D"), pass("evs:71", "B")], key);
    expect(r.settled[0]).toMatchObject({ id: "evs:70", answer: "D", grace: true });
    expect(r.settled[0].notice).toBe("CBSE's final answer key accepts both option (2) and option (4) for this question.");
    // The pass chose neither accepted option: a dispute, not a guess.
    expect(r.disputes.map((d) => d.id)).toEqual(["evs:71"]);
  });

  it("all accepted: a notice and grace, keeping the pass's letter as the marked option", () => {
    const r = settleAgainstKey([pass("maths:40", "C")], new Map<string, KeyAnswer>([["maths:40", { kind: "all" }]]));
    expect(r.settled[0]).toMatchObject({ id: "maths:40", answer: "C", grace: true });
    expect(r.settled[0].notice).toMatch(/accepts every option/);
  });

  it("dropped: cancelled, whatever the pass said", () => {
    const r = settleAgainstKey([pass("english-l1:116", "A")], new Map<string, KeyAnswer>([["english-l1:116", { kind: "drop" }]]));
    expect(r.settled[0]).toMatchObject({ id: "english-l1:116", answer: "CANCELLED" });
    expect(r.cancelled).toEqual(["english-l1:116"]);
  });

  it("refuses a question with no key entry, and a key entry with no pass answer", () => {
    expect(() => settleAgainstKey([pass("cdp:9", "A")], new Map())).toThrow(/cdp:9 has no key entry/);
    expect(() => settleAgainstKey([], new Map<string, KeyAnswer>([["cdp:9", { kind: "one", option: 1 }]]))).toThrow(/cdp:9 has no pass answer/);
  });
});
