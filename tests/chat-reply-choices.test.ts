import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { choicesOpen, shownTurn } from "@/lib/chat/replyChoices";
import { explainedTap } from "@/lib/chat/askVEvent";
import { BASICS_BUTTONS, offerAnswer } from "@/lib/basics/check";
import { HINT_BUTTONS } from "@/lib/chat/tryFirst";
import { COMEBACK_LATER_REPLY, COMEBACK_TRY_LABEL } from "@/lib/chat/comeBack";

const u = { role: "user" as const };
const v = { role: "assistant" as const };

describe("the student's choices in V's chat (2026-12-30)", () => {
  it("shows them until the student says something after V's question", () => {
    expect(choicesOpen([u, v], 1)).toBe(true);
    expect(choicesOpen([u, v, v], 1)).toBe(true);
    expect(choicesOpen([u, v, u], 1)).toBe(false);
    expect(choicesOpen([u, v, u, v], 1)).toBe(false);
  });

  it("shows the words tapped, without the question card already above them", () => {
    const asked = { questionId: "x" };
    expect(shownTurn({ text: "I picked (A). Explain this question.", asked, label: "Just explain" })).toEqual({ text: "Just explain", asked: undefined });
    expect(shownTurn({ text: "Hello", asked })).toEqual({ text: "Hello", asked });
  });

  it("still finds the explanation on a repeat tap, past V's question and the choice", () => {
    const id = "11111111-1111-4111-8111-111111111111";
    const text = "I picked (A). Explain this question.";
    const card = { questionId: id, chose: "A" } as unknown as Parameters<typeof explainedTap>[1];
    const turns = [
      { role: "user" as const, text, asked: card },
      { role: "assistant" as const, text: "How did you get it?" },
      { role: "user" as const, text, asked: card, label: "Just explain" },
      { role: "assistant" as const, text: "1. ...", explained: true },
    ];
    expect(explainedTap(turns, card, text)).toBe(2);
  });

  it("words the buttons as the student would say them, and typing one answers the offer", () => {
    expect(BASICS_BUTTONS.yes).toBe("Yes, check my basics");
    expect(BASICS_BUTTONS.no).toBe("Not now, just explain");
    expect(offerAnswer(BASICS_BUTTONS.yes)).toBe("yes");
    expect(offerAnswer(BASICS_BUTTONS.no)).toBe("no");
    expect(HINT_BUTTONS).toEqual({ try: "I'll try it now", explain: "Just explain" });
    expect(COMEBACK_TRY_LABEL).toBe("Yes, give me one");
    expect(COMEBACK_LATER_REPLY).toBe("No problem. Ask me anything when you are ready.");
  });

  it("draws all eleven places with the same right-hand choices", () => {
    const read = (f: string) => readFileSync(`src/components/chat/${f}.tsx`, "utf8");
    const uses = (f: string) => (read(f).match(/<VReplyChoices/g) ?? []).length;
    // Try it first, How did you get it, the slip, after a hint, which chapter, and V knows the screen (0400):
    // is it this one, not this question, which one.
    expect(uses("ChatWidget")).toBe(8);
    expect(uses("VBasicsCheck")).toBe(1);
    expect(uses("VComeBackCard")).toBe(1);
    // How's your study going, and its chapters.
    expect(uses("VCheckIn")).toBe(2);
  });

  it("keeps the shown words off the saved chat", () => {
    expect(readFileSync("src/components/chat/ChatWidget.tsx", "utf8")).toMatch(/label: _label,/);
  });
});
