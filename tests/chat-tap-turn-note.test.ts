/**
 * The tapped-question note (2026-11-24). Twice on 22-23 Nov a student tapped
 * Ask V on a question and V replied "I can't see which question is on your
 * screen": the tap was named only in the system tail, and late in a
 * conversation full of earlier "Explain this question." turns V lost it. The
 * note now goes straight after the student's message (lib/chat/anthropic.ts).
 */
import { describe, it, expect } from "vitest";
import { tapTurnNote } from "@/lib/chat/facts";
import { HINT_CHECK_NOTE } from "@/lib/chat/checkLine";
import { HINT_MESSAGE } from "@/lib/chat/tryFirst";
import { lastQuestionAbout, type ModelTurn } from "@/lib/chat/conversation";

const ID = "6c22e01e-1c4a-4a57-93da-2741c559c91d";
const OTHER = "0f8fad5b-d9cb-469f-a165-70867728950e";

describe("tapTurnNote", () => {
  it("names the tapped question on the Ask V message", () => {
    const note = tapTurnNote({ questionId: ID, message: "Explain this question.", followsUp: false });
    expect(note).toContain(ID);
    expect(note).toContain("explain_question");
  });

  it("covers the picked and skipped forms of the Ask V message", () => {
    expect(tapTurnNote({ questionId: ID, message: "I picked (B). Explain this question.", followsUp: false })).not.toBeNull();
    expect(tapTurnNote({ questionId: ID, message: "I skipped this one. Explain this question.", followsUp: false })).not.toBeNull();
  });

  it("adds nothing to a typed follow-up about the same question", () => {
    expect(tapTurnNote({ questionId: ID, message: "Dont bring e", followsUp: false, lastAbout: ID })).toBeNull();
    // Unknown history (no lastAbout given): as before, nothing.
    expect(tapTurnNote({ questionId: ID, message: "Dont bring e", followsUp: false })).toBeNull();
  });

  // 2026-12-23: after the "Try it first" offer, 94 students typed instead of tapping a button
  // (16-23 Dec) and in 43 V never looked the tapped question up: it carried on with the chat's
  // earlier question, or asked "what do you want help with?" after "Bata bhai".
  describe("a typed message on a question the chat was not about", () => {
    it("tells V the message is about the tapped question, after another question", () => {
      const note = tapTurnNote({ questionId: ID, message: "Can't I substitute e^x as t", followsUp: false, lastAbout: OTHER })!;
      expect(note).toContain(ID);
      expect(note).toContain("typed this instead of tapping a button");
      expect(note).toMatch(/never answer it from an earlier question/i);
      expect(note).toMatch(/bata/);
    });

    it("tells V the same on the first message of a chat", () => {
      expect(tapTurnNote({ questionId: ID, message: "Bata bhai", followsUp: false, lastAbout: null })).toContain(ID);
    });

    // With the check rule in V's prompt, "Bata bhai" was answered "what do you want?" in 26 of 36 replays;
    // with this line it was explained 20 of 20 (2026-12-26).
    it("says a short tell-me asks for the explanation now, not a question back", () => {
      const note = tapTurnNote({ questionId: ID, message: "Bata bhai", followsUp: false, lastAbout: null })!;
      expect(note).toMatch(/bata bhai/);
      expect(note).toMatch(/do not ask what they want or offer a hint, call explain_question now/);
    });

    it("leaves room for a message about something else", () => {
      expect(tapTurnNote({ questionId: ID, message: "Bata bhai", followsUp: false, lastAbout: null })).toMatch(/unless it clearly asks about something else/);
    });

    it("never says a question id should be shown to the student", () => {
      expect(tapTurnNote({ questionId: ID, message: "Ha", followsUp: false, lastAbout: null })).toMatch(/never show the student the question id/i);
    });

    it("adds nothing on a follow-up card", () => {
      expect(tapTurnNote({ questionId: ID, message: "Bata bhai", followsUp: true, lastAbout: OTHER })).toBeNull();
    });

    it("adds nothing on a Reply to an earlier message, which says what it is about", () => {
      expect(tapTurnNote({ questionId: ID, message: "why step 2", followsUp: false, lastAbout: OTHER, replying: true })).toBeNull();
    });

    it("never calls the pick wrong: a typed message's pick is not known to be wrong", () => {
      expect(tapTurnNote({ questionId: ID, message: "Bata bhai", followsUp: false, lastAbout: OTHER, chose: "B" })).not.toMatch(/wrong\./);
    });
  });

  it("adds nothing without a tapped question", () => {
    expect(tapTurnNote({ questionId: null, message: "Explain this question.", followsUp: false })).toBeNull();
  });

  it("adds nothing on a follow-up card, which builds on the earlier explanation", () => {
    expect(tapTurnNote({ questionId: ID, message: "Explain this question.", followsUp: true })).toBeNull();
  });
});

// 2026-12-23 (0373, check as it goes): with checks on, the hint ends with a check on the next thing it leads to.
describe("tapTurnNote: the hint's check", () => {
  const hint = { questionId: "q1", message: HINT_MESSAGE, followsUp: false };
  it("asks for the check after the hint only when checks are on", () => {
    expect(tapTurnNote({ ...hint, checks: true })).toContain(HINT_CHECK_NOTE);
    expect(tapTurnNote(hint)).not.toContain("Check after 0");
    expect(tapTurnNote({ ...hint, checks: false })).not.toContain("Check after 0");
  });
  it("adds nothing about a check to other taps", () => {
    expect(tapTurnNote({ questionId: "q1", message: "Explain this question.", followsUp: false, checks: true }) ?? "").not.toContain("Check after");
  });
});

describe("lastQuestionAbout: the question the chat was last about", () => {
  const turn = (role: "user" | "assistant", content: string): ModelTurn => ({ role, content });

  it("is the newest user message's question", () => {
    expect(
      lastQuestionAbout([
        turn("user", `[About question ${OTHER}]\nExplain this question.`),
        turn("assistant", "1. ..."),
        turn("user", `[About question ${ID}]\nExplain this question.`),
        turn("assistant", "1. ..."),
      ])
    ).toBe(ID);
  });

  it("skips messages about no question, back to the last one that had one", () => {
    expect(
      lastQuestionAbout([
        turn("user", `[About question ${OTHER}]\nExplain this question.`),
        turn("assistant", "1. ..."),
        turn("user", "can I buy one pass for all subjects"),
        turn("assistant", "Yes."),
      ])
    ).toBe(OTHER);
  });

  it("is null with no question in the chat, or only notes questions", () => {
    expect(lastQuestionAbout([])).toBeNull();
    expect(lastQuestionAbout([turn("user", "[About notes question /notes/x#y]\nExplain this question.")])).toBeNull();
  });

  it("never reads a label the student typed into an assistant turn", () => {
    expect(lastQuestionAbout([turn("assistant", `[About question ${ID}]`)])).toBeNull();
  });
});
