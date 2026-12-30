/**
 * "How did you get it?" (V_LEARNING_LOOP.md, owner 2026-12-15, step 2 of the
 * human-tutor plan): an Ask V tap on a question the student got WRONG gets one
 * question before the explanation, the way a tutor asks to see the working.
 * The student types a line of how they did it, and V names the first step
 * that went wrong, then explains from there. "I guessed" and "Just explain"
 * are one tap away.
 *
 * The offer is the window's own (no server call). The typed working is sent
 * with the tapped question and a `working` flag, so the server pins V's tools
 * to that question and tells V what the message is.
 */
import { describe, it, expect } from "vitest";
import { featureEntry } from "@/lib/featurePreview/catalog";
import {
  ASK_FIRST_BUTTONS,
  ASK_FIRST_V_FACT,
  GUESSED_MESSAGE,
  askFirstKey,
  askFirstLine,
  isGuessedMessage,
  offersAskFirst,
  pickIsWrong,
  workingRequest,
} from "@/lib/chat/askFirst";
import { ASK_BOX_COPY, ASK_BOX_REASONS } from "@/lib/questions/askBox";
import { isAskVMessage, questionForRequest } from "@/lib/chat/askVEvent";
import { tappedFrom } from "@/lib/chat/questionToolSet";
import { tapTurnNote } from "@/lib/chat/facts";
import { parseAskedQuestion } from "@/lib/chat/questionTools";
import { historyTurns, type ConversationRow } from "@/lib/chat/conversation";
import { tryFirstKey } from "@/lib/chat/tryFirst";

const QID = "3bb486cc-61fa-47b6-ae1e-4e0d1cf009fa";
const NONE: ReadonlySet<string> = new Set();
const WRONG = { questionId: QID, chose: "B", wrong: true as const };

describe("pickIsWrong", () => {
  const options = [
    { label: "A", isCorrect: false },
    { label: "B", isCorrect: true },
    { label: "C", isCorrect: false },
  ];

  it("is true only for a pick of an option that is not the key", () => {
    expect(pickIsWrong("A", options)).toBe(true);
    expect(pickIsWrong("B", options)).toBe(false);
  });

  it("is false with no pick, or with no key to judge by", () => {
    expect(pickIsWrong(null, options)).toBe(false);
    expect(pickIsWrong("A", options.map((o) => ({ ...o, isCorrect: false })))).toBe(false);
  });

  it("is false for a pick that is not an option at all", () => {
    expect(pickIsWrong("E", options)).toBe(false);
  });
});

describe("offersAskFirst", () => {
  it("offers on a bank question the student got wrong, while the switch is on", () => {
    expect(offersAskFirst(WRONG, true, NONE)).toBe(true);
  });

  it("never offers while the switch is off", () => {
    expect(offersAskFirst(WRONG, false, NONE)).toBe(false);
  });

  it("never offers on a right pick, or with no pick (a number entered, a skip, nothing yet)", () => {
    expect(offersAskFirst({ questionId: QID, chose: "B" }, true, NONE)).toBe(false);
    expect(offersAskFirst({ questionId: QID, chose: null, wrong: true }, true, NONE)).toBe(false);
    expect(offersAskFirst({ questionId: QID, chose: null, entered: 3, wrong: true }, true, NONE)).toBe(false);
    expect(offersAskFirst({ questionId: QID, chose: null, skipped: true }, true, NONE)).toBe(false);
  });

  it("offers in a mock review too (explainNow only skips Try it first)", () => {
    expect(offersAskFirst({ ...WRONG, explainNow: true as const }, true, NONE)).toBe(true);
  });

  it("never offers on a follow-up card's Show me where I went wrong", () => {
    expect(offersAskFirst({ ...WRONG, after: "x" }, true, NONE)).toBe(false);
  });

  it("never offers on a notes practice question", () => {
    expect(offersAskFirst({ notes: { concept: "c", item: "self" }, chose: null }, true, NONE)).toBe(false);
  });

  it("offers once a session per question, apart from Try it first's own record", () => {
    expect(offersAskFirst(WRONG, true, new Set([askFirstKey(WRONG)!]))).toBe(false);
    // Offered Try it first before answering, then got it wrong: still asked how.
    expect(offersAskFirst(WRONG, true, new Set([tryFirstKey(WRONG)!]))).toBe(true);
  });
});

describe("the wrong flag", () => {
  it("is the window's own: the server is never sent it", () => {
    expect(questionForRequest(WRONG)).toEqual({ id: QID, chose: "B" });
  });
});

describe("the offer's words", () => {
  it("say what they picked and ask how, in plain words with no em dash", () => {
    const line = askFirstLine("B");
    expect(line).toBe("You picked (B). How did you get it? Tell me in a line and I'll find the step that went wrong.");
    expect(Object.values(ASK_FIRST_BUTTONS)).toEqual(["I guessed", "Just explain"]);
    for (const s of [line, ...Object.values(ASK_FIRST_BUTTONS), ASK_FIRST_V_FACT]) expect(s).not.toMatch(/—| -- | – /);
  });

  it("tell V what the window asks, so it can answer a student who asks", () => {
    expect(ASK_FIRST_V_FACT).toContain("How did you get it?");
    expect(ASK_FIRST_V_FACT).toContain(GUESSED_MESSAGE);
  });

  // 2026-12-26: the card asks it itself, under a wrong answer, with three reasons and a box (lib/questions/askBox).
  it("tell V about the card's box, its three reasons and Ask V more", () => {
    expect(ASK_FIRST_V_FACT).toContain("under a wrong answer");
    for (const r of ASK_BOX_REASONS) expect(ASK_FIRST_V_FACT).toContain(r.label);
    expect(ASK_FIRST_V_FACT).toContain(ASK_BOX_COPY.send);
    expect(ASK_FIRST_V_FACT).toContain(ASK_BOX_COPY.more);
    expect(ASK_FIRST_V_FACT).not.toContain("Tell V how");
  });

  // 2026-12-26: the first time the box appears, a short preview of it (lib/featurePreview), once per account.
  it("tell V about the box's first-time preview, so a student asking about it gets a true answer", () => {
    expect(ASK_FIRST_V_FACT).toContain("short moving preview");
    expect(ASK_FIRST_V_FACT).toContain("once per account");
    expect(ASK_FIRST_V_FACT).toContain(featureEntry("ask_box").button);
  });
});

describe("the working reply", () => {
  it("is sent with the tapped question and a working flag", () => {
    expect(workingRequest(WRONG)).toEqual({ id: QID, chose: "B", working: true });
  });

  it("is read by the server only with a pick", () => {
    expect(parseAskedQuestion({ id: QID, chose: "b", working: true })).toEqual({ id: QID, chose: "B", entered: null, skipped: false, working: true });
    expect(parseAskedQuestion({ id: QID, chose: null, working: true })?.working).toBeUndefined();
    expect(parseAskedQuestion({ id: QID, chose: "B", working: "yes" })?.working).toBeUndefined();
  });

  it("pins V's question tools to the tapped question, whatever the student typed", () => {
    const asked = { id: QID, chose: "B", entered: null, skipped: false, working: true as const };
    expect(tappedFrom(asked, "i took sin 2x as 2 sin x")).toEqual({ id: QID, chose: "B", entered: null });
    expect(tappedFrom({ ...asked, working: undefined }, "i took sin 2x as 2 sin x")).toBeNull();
  });

  it("tells V to find the first step where their working parts from the solution, then explain from it", () => {
    const note = tapTurnNote({ questionId: QID, message: "i took sin 2x as 2 sin x", followsUp: false, working: true, chose: "B" });
    expect(note).toContain(QID);
    expect(note).toContain("(B)");
    expect(note).toMatch(/call explain_question/i);
    expect(note).toContain("first step");
  });
});

describe("the working, when the window will check the basics (0398)", () => {
  const base = { questionId: QID, message: "i took sin 2x as 2 sin x", followsUp: false, working: true, chose: "B" };
  it("asks V to name the slip first without its fix, then the numbered steps", () => {
    const note = tapTurnNote({ ...base, basicsOffer: true })!;
    expect(note).toContain("no correct formula, rule or value");
    expect(note).toContain("Then a blank line, then the explanation in numbered steps");
    expect(note).toMatch(/call explain_question/i);
  });
  it("still asks for the hidden Slip line, and changes nothing without an offer", () => {
    expect(tapTurnNote({ ...base, basicsOffer: true, askSlip: true })).toContain("Slip:");
    expect(tapTurnNote({ ...base, basicsOffer: false })).toBe(tapTurnNote(base));
  });
});

describe("the I guessed message", () => {
  it("is recognised exactly, and is not an Ask V message", () => {
    expect(GUESSED_MESSAGE).toBe("I guessed.");
    expect(isGuessedMessage(GUESSED_MESSAGE)).toBe(true);
    expect(isGuessedMessage("i guessed")).toBe(false);
    expect(isAskVMessage(GUESSED_MESSAGE)).toBe(false);
  });

  it("pins V's question tools to the tapped question", () => {
    const asked = { id: QID, chose: "B", entered: null, skipped: false };
    expect(tappedFrom(asked, GUESSED_MESSAGE)).toEqual({ id: QID, chose: "B", entered: null });
  });

  it("tells V to explain it from the first step, with no word against guessing", () => {
    const note = tapTurnNote({ questionId: QID, message: GUESSED_MESSAGE, followsUp: false, chose: "B" });
    expect(note).toContain(QID);
    expect(note).toMatch(/call explain_question/i);
    expect(note).toContain("guess");
  });

  it("keeps its question card when the chat is read back from the server", () => {
    const row: ConversationRow = {
      id: "r1",
      eventType: "typed_question",
      questionId: null,
      createdAt: "2026-12-15T05:00:00Z",
      message: GUESSED_MESSAGE,
      reply: "Start from the identity sin 2x = 2 sin x cos x.",
      replySource: "ai",
      replyLinks: null,
      feedback: null,
      conversationId: "6f1c2a52-8a3e-4c5b-9d7e-1f2a3b4c5d6e",
      pagePath: "/browse",
      signedIn: true,
      askedQuestionId: QID,
    };
    expect(historyTurns([row])[0]).toEqual({ role: "user", text: GUESSED_MESSAGE, asked: { questionId: QID, chose: null } });
  });
});
