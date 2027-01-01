/** What the student puts in their plan and takes out (lib/plus/choice.ts, 0408), and when V+ asks. */
import { describe, expect, it } from "vitest";
import { isStuck, liveChoice, matchTopic, outGroups, topicOf } from "@/lib/plus/choice";
import { NOT_UNDERSTOOD, stuckStepMessage } from "@/lib/chat/understood";
import { dueBack, openCards, pickIdea, type IdeaCard } from "@/lib/plus/pick";
import { planTo } from "@/lib/plus/plan";

const NOW = new Date("2027-01-01T12:00:00+05:30");
const card = (idea: string, o: Partial<IdeaCard> = {}): IdeaCard => ({ idea, chapterId: "ch", marks: 1, freshLeft: 9, state: "missing", lastRight: false, lastAt: null, taughtAt: null, ...o });
const ids = (cs: readonly IdeaCard[]) => cs.map((c) => c.idea);

describe("a student who says they are stuck", () => {
  it.each([
    "i am stuck on dot product", "I don't understand this", "i dont get why we square it", "didnt understand anything", "im confused about limits", "I'm weak in probability",
    "samajh nahi aaya", "ye samjh nhi aa raha", "mujhe integration nahi aata", "मला समजत नाही", "समझ नहीं आया", "i can't solve these", NOT_UNDERSTOOD, stuckStepMessage(3),
  ])("is heard: %s", (m) => expect(isStuck(m)).toBe(true));
  it.each(["explain dot product", "what is a unit vector", "thanks, got it", "how do I get the formula", "i understand now", "no longer confused", "is my answer right", "", null])("is not made up: %s", (m) =>
    expect(isStuck(m)).toBe(false)
  );
});

describe("the idea behind a topic V looked up", () => {
  const rows = [
    { idea: "v/dot", name: "Dot Product of Two Vectors", topic: "Products" },
    { idea: "v/cross", name: "Cross Product and Area", topic: "Products" },
    { idea: "p/bayes", name: "Bayes' Theorem", topic: "Conditional Probability" },
    { idea: "p/a", name: "Addition Rule", topic: "Probability" },
    { idea: "p/b", name: "Independent Events", topic: "Probability" },
    { idea: "p/c", name: "Cards and Dice", topic: "Probability" },
  ];
  it("is found when every word lands on it", () => {
    expect(matchTopic("dot product", rows)).toEqual(["v/dot"]);
    expect(matchTopic("bayes theorem", rows)).toEqual(["p/bayes"]);
  });
  it("is nobody's when the topic is as wide as a chapter, or not one of ours", () => {
    expect(matchTopic("probability", rows)).toEqual([]);
    expect(matchTopic("photosynthesis", rows)).toEqual([]);
    expect(matchTopic("", rows)).toEqual([]);
  });
  it("is read from what V searched for, never from the student's words", () => {
    expect(topicOf([{ name: "explain_concept", input: { topic: "dot product" } } as never])).toBe("dot product");
    expect(topicOf([{ name: "explain_question", input: { topic: "x" } } as never])).toBeNull();
    expect(topicOf(null)).toBeNull();
  });
});

describe("put in", () => {
  it("comes first, whatever it is worth, and the oldest ask before the newer", () => {
    const cards = [card("big", { marks: 5 }), card("new", { marks: 0.01, state: "knows", choice: "in", choiceAt: "2027-01-01T10:00:00+05:30" }), card("old", { freshLeft: 0, choice: "in", choiceAt: "2026-12-30T10:00:00+05:30" })];
    expect(ids(openCards(cards, NOW))).toEqual(["old", "new", "big"]);
  });
  it("is there even when it was taught today, and in the revision weeks", () => {
    const c = card("a", { state: "unseen", taughtAt: "2027-01-01T09:00:00+05:30", choice: "in", choiceAt: "2027-01-01T10:00:00+05:30" });
    expect(ids(openCards([c, card("b", { state: "shaky" })], NOW, true))).toEqual(["a", "b"]);
  });
  it("is taught, not only asked back", () => {
    const c = card("a", { taughtAt: "2026-12-20T09:00:00+05:30", choice: "in", choiceAt: "2026-12-31T09:00:00+05:30" });
    expect(dueBack([c], NOW)).toEqual([]);
    expect(pickIdea([c], NOW)).toBe(c);
  });
  it("is done with once a lesson on it has ended since", () => {
    const at = "2026-12-30T10:00:00+05:30";
    expect(liveChoice({ choice: "in", at }, [])).toBe("in");
    expect(liveChoice({ choice: "in", at }, ["2026-12-29T10:00:00+05:30"])).toBe("in");
    expect(liveChoice({ choice: "in", at }, ["2026-12-31T10:00:00+05:30"])).toBeNull();
    expect(liveChoice(undefined, [])).toBeNull();
  });
});

describe("taken out", () => {
  const out = card("a", { marks: 9, state: "fading", choice: "out", choiceAt: "2026-12-01T10:00:00+05:30" });
  it("is in no lesson, no plan and is not asked back, however long ago that was", () => {
    expect(ids(openCards([out, card("b")], NOW))).toEqual(["b"]);
    expect(dueBack([out], NOW)).toEqual([]);
    expect(liveChoice({ choice: "out", at: "2026-12-01T10:00:00+05:30" }, ["2026-12-31T10:00:00+05:30"])).toBe("out");
    const p = planTo({ cards: [out, card("b")], now: NOW, examOn: "2027-04-16", days: 5, finished: [] });
    expect(ids([...p.thisWeek, ...p.later.flat()])).toEqual(["b"]);
    expect(p.leftOut).toBe(0);
  });
  it("is listed as the chapter when all of it is out, and idea by idea when not", () => {
    const row = (idea: string, chapterId: string, choice: "out" | null) => ({ idea, chapterId, chapter: `C ${chapterId}`, card: card(idea, { chapterId, choice }) });
    const g = outGroups([row("a", "1", "out"), row("b", "1", "out"), row("c", "2", "out"), row("d", "2", null), row("e", "3", null)]);
    expect(g.chapters).toEqual([{ chapterId: "1", chapter: "C 1" }]);
    expect(g.ideas.map((r) => r.idea)).toEqual(["c"]);
  });
});
