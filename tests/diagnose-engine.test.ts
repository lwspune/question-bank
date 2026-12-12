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
 *  - verdict: "missing X" only with 2+ clean misses on X and p >= 0.9, or one clean miss, a
 *    confirmed skill built on X and p >= 0.85 (the deepest such skill wins: deeper = more
 *    basic); "basics ok" only when 2+ probes were all right;
 *  - size: a run never considers more than MAX_NODES skills (the exact count is 2^n): the
 *    nearest are kept, so a wide graph trims far prerequisites instead of failing the run.
 */
import { describe, expect, it } from "vitest";
import { ancestorsWithin, buildGraph, findCycle, skillId } from "@/lib/diagnose/graph";
import { CLEARED, CONFIRMED } from "@/lib/diagnose/belief";
import { beliefsFor, candidates, nextProbe, type Session, type SkillContext } from "@/lib/diagnose/session";
import { MAX_NODES } from "@/lib/diagnose/network";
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

describe("size limit", () => {
  it("keeps the nearest MAX_NODES skills and still answers on a wide graph", () => {
    // Three start skills, each needing 4 prerequisites, each of those needing 2 more: 3 + 12 + 24.
    const edges: { skill: string; needs: string }[] = [];
    const start = ["w/C01", "w/C02", "w/C03"];
    start.forEach((s, i) => {
      for (let j = 0; j < 4; j++) {
        const mid = `m${i}${j}/C01`;
        edges.push({ skill: s, needs: mid });
        for (let k = 0; k < 2; k++) edges.push({ skill: mid, needs: `d${i}${j}${k}/C01` });
      }
    });
    const wide = buildGraph(edges);
    const items = new Map([...new Set(edges.flatMap((e) => [e.skill, e.needs]))].map((s) => [s, [`${s}#1`, `${s}#2`]]));
    const c: SkillContext = { graph: wide, items };
    const s = session(start);
    const kept = candidates(s, c);
    expect(kept.size).toBe(MAX_NODES);
    for (const st of start) expect(kept.get(st)).toBe(0);
    // Every level-1 prerequisite is kept before any level-2 one.
    expect([...kept.values()].filter((d) => d === 1)).toHaveLength(12);
    expect(() => nextProbe(s, c)).not.toThrow();
    expect(nextProbe(s, c)).not.toBeNull();
  });
});

describe("thresholds", () => {
  it("are the agreed ones", () => {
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
    const v = verdictFor(mixed, ctx);
    expect(v.kind).toBe("unsure");
    if (v.kind === "unsure" && v.suspect) expect(beliefsFor(mixed, ctx).get(v.suspect)!).toBeGreaterThan(0.5);
    expect(verdictFor(session([U3]), { graph, items: new Map() })).toEqual({ kind: "unsure", suspect: U3 });
  });
});

describe("graph inference: one question per level", () => {
  it("confirms a prerequisite on ONE miss once the skill built on it is confirmed", () => {
    const s = session(
      [U3],
      [
        { skill: U3, itemId: `${U3}#1`, correct: false },
        { skill: U2, itemId: `${U2}#1`, correct: false },
      ],
    );
    expect(verdictFor(s, ctx)).toEqual({ kind: "missing", skill: U2, depth: 1, misses: 1, misconceptions: [] });
    expect(nextProbe(s, ctx)?.skill).toBe(U1);
  });

  it("reaches 2 levels down in 3 questions", () => {
    const s = session(
      [U3],
      [
        { skill: U3, itemId: `${U3}#1`, correct: false },
        { skill: U2, itemId: `${U2}#1`, correct: false },
        { skill: U1, itemId: `${U1}#1`, correct: false },
      ],
    );
    expect(verdictFor(s, ctx)).toMatchObject({ kind: "missing", skill: U1, depth: 2 });
  });

  it("stops at a confirmed gap whose prerequisite is answered right", () => {
    const s = session(
      [U3],
      [
        { skill: U3, itemId: `${U3}#1`, correct: false },
        { skill: U2, itemId: `${U2}#1`, correct: true },
      ],
    );
    expect(verdictFor(s, ctx)).toMatchObject({ kind: "missing", skill: U3, depth: 0 });
    // U2 right also vouches for U1 below it: no probe is spent there.
    expect(beliefsFor(s, ctx).get(U1)!).toBeLessThan(0.3);
  });

  it("never confirms a skill with no miss of its own, however likely", () => {
    const s = session([U3], [{ skill: U3, itemId: `${U3}#1`, correct: false }]);
    expect(verdictFor(s, ctx)).toMatchObject({ kind: "missing", skill: U3 });
  });
});
