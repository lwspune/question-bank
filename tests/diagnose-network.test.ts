/**
 * Graph inference for prerequisite diagnosis (src/lib/diagnose/network.ts): an exact Bayesian
 * network over the skills one run can ask about, counted state by state.
 *
 * Load-bearing properties (owner, 2026-12-12, "build graph inference"):
 *  - a skill with no prerequisite in the set starts at 0.3; one built on a missing skill is
 *    missing 90% of the time (LEAK 0.1), else 30% (OWN): so a one-step chain starts at 0.48;
 *  - with the skill above confirmed missing, a prerequisite rises to ~0.56, and ONE miss on it
 *    takes it past 0.9 (the walk can then go one question per level);
 *  - a right answer on a skill lowers its prerequisites (pass the hard one, assume the basics);
 *  - explaining away: when a skill is missed and one of its two prerequisites is shown fine,
 *    suspicion moves to the other;
 *  - isolated skills behave exactly as the per-skill DINA sums (0.7627 / 0.9602 / 0.1064, and
 *    0.5214 each for a shared two-skill miss);
 *  - more than MAX_NODES skills is refused, never silently truncated.
 */
import { describe, expect, it } from "vitest";
import { buildGraph } from "@/lib/diagnose/graph";
import { LEAK, MAX_NODES, OWN_MISSING, posteriorMissing } from "@/lib/diagnose/network";
import { PRIOR_MISSING, type Evidence } from "@/lib/diagnose/belief";

const miss = (...skills: string[]): Evidence => ({ skills, correct: false, options: 4 });
const right = (...skills: string[]): Evidence => ({ skills, correct: true, options: 4 });

// X needs Y.
const chain = buildGraph([{ skill: "X", needs: "Y" }]);

describe("posteriorMissing", () => {
  it("uses the agreed parameters", () => {
    expect(PRIOR_MISSING).toBe(0.3);
    expect(OWN_MISSING).toBe(0.3);
    expect(LEAK).toBe(0.1);
  });

  it("matches the per-skill sums for an isolated skill", () => {
    const one = buildGraph([]);
    expect(posteriorMissing(one, ["A"], [miss("A")]).get("A")).toBeCloseTo(0.7627, 3);
    expect(posteriorMissing(one, ["A"], [miss("A"), miss("A")]).get("A")).toBeCloseTo(0.9602, 3);
    expect(posteriorMissing(one, ["A"], [right("A")]).get("A")).toBeCloseTo(0.1064, 3);
    const two = posteriorMissing(one, ["A", "B"], [miss("A", "B")]);
    expect(two.get("A")).toBeCloseTo(0.5214, 3);
    expect(two.get("B")).toBeCloseTo(0.5214, 3);
  });

  it("starts a skill built on another higher than its basis", () => {
    const p = posteriorMissing(chain, ["X", "Y"], []);
    expect(p.get("Y")).toBeCloseTo(0.3, 6);
    expect(p.get("X")).toBeCloseTo(0.48, 6);
  });

  it("raises a prerequisite when the skill above is missed, and one miss on it confirms", () => {
    const above = posteriorMissing(chain, ["X", "Y"], [miss("X"), miss("X")]);
    expect(above.get("Y")!).toBeGreaterThan(0.5);
    expect(above.get("Y")!).toBeLessThan(0.6);
    const then = posteriorMissing(chain, ["X", "Y"], [miss("X"), miss("X"), miss("Y")]);
    expect(then.get("Y")!).toBeGreaterThanOrEqual(0.9);
  });

  it("lowers prerequisites when the skill above is answered right", () => {
    const p = posteriorMissing(chain, ["X", "Y"], [right("X")]);
    expect(p.get("Y")!).toBeLessThan(PRIOR_MISSING);
  });

  it("moves suspicion to the other prerequisite when one is shown fine", () => {
    const fork = buildGraph([
      { skill: "X", needs: "Y" },
      { skill: "X", needs: "Z" },
    ]);
    const before = posteriorMissing(fork, ["X", "Y", "Z"], [miss("X"), miss("X")]).get("Z")!;
    const after = posteriorMissing(fork, ["X", "Y", "Z"], [miss("X"), miss("X"), right("Y"), right("Y")]).get("Z")!;
    expect(after).toBeGreaterThan(before);
  });

  it("ignores links and evidence to skills outside the set", () => {
    // Y is not in the set: X is treated as a root; evidence on Y alone says nothing.
    const p = posteriorMissing(chain, ["X"], [miss("Y")]);
    expect(p.get("X")).toBeCloseTo(0.3, 6);
    expect(p.has("Y")).toBe(false);
  });

  it("refuses a set larger than MAX_NODES", () => {
    const many = Array.from({ length: MAX_NODES + 1 }, (_, i) => `S${i}`);
    expect(() => posteriorMissing(buildGraph([]), many, [])).toThrow(/too many skills/);
  });
});
