/**
 * V knows what is on the student's screen (owner, 2026-12-31, lib/chat/onScreen).
 *
 * The page remembers the question last answered. V offers it, and reads it into
 * a message only when the message is about it: "It's a big assumption that
 * everyone opens V for the question only" (owner).
 */
import { describe, it, expect } from "vitest";
import {
  JUST_ANSWERED_MS,
  ON_SCREEN_MS,
  aboutScreen,
  justAnswered,
  mistakeAbout,
  parseLastAnswer,
  screenPlan,
  screenQuestion,
  type LastAnswer,
  parseRecentPicks,
  recentPickLine,
  type ScreenState,
} from "@/lib/chat/onScreen";
import { buildSystemTail } from "@/lib/chat/facts";

const Q1 = "3bb486cc-61fa-47b6-ae1e-4e0d1cf009fa";
const Q2 = "11111111-1111-4111-8111-111111111111";
const NOW = 1_800_000_000_000;
const MIN = 60_000;
const last = (over: Partial<LastAnswer> = {}): LastAnswer => ({ id: Q1, chose: "B", path: "/browse", at: NOW - MIN, ...over });
const state = (over: Partial<ScreenState> = {}): ScreenState => ({
  last: last(),
  pageQuestion: null,
  path: "/browse",
  now: NOW,
  chatAt: 0,
  questionAt: 0,
  dismissed: new Set(),
  ...over,
});

describe("mistakeAbout: what a typed message is about", () => {
  it.each([
    "Why did I get it wrong?",
    "why did i get this wrong",
    "why is my answer wrong",
    "Where did I go wrong",
    "what is my mistake",
    "whats my mistake",
    "why is B wrong",
    "why option b is incorrect",
    "why not C",
    "mera answer galat kyu hai",
    "galat kyun hua",
    "मेरा उत्तर गलत क्यों है",
    "माझे उत्तर चुकले का",
  ])("their mistake: %s", (m) => expect(aboutScreen(m)).toBe("mistake"));

  it.each([
    "explain this",
    "Explain this question",
    "explain it please",
    "please explain",
    "explain the last question",
    "how to solve this",
    "how do I solve this question?",
    "solve this",
    "solution",
    "answer of this question",
    "this question",
    "is question ko samjhao",
    "isko samjhao",
    "ye kaise hoga",
    "हा प्रश्न समजावून सांगा",
  ])("the question itself: %s", (m) => expect(aboutScreen(m)).toBe("this"));

  it.each(["I don't understand", "i dont get it", "didn't understand", "samajh nahi aaya", "not clear", "help", "help me", "I have a doubt", "doubt", "confused", "how?", "why", "kaise", "समझ नहीं आया"])(
    "unclear: %s",
    (m) => expect(aboutScreen(m)).toBe("unclear")
  );

  it.each([
    "Give me the 2024 physics paper",
    "hi",
    "thanks",
    "what is the price of the pass",
    "explain Newton's laws",
    "explain this chapter",
    "explain this topic",
    "can you summarise this page",
    "how to prepare for NDA",
    "I want help with my pass payment",
    "why is my payment wrong",
    "why did my score go wrong in the last mock",
    "solve x^2 - 5x + 6 = 0",
    "answer key of NEET 2024",
    "what went wrong with the download",
    "help me plan my week",
  ])("something else: %s", (m) => expect(aboutScreen(m)).toBe("other"));

  it("a long message is never read as about the question: it says what it is about", () => {
    expect(aboutScreen("explain this question: a train 120 m long crosses a pole in 6 seconds, find its speed in km per hour")).toBe("other");
  });

  it("is what decides the plan", () => {
    expect(mistakeAbout("Why did I get it wrong?")).toBe(true);
    expect(mistakeAbout("explain this")).toBe(false);
  });
});

describe("justAnswered: the button when V opens", () => {
  it("shows for three minutes after an answer", () => {
    expect(justAnswered(state())?.id).toBe(Q1);
    expect(justAnswered(state({ last: last({ at: NOW - JUST_ANSWERED_MS }) }))?.id).toBe(Q1);
    expect(justAnswered(state({ last: last({ at: NOW - JUST_ANSWERED_MS - 1 }) }))).toBeNull();
  });

  it("only for an answer, never for a solution opened without one", () => {
    expect(justAnswered(state({ last: last({ chose: null }) }))).toBeNull();
  });

  it("not once the chat has been about a question since, nor for one set aside", () => {
    expect(justAnswered(state({ questionAt: NOW - 1000 }))).toBeNull();
    expect(justAnswered(state({ dismissed: new Set([Q1]) }))).toBeNull();
    expect(justAnswered(state({ last: null }))).toBeNull();
  });
});

describe("screenPlan: what a typed message does", () => {
  it("their mistake explains the question last answered, on any page, for half an hour", () => {
    expect(screenPlan("Why did I get it wrong?", state())).toEqual({ kind: "explain", questionId: Q1, chose: "B" });
    expect(screenPlan("Why did I get it wrong?", state({ path: "/notes/x/y/z" }))).toEqual({ kind: "explain", questionId: Q1, chose: "B" });
    expect(screenPlan("Why did I get it wrong?", state({ last: last({ at: NOW - ON_SCREEN_MS - 1 }) }))).toBeNull();
  });

  it("'explain this' needs the page it was answered on: on another page, 'this' is that page", () => {
    expect(screenPlan("explain this", state())).toEqual({ kind: "explain", questionId: Q1, chose: "B" });
    expect(screenPlan("explain this", state({ path: "/notes/x/y/z" }))).toBeNull();
  });

  it("on a question's own page, 'this' is that question, with the pick when it was answered", () => {
    const p = "/questions/nda/maths/sets/a-set-3bb486cc";
    expect(screenPlan("explain this", state({ path: p, pageQuestion: Q2, last: null }))).toEqual({ kind: "explain", questionId: Q2, chose: null });
    expect(screenPlan("explain this", state({ path: p, pageQuestion: Q1, last: last({ path: p }) }))).toEqual({ kind: "explain", questionId: Q1, chose: "B" });
    // Answered on /browse, then opened another question's page: "this" is the page's.
    expect(screenPlan("explain this", state({ path: p, pageQuestion: Q2 }))).toEqual({ kind: "explain", questionId: Q2, chose: null });
  });

  it("an unclear message asks, and only when nothing was said to V since the answer", () => {
    expect(screenPlan("I don't understand", state())).toEqual({ kind: "ask", questionId: Q1, chose: "B" });
    expect(screenPlan("I don't understand", state({ chatAt: NOW - 1000 }))).toBeNull();
    expect(screenPlan("I don't understand", state({ last: last({ at: NOW - JUST_ANSWERED_MS - 1 }) }))).toBeNull();
    expect(screenPlan("I don't understand", state({ path: "/notes/x/y/z" }))).toBeNull();
  });

  it("anything else is answered as it is", () => {
    expect(screenPlan("Give me the 2024 physics paper", state())).toBeNull();
  });

  it("never once the chat moved on to another question, nor after Not this question", () => {
    expect(screenPlan("explain this", state({ questionAt: NOW - 1000 }))).toBeNull();
    expect(screenPlan("why did I get it wrong", state({ dismissed: new Set([Q1]) }))).toBeNull();
  });
});

describe("screenQuestion: what V is told quietly with any other message", () => {
  it("the page's question, else the one last answered on this page", () => {
    expect(screenQuestion(state())).toEqual({ id: Q1, chose: "B" });
    expect(screenQuestion(state({ pageQuestion: Q2 }))).toEqual({ id: Q2, chose: null });
    expect(screenQuestion(state({ path: "/mock" }))).toBeNull();
    expect(screenQuestion(state({ questionAt: NOW }))).toBeNull();
    expect(screenQuestion(state({ dismissed: new Set([Q1]) }))).toBeNull();
  });
});

describe("V's own instructions for this message", () => {
  const tail = (over: object) => buildSystemTail({ page: "/browse", signedIn: true, ...over });

  it("names the question on screen, for use only when they ask about it", () => {
    const t = tail({ screen: { id: Q1, chose: "B" } });
    expect(t).toContain(Q1);
    expect(t).toContain("they picked B");
    expect(t).toMatch(/never mention this question/);
  });

  it("not beside a tapped question: that is the one they mean", () => {
    expect(tail({ screen: { id: Q1, chose: "B" }, question: { id: Q2, chose: null } })).not.toContain(Q1);
  });

  it("does not say V cannot see a notes page whose topic it is given", () => {
    expect(tail({ page: "/notes/a/b/c" })).toContain("you cannot see what is on it");
    const t = tail({ page: "/notes/a/b/c", pageNotes: "Their page is the notes topic X." });
    expect(t).not.toContain("you cannot see what is on it");
    expect(t).toContain("Their page is the notes topic X.");
  });
});

describe("the list to pick from", () => {
  const row = { id: Q1, stem: "A body moves", outcome: "wrong" as const, chose: "B", at: new Date(NOW - 4 * MIN).toISOString() };
  it("says how each went and when", () => {
    expect(recentPickLine(row, NOW)).toBe("Wrong · 4 min ago");
    expect(recentPickLine({ ...row, outcome: "right", at: new Date(NOW - 10_000).toISOString() }, NOW)).toBe("Right · just now");
    expect(recentPickLine({ ...row, outcome: "seen", at: new Date(NOW - 120 * MIN).toISOString() }, NOW)).toBe("Solution opened · 2 h ago");
  });
  it("keeps only whole rows", () => {
    expect(parseRecentPicks([row, { ...row, id: "x" }, { ...row, stem: "" }, null])).toEqual([row]);
    expect(parseRecentPicks("no")).toEqual([]);
  });
});

describe("parseLastAnswer: what the tab kept", () => {
  it("round-trips, and refuses anything else", () => {
    expect(parseLastAnswer(JSON.stringify(last()))).toEqual(last());
    expect(parseLastAnswer(JSON.stringify(last({ chose: null })))).toEqual(last({ chose: null }));
    for (const bad of [null, "", "{", "[]", JSON.stringify({ ...last(), id: "x" }), JSON.stringify({ ...last(), chose: "Z" }), JSON.stringify({ ...last(), at: "1" })]) {
      expect(parseLastAnswer(bad)).toBeNull();
    }
  });
});

describe("in a Study with V lesson (2027-01-01)", () => {
  it("an unclear message on a new question is not about the one answered before it", () => {
    const s = state({ path: "/study", pageQuestion: Q2, last: last({ path: "/study" }) });
    expect(screenPlan("I don't understand", s)).toBeNull();
    expect(screenPlan("I don't understand", { ...s, pageQuestion: Q1 })?.kind).toBe("ask");
    expect(screenQuestion(s)).toEqual({ id: Q2, chose: null });
  });
  it("on a part with no bank question of its own, an earlier answer is never read in", () => {
    const s = state({ path: "/study", last: last({ path: "/study" }), noQuestionHere: true });
    for (const m of ["explain this", "why is my answer wrong", "I don't understand"]) expect(screenPlan(m, s), m).toBeNull();
    expect(screenQuestion(s)).toBeNull();
    expect(justAnswered(s)).toBeNull();
  });
});
