/**
 * V remembers the slip (owner, 2026-12-15; step 4 of the human-tutor plan,
 * V_LEARNING_LOOP.md): the step a student's working went wrong at, saved after
 * "How did you get it?", and said back by the window on a later wrong pick in
 * the same topic. Pure core: lib/chat/rememberSlip.ts.
 */
import { describe, it, expect } from "vitest";
import {
  SAME_SLIP_MESSAGE,
  SLIP_BUTTONS,
  SLIP_MAX,
  SLIP_RETIRE_LINE,
  isSameSlipMessage,
  offersSlip,
  slipLine,
  slipRequest,
  slipWhen,
  splitSlipLine,
} from "@/lib/chat/rememberSlip";
import { tapTurnNote } from "@/lib/chat/facts";
import { parseAskedQuestion } from "@/lib/chat/questionTools";
import { tappedFrom } from "@/lib/chat/questionToolSet";
import type { AskVDetail } from "@/lib/chat/askVEvent";

const Q = "5c3bac95-e120-4ccc-b83e-dbbe02cae9a0";

describe("splitSlipLine: the hidden last line of V's answer to the working", () => {
  it("takes the slip off the reply and returns it", () => {
    const r = splitSlipLine("You used sin where cos goes.\n\n1. Height = l cos θ.\n\nAnswer: (B)\nSlip: you used the radius l sin θ where the height l cos θ goes.");
    expect(r.text).toBe("You used sin where cos goes.\n\n1. Height = l cos θ.\n\nAnswer: (B)");
    expect(r.slip).toBe("you used the radius l sin θ where the height l cos θ goes");
  });

  it("reads a bolded label and a capital You", () => {
    expect(splitSlipLine("Answer: (B)\n**Slip:** You added the two speeds.").slip).toBe("you added the two speeds");
  });

  it("leaves a reply with no slip line as it is", () => {
    const reply = "Answer: (B)\nThe slip was in step 2.";
    expect(splitSlipLine(reply)).toEqual({ text: reply, slip: null });
  });

  it("removes a slip line it will not save: none, not about the student, or too long", () => {
    expect(splitSlipLine("Answer: (B)\nSlip: none")).toEqual({ text: "Answer: (B)", slip: null });
    expect(splitSlipLine("Answer: (B)\nSlip: the solution uses cos")).toEqual({ text: "Answer: (B)", slip: null });
    expect(splitSlipLine(`Answer: (B)\nSlip: you ${"x".repeat(SLIP_MAX)}`)).toEqual({ text: "Answer: (B)", slip: null });
  });

  it("only reads the last line: a Slip: earlier in the reply stays", () => {
    const reply = "Slip: you rounded early.\nAnswer: (B)";
    expect(splitSlipLine(reply)).toEqual({ text: reply, slip: null });
  });
});

describe("slipWhen: when the slip was saved, in the student's words (IST)", () => {
  const now = new Date("2026-12-15T10:00:00+05:30"); // a Tuesday
  it.each([
    ["2026-12-15T08:00:00+05:30", "Earlier today"],
    ["2026-12-14T23:30:00+05:30", "Yesterday"],
    ["2026-12-12T09:00:00+05:30", "On Saturday"],
    ["2026-12-08T09:00:00+05:30", "Last week"],
    ["2026-12-02T09:00:00+05:30", "Last week"],
    ["2026-11-30T09:00:00+05:30", "On 30 Nov"],
  ])("%s is %s", (at, words) => {
    expect(slipWhen(new Date(at), now)).toBe(words);
  });

  it("goes by the IST day, not 24 hours: 00:30 IST today after 23:00 yesterday", () => {
    expect(slipWhen(new Date("2026-12-14T23:00:00+05:30"), new Date("2026-12-15T00:30:00+05:30"))).toBe("Yesterday");
  });
});

describe("slipLine: the window's opening line, built by code", () => {
  it("says when, the topic and the slip, then asks", () => {
    expect(
      slipLine({
        slip: "you used the radius l sin θ where the height l cos θ goes",
        subtopic: "Conical Pendulum",
        savedAt: new Date("2026-12-08T09:00:00+05:30"),
        now: new Date("2026-12-15T10:00:00+05:30"),
      })
    ).toBe("Last week, in Conical Pendulum, you used the radius l sin θ where the height l cos θ goes. Is it the same thing here?");
  });

  it("fixed words for the buttons and the line under the answer", () => {
    expect(SLIP_BUTTONS).toEqual({ same: "Yes, same", other: "No, something else", explain: "Just explain", forget: "Forget this" });
    expect(SAME_SLIP_MESSAGE).toBe("Yes, same.");
    expect(isSameSlipMessage("Yes, same.")).toBe(true);
    expect(isSameSlipMessage("yes same")).toBe(false);
    expect(SLIP_RETIRE_LINE).toBe("Get the next one right and V stops bringing this up.");
  });
});

describe("offersSlip: which Ask V taps look for a saved slip", () => {
  const wrong: AskVDetail = { questionId: Q, chose: "C", wrong: true };
  it("a wrong pick on a bank question, switch on, not asked before", () => {
    expect(offersSlip(wrong, true, new Set())).toBe(true);
  });
  it("never with the switch off, a right or no pick, a follow-up card, a notes item, or asked before", () => {
    expect(offersSlip(wrong, false, new Set())).toBe(false);
    expect(offersSlip({ questionId: Q, chose: "B" }, true, new Set())).toBe(false);
    expect(offersSlip({ questionId: Q, chose: null }, true, new Set())).toBe(false);
    expect(offersSlip({ ...wrong, after: "x" } as AskVDetail, true, new Set())).toBe(false);
    expect(offersSlip({ notes: { route: "r", chapter: "c", kind: "practice", index: 0 } } as unknown as AskVDetail, true, new Set())).toBe(false);
    expect(offersSlip(wrong, true, new Set([`ask:${Q}`]))).toBe(false);
  });
  it("the request for Yes, same names the question, the pick and sameSlip", () => {
    expect(slipRequest(wrong)).toEqual({ id: Q, chose: "C", sameSlip: true });
  });
});

describe("the server side of Yes, same", () => {
  it("parseAskedQuestion keeps sameSlip only with a pick, and never takes a slip text from the browser", () => {
    expect(parseAskedQuestion({ id: Q, chose: "C", sameSlip: true })).toMatchObject({ id: Q, chose: "C", sameSlip: true });
    expect(parseAskedQuestion({ id: Q, chose: null, sameSlip: true })).not.toHaveProperty("sameSlip");
    expect(parseAskedQuestion({ id: Q, chose: "C", slip: "you did x" })).not.toHaveProperty("slip");
  });

  it("pins V's tools to the tapped question for Yes, same", () => {
    const asked = parseAskedQuestion({ id: Q, chose: "C", sameSlip: true })!;
    expect(tappedFrom(asked, SAME_SLIP_MESSAGE)).toMatchObject({ id: Q, chose: "C" });
  });

  it("tells V the slip and to go straight to that step", () => {
    const note = tapTurnNote({ questionId: Q, message: SAME_SLIP_MESSAGE, followsUp: false, chose: "C", slip: "you used sin where cos goes" })!;
    expect(note).toContain("you used sin where cos goes");
    expect(note).toMatch(/call explain_question/i);
    expect(note).toMatch(/straight to/i);
  });

  it("with the slip gone (answered right meanwhile), Yes, same is explained from the start", () => {
    const note = tapTurnNote({ questionId: Q, message: SAME_SLIP_MESSAGE, followsUp: false, chose: "C" })!;
    expect(note).toMatch(/call explain_question/i);
    expect(note).not.toMatch(/straight to/i);
  });

  it("asks V for the hidden Slip line on the working only when slips are kept", () => {
    const base = { questionId: Q, message: "I used sin 60", followsUp: false, working: true, chose: "C" };
    expect(tapTurnNote({ ...base, askSlip: true })).toMatch(/Slip: you /);
    expect(tapTurnNote(base)).not.toMatch(/Slip:/);
  });

  it("tells V a message with no working (a request, a guess, only an answer) is Slip: none (2026-12-23)", () => {
    // 10 of the 14 slips kept by 2026-12-22 came from messages like "In Marathi explain" or
    // "Short trick for average": V named a slip it could not have seen.
    const base = { questionId: Q, message: "In Marathi explain", followsUp: false, working: true, chose: "C" };
    const note = tapTurnNote({ ...base, askSlip: true })!;
    expect(note).toMatch(/does not say how they worked it out/i);
    expect(note).toMatch(/a request, a guess, only an answer or a number\), the line is "Slip: none"/);
  });
});

describe("V's memory: a stored Yes, same keeps its question card on reload", () => {
  it("shows the tapped question above Yes, same, like I guessed", async () => {
    const { historyTurns } = await import("@/lib/chat/conversation");
    const row = {
      id: "r1",
      eventType: "typed_question",
      questionId: null,
      createdAt: "2026-12-15T05:00:00Z",
      message: SAME_SLIP_MESSAGE,
      reply: "Here the height is l cos 60°.",
      replySource: "ai",
      replyLinks: null,
      feedback: null,
      conversationId: "6f1c2a52-8a3e-4c5b-9d7e-1f2a3b4c5d6e",
      pagePath: "/browse",
      signedIn: true,
      askedQuestionId: Q,
    } as const;
    expect(historyTurns([row])[0]).toEqual({ role: "user", text: SAME_SLIP_MESSAGE, asked: { questionId: Q, chose: null } });
  });
});
