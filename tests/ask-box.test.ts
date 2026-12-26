/**
 * "How did you get it?" box on the question card (2026-12-26, lib/questions/askBox): after a wrong
 * pick on a bank MCQ a signed-in student sees three one-tap reasons and a box that sends their working
 * to V, with the solution held one tap away. The rules, the request and the words.
 */
import { describe, it, expect } from "vitest";
import {
  ASK_BOX_COPY,
  ASK_BOX_REASONS,
  askBoxLead,
  askBoxOn,
  askBoxRequest,
  cardExchangeTurns,
  holdSolutionForAsk,
  isAskBoxReason,
  reasonLine,
} from "@/lib/questions/askBox";
import { DEFAULT_CHAT_SETTINGS } from "@/lib/chat/settings";
import { CHAT_MESSAGE_MAX } from "@/lib/chat/validate";

const QID = "6f1c2a52-8a3e-4c5b-9d7e-1f2a3b4c5d6e";
const CID = "0b7c2a52-8a3e-4c5b-9d7e-1f2a3b4c5d6f";

const HELD = {
  surface: "bank",
  signedIn: true,
  switchOn: true,
  mcq: true,
  correct: false as boolean | null,
  cancelled: false,
  teacherSite: false,
  paperEditor: false,
};

describe("holdSolutionForAsk: when the card asks instead of opening the solution", () => {
  it("holds it for a signed-in student's wrong pick on a bank MCQ with the switch on", () => {
    expect(holdSolutionForAsk(HELD)).toBe(true);
  });

  it("never holds it for a right pick or an ungradable one", () => {
    expect(holdSolutionForAsk({ ...HELD, correct: true })).toBe(false);
    expect(holdSolutionForAsk({ ...HELD, correct: null })).toBe(false);
  });

  it("leaves every other card as it was: signed out, switch off, not the bank, not an MCQ, cancelled", () => {
    expect(holdSolutionForAsk({ ...HELD, signedIn: false })).toBe(false);
    expect(holdSolutionForAsk({ ...HELD, switchOn: false })).toBe(false);
    expect(holdSolutionForAsk({ ...HELD, surface: "guide" })).toBe(false);
    expect(holdSolutionForAsk({ ...HELD, mcq: false })).toBe(false);
    expect(holdSolutionForAsk({ ...HELD, cancelled: true })).toBe(false);
  });

  it("never asks on the teacher site or in the paper editor", () => {
    expect(holdSolutionForAsk({ ...HELD, teacherSite: true })).toBe(false);
    expect(holdSolutionForAsk({ ...HELD, paperEditor: true })).toBe(false);
  });
});

describe("askBoxOn: the switch", () => {
  it("needs the AI, explanations and the card switch, and not V's own ask-first question", () => {
    const on = { ...DEFAULT_CHAT_SETTINGS, aiEnabled: true, explainEnabled: true, askHowCard: true };
    expect(askBoxOn(on)).toBe(true);
    const askFirstOff = { ...on, askFirst: false };
    expect(askBoxOn(askFirstOff)).toBe(true);
    expect(askBoxOn({ ...on, aiEnabled: false })).toBe(false);
    expect(askBoxOn({ ...on, explainEnabled: false })).toBe(false);
    expect(askBoxOn({ ...on, askHowCard: false })).toBe(false);
  });
});

describe("askBoxRequest: what Send to V posts to /api/chat/typed", () => {
  it("sends the trimmed line as the student's working on the card, with the question and the pick", () => {
    expect(askBoxRequest({ questionId: QID, chose: "C", text: "  I used q = ne and multiplied \n", conversationId: CID, pagePath: "/browse" })).toEqual({
      ok: true,
      body: {
        message: "I used q = ne and multiplied",
        conversationId: CID,
        pagePath: "/browse",
        question: { id: QID, chose: "C", working: true, onCard: true },
      },
    });
  });

  it("refuses an empty line or one longer than a chat message", () => {
    expect(askBoxRequest({ questionId: QID, chose: "C", text: "   ", conversationId: CID, pagePath: null }).ok).toBe(false);
    const long = "x".repeat(CHAT_MESSAGE_MAX + 1);
    expect(askBoxRequest({ questionId: QID, chose: "C", text: long, conversationId: CID, pagePath: null }).ok).toBe(false);
    expect(askBoxRequest({ questionId: QID, chose: "C", text: "x".repeat(CHAT_MESSAGE_MAX), conversationId: CID, pagePath: null }).ok).toBe(true);
  });
});

describe("the three reasons", () => {
  it("are Calculation error, Guessed and Didn't know, in that order", () => {
    expect(ASK_BOX_REASONS.map((r) => r.label)).toEqual(["Calculation error", "Guessed", "Didn't know"]);
    expect(ASK_BOX_REASONS.map((r) => r.id)).toEqual(["calc", "guessed", "unknown"]);
  });

  it("each has its own line over the solution", () => {
    const lines = ASK_BOX_REASONS.map((r) => reasonLine(r.id));
    expect(new Set(lines).size).toBe(3);
    for (const line of lines) expect(line.length).toBeGreaterThan(10);
  });

  it("tells a reason from anything else", () => {
    expect(isAskBoxReason("calc")).toBe(true);
    expect(isAskBoxReason("misread")).toBe(false);
    expect(isAskBoxReason(undefined)).toBe(false);
  });
});

describe("the words", () => {
  it("asks about the option picked", () => {
    expect(askBoxLead("C")).toBe("You picked (C). How did you get it?");
  });

  it("has no em dash anywhere a student reads", () => {
    const all = [...Object.values(ASK_BOX_COPY), ...ASK_BOX_REASONS.flatMap((r) => [r.label, r.line]), askBoxLead("A")].join(" ");
    expect(all).not.toMatch(/—| – | -- /);
  });
});

describe("cardExchangeTurns: the card's exchange, as V's window keeps it", () => {
  it("is the student's line with the question card above it, then V's reply", () => {
    expect(
      cardExchangeTurns({ questionId: QID, chose: "C", text: "I multiplied", reply: { id: CID, text: "Divide.", links: ["/notes/x"], explained: true } })
    ).toEqual([
      { role: "user", text: "I multiplied", asked: { questionId: QID, chose: "C" } },
      { role: "assistant", text: "Divide.", id: CID, links: ["/notes/x"], source: "ai", explained: true, understood: null },
    ]);
  });
});
