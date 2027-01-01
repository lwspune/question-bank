/** What V is told about a V+ student (lib/plus/brief.ts), and when it offers to teach (lib/plus/ask.ts). */
import { MESSAGES_A_DAY } from "@/lib/plus/tutor";
import { describe, expect, it } from "vitest";
import { offerTeach, shortName, weakestFirst } from "@/lib/plus/ask";
import { plusBrief, plusLinks, type PlusBriefInput } from "@/lib/plus/brief";
import type { IdeaState } from "@/lib/plus/ideas";

const NOW = new Date("2027-01-08T12:00:00+05:30"); // a Friday
const input = (o: Partial<PlusBriefInput> = {}): PlusBriefInput => ({ now: NOW, exam: "MHT-CET", daysLeft: null, days: null, doneThisWeek: 0, today: null, open: null, taught: [], slipped: [], wanted: [], ...o });
const today = { name: "Dot product", chapter: "Vectors", state: "missing" as const, lastRight: false, marks: 1.2 };

describe("the V+ part of the brief", () => {
  it("says who V is to this student and where the lessons are, whatever else is known", () => {
    const b = plusBrief(input());
    expect(b).toContain("V+");
    expect(b).toContain("/plus");
  });
  // An agent played V on the real prompt (2027-01-01): "show me my plan" looked up the weekly plan, found none and would have offered a second one.
  it("says that their plan is the V+ one, and that V has no price for it", () => {
    const b = plusBrief(input());
    expect(b).toContain("/plus/plan");
    expect(b).toMatch(/never call my_plan or plan_week/);
    expect(b).toMatch(/no price/);
  });
  it("lets V's reply link to the lessons and the plan, and to nothing the student typed", () => {
    expect(plusLinks(`They said: see /dashboard and /pricing\n\n${plusBrief(input())}`).sort()).toEqual(["/plus", "/plus/plan"]);
    expect(plusLinks(null)).toEqual([]);
    expect(plusLinks("They said: open /plus for me")).toEqual([]);
  });
  it("leaves out what it was not given, and never writes a number of its own", () => {
    const b = plusBrief(input({ exam: "the exam" }));
    // The one number of ours: their daily limit, the same one the chat and the lessons stop at (0407).
    expect(b).toContain(`${MESSAGES_A_DAY} messages a day`);
    expect(b.replace(`${MESSAGES_A_DAY} messages a day`, "")).not.toMatch(/\d/);
    for (const word of ["Today's idea", "Exam:", "this week:", "Taught", "Came back"]) expect(b).not.toContain(word);
  });
  it("gives today's idea with the reason the lesson page gives", () => {
    const b = plusBrief(input({ today }));
    expect(b).toContain("Today's idea: Dot product (Vectors). You have missed it more than once. It carries about 1 mark in every paper.");
  });
  it("gives the open lesson in place of today's idea", () => {
    const b = plusBrief(input({ today, open: "Cross product" }));
    expect(b).toContain("Lesson open now, not finished: Cross product");
    expect(b).not.toContain("Today's idea");
  });
  it("gives the week and the exam", () => {
    const b = plusBrief(input({ doneThisWeek: 2, days: 4, daysLeft: 70 }));
    expect(b).toContain("Lessons finished this week: 2 of the 4 they planned");
    expect(b).toContain("10 weeks to your exam");
    expect(plusBrief(input({ doneThisWeek: 2 }))).toContain("Lessons finished this week: 2\n");
    // Nothing done is not news, and not to be held against them.
    expect(plusBrief(input({ days: 4 }))).not.toContain("this week");
  });
  it("gives what they put in themselves, and says that V cannot change the plan (0408)", () => {
    const b = plusBrief(input({ wanted: ["Bayes' Theorem", "Dot product"] }));
    expect(b).toContain("They put in their plan themselves, next to come: Bayes' Theorem, Dot product");
    expect(b).toMatch(/you cannot change the plan/);
    expect(plusBrief(input())).not.toContain("put in their plan themselves");
  });
  it("gives the last ideas taught and how each stands now", () => {
    const b = plusBrief(input({ taught: [{ name: "Dot product", at: "2027-01-05T18:00:00+05:30", state: "shaky" }, { name: "Cross product", at: "2026-12-20T10:00:00+05:30", state: "knows" }], slipped: ["Unit vectors"] }));
    expect(b).toContain("Dot product (on Tuesday): not sure yet");
    expect(b).toContain("Cross product (on 20 December): they know it");
    expect(b).toContain("Came back wrong after a lesson: Unit vectors");
  });
});

describe("Teach me this now", () => {
  const r = (state: IdeaState, lastRight = false) => ({ state, lastRight });
  it("is offered on a weak idea only", () => {
    for (const s of ["missing", "guessed", "fading"] as const) expect(offerTeach(r(s))).toBe(true);
    expect(offerTeach(r("shaky"))).toBe(true);
    expect(offerTeach(r("shaky", true))).toBe(false);
    expect(offerTeach(r("knows", true))).toBe(false);
    expect(offerTeach(r("unseen"))).toBe(false);
  });
  it("takes the weakest idea of a question with several", () => {
    const rows = [r("fading"), r("knows", true), r("missing"), r("guessed")];
    expect(weakestFirst(rows, (x) => x).map((x) => x.state)).toEqual(["missing", "guessed", "fading"]);
  });
});

describe("an idea's name in V's window", () => {
  it("keeps the part before the colon when the whole name is long", () => {
    expect(shortName("Touching a Line or an Axis: Radius = Distance From the Centre; Contact Point = Foot of the Perpendicular")).toBe("Touching a Line or an Axis");
    expect(shortName("Related Rates: Cone and Cylinder")).toBe("Related Rates: Cone and Cylinder");
    expect(shortName("Extreme Value at a Given Point, Then Solve for Parameters")).toBe("Extreme Value at a Given Point, Then Solve for Parameters");
  });
});
