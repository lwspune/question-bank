/**
 * "Try it first" (V_LEARNING_LOOP.md, owner 2026-12-15, step 1 of the
 * human-tutor plan): an Ask V tap on a question the student has not answered
 * gets an offer before any explanation: Give me a hint, Let me try first,
 * Just explain. The offer is the window's own (no server call, so it uses
 * none of the hourly messages); the hint is a normal message whose tools are
 * pinned to the tapped question, like the tap itself.
 *
 * Before: 905 of 1,089 Ask V taps (83%) in the 14 days to 2026-12-15 came
 * before any attempt, and V explained every one straight away.
 */
import { describe, it, expect } from "vitest";
import {
  HINT_BUTTONS,
  HINT_MESSAGE,
  TRY_FIRST_BUTTONS,
  TRY_FIRST_LINE,
  TRY_FIRST_V_FACT,
  isHintMessage,
  offersTryFirst,
  tryFirstKey,
} from "@/lib/chat/tryFirst";
import { isAskVMessage, questionForRequest } from "@/lib/chat/askVEvent";
import { tappedFrom } from "@/lib/chat/questionToolSet";
import { tapTurnNote } from "@/lib/chat/facts";
import { historyTurns, type ConversationRow } from "@/lib/chat/conversation";

const QID = "3bb486cc-61fa-47b6-ae1e-4e0d1cf009fa";
const NONE: ReadonlySet<string> = new Set();

describe("offersTryFirst", () => {
  const fresh = { questionId: QID, chose: null };

  it("offers on a bank question the student has not answered, while the switch is on", () => {
    expect(offersTryFirst(fresh, true, NONE)).toBe(true);
  });

  it("never offers while the switch is off", () => {
    expect(offersTryFirst(fresh, false, NONE)).toBe(false);
  });

  it("never offers once they answered: a pick, a number entered (0 included) or a skip in a test", () => {
    expect(offersTryFirst({ questionId: QID, chose: "B" }, true, NONE)).toBe(false);
    expect(offersTryFirst({ questionId: QID, chose: null, entered: 0 }, true, NONE)).toBe(false);
    expect(offersTryFirst({ questionId: QID, chose: null, entered: 12.5 }, true, NONE)).toBe(false);
    expect(offersTryFirst({ questionId: QID, chose: null, skipped: true }, true, NONE)).toBe(false);
  });

  it("never offers on a follow-up card's Show me where I went wrong", () => {
    expect(offersTryFirst({ questionId: QID, chose: null, after: "x" }, true, NONE)).toBe(false);
  });

  it("never offers where the student already asked for the explanation itself (a mock review, a pasted question confirmed)", () => {
    expect(offersTryFirst({ questionId: QID, chose: null, explainNow: true }, true, NONE)).toBe(false);
  });

  it("never offers on a notes practice question (step 1 is bank questions only)", () => {
    expect(offersTryFirst({ notes: { concept: "c", item: "self" }, chose: null }, true, NONE)).toBe(false);
  });

  it("offers once a session per question: a second tap goes straight to the explanation", () => {
    expect(offersTryFirst(fresh, true, new Set([tryFirstKey(fresh)!]))).toBe(false);
    expect(offersTryFirst(fresh, true, new Set(["another-question"]))).toBe(true);
  });
});

describe("tryFirstKey", () => {
  it("is the bank question's id, and nothing for a notes question", () => {
    expect(tryFirstKey({ questionId: QID, chose: null })).toBe(QID);
    expect(tryFirstKey({ notes: { concept: "c", item: "self" }, chose: null })).toBeNull();
  });
});

describe("the explainNow flag", () => {
  it("is the window's own: the server is never sent it", () => {
    expect(questionForRequest({ questionId: QID, chose: null, explainNow: true })).toEqual({ id: QID, chose: null });
  });
});

describe("the offer's words", () => {
  it("are V's line and three buttons, in plain words with no em dash", () => {
    expect(TRY_FIRST_LINE).toBe("Want to have a go first? A hint might be all you need.");
    expect(TRY_FIRST_BUTTONS).toEqual({ hint: "Give me a hint", try: "Let me try first", explain: "Just explain" });
    for (const s of [TRY_FIRST_LINE, ...Object.values(TRY_FIRST_BUTTONS), TRY_FIRST_V_FACT]) expect(s).not.toMatch(/—|–/);
  });

  it("puts I'll try it now and Just explain under the hint", () => {
    expect(HINT_BUTTONS).toEqual({ try: "I'll try it now", explain: "Just explain" });
  });

  it("tells V what the buttons are, so it can answer a student who asks", () => {
    for (const label of Object.values(TRY_FIRST_BUTTONS)) expect(TRY_FIRST_V_FACT).toContain(label);
  });
});

describe("the hint message", () => {
  it("is recognised exactly, and is not an Ask V message", () => {
    expect(HINT_MESSAGE).toBe("Give me a hint.");
    expect(isHintMessage(HINT_MESSAGE)).toBe(true);
    expect(isHintMessage("give me a hint")).toBe(false);
    expect(isHintMessage("Explain this question.")).toBe(false);
    expect(isAskVMessage(HINT_MESSAGE)).toBe(false);
  });

  it("pins V's question tools to the tapped question, like the tap", () => {
    const asked = { id: QID, chose: null, entered: null, skipped: false };
    expect(tappedFrom(asked, HINT_MESSAGE)).toEqual({ id: QID, chose: null, entered: null });
    expect(tappedFrom(asked, "hint?")).toBeNull();
  });

  it("tells V straight after the message to give a hint, never the explanation", () => {
    const note = tapTurnNote({ questionId: QID, message: HINT_MESSAGE, followsUp: false });
    expect(note).toContain(QID);
    expect(note).toContain("get_question");
    expect(note).not.toContain("call explain_question");
    expect(tapTurnNote({ questionId: null, message: HINT_MESSAGE, followsUp: false })).toBeNull();
  });

  it("keeps its question card when the chat is read back from the server", () => {
    const row: ConversationRow = {
      id: "r1",
      eventType: "typed_question",
      questionId: null,
      createdAt: "2026-12-15T05:00:00Z",
      message: HINT_MESSAGE,
      reply: "Think about the forces on the bob.",
      replySource: "ai",
      replyLinks: null,
      feedback: null,
      conversationId: "6f1c2a52-8a3e-4c5b-9d7e-1f2a3b4c5d6e",
      pagePath: "/browse",
      signedIn: true,
      askedQuestionId: QID,
    };
    expect(historyTurns([row])[0]).toEqual({ role: "user", text: HINT_MESSAGE, asked: { questionId: QID, chose: null } });
  });
});
