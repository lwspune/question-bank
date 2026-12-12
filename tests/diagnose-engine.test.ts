/**
 * The prerequisite diagnosis engine (knowledge-graph pilot, src/lib/diagnose/).
 *
 * Load-bearing properties:
 *  - graph: ancestors are found across chapters, each at its SHORTEST depth, and never past
 *    the depth limit; a cycle is reported, never looped on;
 *  - belief: one answer moves a skill by the slip/guess sums (a miss on a 4-option question
 *    takes a 0.3 prior to ~0.76, a second miss to ~0.96, a right answer to ~0.11); a miss on a
 *    question needing two skills is shared, weaker evidence on each;
 *  - probes: at most 3; the most likely gap first; a miss is confirmed on the same skill
 *    before moving; a confirmed gap goes one level down; never past 2 levels; never the same
 *    skill more than twice or the same question twice; stops once a root gap is confirmed;
 *  - verdict: "missing X" only with p >= 0.9 AND 2+ clean misses on X (the deepest such skill
 *    wins: deeper = more basic); "basics ok" only when 2+ probes were all right.
 */
import { describe, expect, it } from "vitest";
import { ancestorsWithin, buildGraph, findCycle, skillId } from "@/lib/diagnose/graph";
import { applyEvidence, CLEARED, CONFIRMED, PRIOR_MISSING } from "@/lib/diagnose/belief";
import { beliefsFor, nextProbe, type Session, type SkillContext } from "@/lib/diagnose/session";
import { verdictFor } from "@/lib/diagnose/verdict";

// Two chapters. Upper: U3 <- U2 <- U1 (U3 needs U2 needs U1). Lower: L2 <- L1.
// Cross: U1 needs L2. So U3's ancestors: U2 (1), U1 (2), L2 (3), L1 (4).
const U1 = skillId("upper", "C01");
const U2 = skillId("upper", "C02");
const U3 = skillId("upper", "C03");
const L1 = skillId("lower", "C01");
const L2 = skillId("lower", "C02");
const graph = buildGraph([
  { skill: U2, needs: U1 },
  { skill: U3, needs: U2 },
  { skill: L2, needs: L1 },
  { skill: U1, needs: L2 },
]);

function itemsFor(...skills: string[]): Map<string, string[]> {
  return new Map(skills.map((s) => [s, [`${s}#1`, `${s}#2`, `${s}#3`]]));
}

const ctx: SkillContext = { graph, items: itemsFor(U1, U2, U3, L1, L2) };

function session(direct: string[], probes: Session["probes"] = []): Session {
  return { directSkills: direct, missed: { skills: direct, correct: false, options: 4 }, history: [], probes };
}

describe("graph", () => {
  it("names a skill by chapter and code", () => {
    expect(skillId("compound-and-multiple-angles", "C04")).toBe("compound-and-multiple-angles/C04");
  });

  it("finds ancestors across chapters, each at its shortest depth, within the limit", () => {
    expect(ancestorsWithin(graph, [U3], 2)).toEqual(new Map([[U3, 0], [U2, 1], [U1, 2]]));
    expect(ancestorsWithin(graph, [U3], 4)).toEqual(new Map([[U3, 0], [U2, 1], [U1, 2], [L2, 3], [L1, 4]]));
    // A skill reached two ways keeps the shorter path.
    const diamond = buildGraph([
      { skill: "a", needs: "b" },
      { skill: "a", needs: "c" },
      { skill: "b", needs: "c" },
    ]);
    expect(ancestorsWithin(diamond, ["a"], 2).get("c")).toBe(1);
  });

  it("reports a cycle and terminates on one", () => {
    expect(findCycle(graph)).toBeNull();
    const loop = buildGraph([
      { skill: "a", needs: "b" },
      { skill: "b", needs: "c" },
      { skill: "c", needs: "a" },
    ]);
    const cycle = findCycle(loop);
    expect(cycle).not.toBeNull();
    expect(new Set(cycle)).toEqual(new Set(["a", "b", "c"]));
    expect(ancestorsWithin(loop, ["a"], 10).size).toBe(3);
  });
});

describe("belief", () => {
  it("starts every skill at the prior", () => {
    expect(PRIOR_MISSING).toBe(0.3);
    expect(applyEvidence(new Map(), { skills: [], correct: true, options: 4 }).size).toBe(0);
  });

  it("moves a single skill by the slip/guess sums", () => {
    const miss = { skills: [U1], correct: false, options: 4 };
    const once = applyEvidence(new Map(), miss);
    expect(once.get(U1)).toBeCloseTo(0.7627, 3);
    expect(applyEvidence(once, miss).get(U1)).toBeCloseTo(0.9602, 3);
    expect(applyEvidence(new Map(), { skills: [U1], correct: true, options: 4 }).get(U1)).toBeCloseTo(0.1064, 3);
  });

  it("shares a two-skill miss as weaker evidence on each", () => {
    const b = applyEvidence(new Map(), { skills: [U1, U2], correct: false, options: 4 });
    expect(b.get(U1)).toBeCloseTo(0.5214, 3);
    expect(b.get(U2)).toBeCloseTo(0.5214, 3);
  });

  it("guessing is easier with fewer options, so a right answer says less", () => {
    const four = applyEvidence(new Map(), { skills: [U1], correct: true, options: 4 }).get(U1)!;
    const two = applyEvidence(new Map(), { skills: [U1], correct: true, options: 2 }).get(U1)!;
    expect(two).toBeGreaterThan(four);
  });

  it("thresholds are the agreed ones", () => {
    expect(CONFIRMED).toBe(0.9);
    expect(CLEARED).toBe(0.15);
  });
});

describe("nextProbe", () => {
  it("asks the most likely gap first: the missed question's own skill", () => {
    expect(nextProbe(session([U3]), ctx)).toEqual({ skill: U3, itemId: `${U3}#1` });
  });

  it("confirms a miss on the same skill, with a different question", () => {
    // One miss on a prerequisite (0.76) is not yet a verdict: ask it again.
    const s = session([U3], [{ skill: U2, itemId: `${U2}#1`, correct: false }]);
    expect(nextProbe(s, ctx)).toEqual({ skill: U2, itemId: `${U2}#2` });
  });

  it("goes one level down once a gap is confirmed", () => {
    // Original miss + one probe miss on U3 = confirmed (0.96, 2 clean misses).
    const s = session([U3], [{ skill: U3, itemId: `${U3}#1`, correct: false }]);
    const confirmed = beliefsFor(s, ctx).get(U3)!;
    expect(confirmed).toBeGreaterThanOrEqual(CONFIRMED);
    expect(nextProbe(s, ctx)?.skill).toBe(U2);
  });

  it("never asks more than the budget", () => {
    const s = session(
      [U3],
      [
        { skill: U3, itemId: `${U3}#1`, correct: true },
        { skill: U3, itemId: `${U3}#2`, correct: true },
        { skill: U2, itemId: `${U2}#1`, correct: true },
      ],
    );
    expect(nextProbe(s, ctx)).toBeNull();
    expect(nextProbe(session([U3]), { ...ctx, budget: 0 })).toBeNull();
  });

  it("never asks a skill more than twice", () => {
    const s = session(
      [U3],
      [
        { skill: U3, itemId: `${U3}#1`, correct: true },
        { skill: U3, itemId: `${U3}#2`, correct: false },
      ],
    );
    expect(nextProbe(s, ctx)?.skill).not.toBe(U3);
  });

  it("never goes past 2 levels below the missed question", () => {
    // U3 confirmed, U2 confirmed: U1 is depth 2 and allowed; L2 (depth 3) never is.
    const s = session(
      [U3],
      [
        { skill: U3, itemId: `${U3}#1`, correct: false },
        { skill: U2, itemId: `${U2}#1`, correct: false },
        { skill: U2, itemId: `${U2}#2`, correct: false },
      ],
    );
    expect(nextProbe(s, { ...ctx, budget: 9 })?.skill).toBe(U1);
    const asked = [U3, U2, U2, U1, U1].map((skill, i) => ({ skill, itemId: `${skill}#${(i % 2) + 1}`, correct: false }));
    expect(nextProbe(session([U3], asked), { ...ctx, budget: 9 })).toBeNull();
  });

  it("stops once a gap is confirmed with nothing usable below it", () => {
    // L1 has no prerequisites: confirmed there, there is nowhere deeper to go.
    const s = session([L1], [{ skill: L1, itemId: `${L1}#1`, correct: false }]);
    expect(nextProbe(s, ctx)).toBeNull();
  });

  it("skips a skill with no question left to ask", () => {
    const thin: SkillContext = { graph, items: new Map([[U2, [`${U2}#1`]]]) };
    expect(nextProbe(session([U3]), thin)).toEqual({ skill: U2, itemId: `${U2}#1` });
    expect(nextProbe(session([U3]), { graph, items: new Map() })).toBeNull();
  });

  it("counts the student's earlier answers as evidence", () => {
    // History already clears U3: the first probe goes to its prerequisite instead.
    const s: Session = {
      ...session([U3]),
      history: [
        { skills: [U3], correct: true, options: 4 },
        { skills: [U3], correct: true, options: 4 },
        { skills: [U3], correct: true, options: 4 },
      ],
    };
    expect(beliefsFor(s, ctx).get(U3)!).toBeLessThanOrEqual(CLEARED);
    expect(nextProbe(s, ctx)?.skill).toBe(U2);
  });
});

describe("verdictFor", () => {
  it("names the deepest confirmed gap, with the misconceptions picked there", () => {
    const s = session(
      [U3],
      [
        { skill: U3, itemId: `${U3}#1`, correct: false },
        { skill: U2, itemId: `${U2}#1`, correct: false, misconception: "C02-M1" },
        { skill: U2, itemId: `${U2}#2`, correct: false, misconception: "C02-M1" },
      ],
    );
    expect(verdictFor(s, ctx)).toEqual({ kind: "missing", skill: U2, depth: 1, misses: 2, misconceptions: ["C02-M1"] });
  });

  it("does not call a gap on one miss alone", () => {
    const s = session([U3, U2], [{ skill: U1, itemId: `${U1}#1`, correct: false }]);
    expect(verdictFor(s, ctx).kind).not.toBe("missing");
  });

  it("says basics are fine only when 2+ probes were all right", () => {
    const right = (skill: string, n: number) => ({ skill, itemId: `${skill}#${n}`, correct: true });
    expect(verdictFor(session([U3], [right(U3, 1), right(U2, 1)]), ctx)).toEqual({ kind: "basics-ok" });
    expect(verdictFor(session([U3], [right(U3, 1)]), ctx).kind).toBe("unsure");
  });

  it("is unsure otherwise, naming a suspect only above even odds", () => {
    const mixed = session(
      [U3],
      [
        { skill: U3, itemId: `${U3}#1`, correct: true },
        { skill: U2, itemId: `${U2}#1`, correct: false },
        { skill: U2, itemId: `${U2}#2`, correct: true },
      ],
    );
    // U3 and U2 both end near 0.47: below even odds, so nobody is named.
    expect(verdictFor(mixed, ctx)).toEqual({ kind: "unsure", suspect: null });
    expect(verdictFor(session([U3]), { graph, items: new Map() })).toEqual({ kind: "unsure", suspect: U3 });
  });
});
