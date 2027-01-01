/** V+ (0402): which idea it takes today, and which come back (lib/plus/pick.ts). */
import { describe, expect, it } from "vitest";
import { dueBack, marksAPaper, pickIdea, type IdeaCard } from "@/lib/plus/pick";
import type { IdeaState } from "@/lib/plus/ideas";

const NOW = new Date("2027-01-01T12:00:00+05:30");
const card = (idea: string, state: IdeaState, o: Partial<IdeaCard> = {}): IdeaCard => ({
  idea,
  chapterId: "ch",
  marks: 0.5,
  freshLeft: 10,
  state,
  lastRight: false,
  lastAt: "2026-12-20T10:00:00+05:30",
  taughtAt: null,
  ...o,
});
const picked = (...cards: IdeaCard[]) => pickIdea(cards, NOW)?.idea ?? null;

describe("marks an idea is worth in a paper", () => {
  it("is its share of the papers, two marks each in Maths", () => {
    expect(marksAPaper({ subject: "Physics", questions: 34, papers: 68 })).toBeCloseTo(0.5);
    expect(marksAPaper({ subject: "Maths", questions: 34, papers: 68 })).toBeCloseTo(1);
    expect(marksAPaper({ subject: "Physics", questions: 3, papers: 0 })).toBe(0);
  });
});

describe("today's idea", () => {
  it("is none when everything is known", () => {
    expect(picked(card("a", "knows"))).toBeNull();
    expect(picked()).toBeNull();
  });

  it("prefers more marks for the same trouble", () => {
    expect(picked(card("a", "missing", { marks: 0.2 }), card("b", "missing", { marks: 0.9 }))).toBe("b");
  });

  it("prefers a gap the student has shown to one never tried", () => {
    expect(picked(card("a", "unseen", { marks: 0.6 }), card("b", "missing"))).toBe("b");
  });

  it("still opens something never tried when it carries far more marks", () => {
    expect(picked(card("a", "unseen", { marks: 2 }), card("b", "shaky", { lastRight: true, marks: 0.1 }))).toBe("a");
  });

  it("takes a guess before an answer that was right first time", () => {
    expect(picked(card("a", "shaky", { lastRight: true }), card("b", "guessed"))).toBe("b");
  });

  it("needs new questions to prove it on", () => {
    expect(picked(card("a", "missing", { freshLeft: 1 }), card("b", "shaky", { marks: 0.1 }))).toBe("b");
  });

  it("leaves an idea alone on the day it was taught, and lets it come back by itself after", () => {
    expect(picked(card("a", "missing", { taughtAt: "2027-01-01T09:00:00+05:30" }), card("b", "shaky", { marks: 0.1 }))).toBe("b");
  });

  it("does not teach again what was taught and answered right: that comes back as a question", () => {
    const taught = { taughtAt: "2026-12-30T09:00:00+05:30", lastRight: true, marks: 2 };
    expect(picked(card("a", "shaky", taught), card("b", "unseen", { marks: 0.1 }))).toBe("b");
    expect(picked(card("a", "missing", { ...taught, lastRight: false }), card("b", "unseen", { marks: 0.1 }))).toBe("a");
  });

  it("opens nothing never tried in the last weeks, unless nothing else is left", () => {
    expect(pickIdea([card("a", "unseen", { marks: 3 }), card("b", "shaky")], NOW, true)?.idea).toBe("b");
    expect(pickIdea([card("a", "unseen")], NOW, true)?.idea).toBe("a");
  });

  it("breaks a tie by the older answer, then by name, so a reload picks the same", () => {
    expect(picked(card("b", "missing"), card("a", "missing"))).toBe("a");
    expect(picked(card("a", "missing"), card("b", "missing", { lastAt: "2026-11-01T10:00:00+05:30" }))).toBe("b");
  });
});

describe("ideas that come back", () => {
  const back = (...cards: IdeaCard[]) => dueBack(cards, NOW).map((c) => c.idea);
  it("brings a taught idea back from the next day until it is known", () => {
    expect(back(card("a", "shaky", { taughtAt: "2026-12-31T23:00:00+05:30" }))).toEqual(["a"]);
    expect(back(card("a", "shaky", { taughtAt: "2027-01-01T09:00:00+05:30" }))).toEqual([]);
    expect(back(card("a", "knows", { taughtAt: "2026-12-20T23:00:00+05:30" }))).toEqual([]);
    expect(back(card("a", "shaky"))).toEqual([]);
  });

  it("brings a fading idea back, taught here or not", () => {
    expect(back(card("a", "fading"))).toEqual(["a"]);
  });

  it("asks at most two, the longest waiting first, and only with a new question left", () => {
    expect(
      back(
        card("a", "fading", { lastAt: "2026-12-05T10:00:00+05:30" }),
        card("b", "fading", { lastAt: "2026-12-01T10:00:00+05:30" }),
        card("c", "fading", { lastAt: "2026-12-03T10:00:00+05:30" }),
        card("d", "fading", { lastAt: "2026-11-01T10:00:00+05:30", freshLeft: 0 })
      )
    ).toEqual(["b", "c"]);
  });
});
