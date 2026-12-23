/**
 * Which solution view opens (owner 2026-12-23): Step by step first wherever a
 * question has steps; a student can switch, and the device remembers a choice
 * made in a switch that offered Step by step. Without steps, Animated and Still
 * behave as before (lib/visuals/viewPref).
 */
import { describe, expect, it } from "vitest";
import { solutionViewFor, viewOptions } from "@/lib/steps/view";

describe("solutionViewFor", () => {
  it("opens Step by step by default once the steps arrive", () => {
    expect(solutionViewFor({ steps: "ready", hasVisual: true, choice: "steps", legacy: "animated" })).toBe("steps");
    expect(solutionViewFor({ steps: "ready", hasVisual: false, choice: "steps", legacy: "still" })).toBe("steps");
  });

  it("waits for the steps instead of flashing another view first", () => {
    expect(solutionViewFor({ steps: "loading", hasVisual: true, choice: "steps", legacy: "animated" })).toBe("loading");
  });

  it("keeps the student's remembered choice", () => {
    expect(solutionViewFor({ steps: "ready", hasVisual: true, choice: "animated", legacy: "still" })).toBe("animated");
    expect(solutionViewFor({ steps: "ready", hasVisual: true, choice: "still", legacy: "animated" })).toBe("still");
    expect(solutionViewFor({ steps: "loading", hasVisual: false, choice: "still", legacy: "animated" })).toBe("still");
    // Animated was chosen on another question; this one has no animation.
    expect(solutionViewFor({ steps: "ready", hasVisual: false, choice: "animated", legacy: "animated" })).toBe("still");
  });

  it("behaves as before where there are no steps", () => {
    for (const steps of ["off", "none"] as const) {
      expect(solutionViewFor({ steps, hasVisual: true, choice: "steps", legacy: "animated" })).toBe("animated");
      expect(solutionViewFor({ steps, hasVisual: true, choice: "steps", legacy: "still" })).toBe("still");
      expect(solutionViewFor({ steps, hasVisual: false, choice: "steps", legacy: "animated" })).toBe("still");
    }
  });
});

describe("viewOptions", () => {
  it("offers only the views this question has", () => {
    expect(viewOptions({ steps: "ready", hasVisual: true })).toEqual(["steps", "animated", "still"]);
    expect(viewOptions({ steps: "ready", hasVisual: false })).toEqual(["steps", "still"]);
    expect(viewOptions({ steps: "none", hasVisual: true })).toEqual(["animated", "still"]);
    expect(viewOptions({ steps: "loading", hasVisual: false })).toEqual([]);
    expect(viewOptions({ steps: "off", hasVisual: false })).toEqual([]);
  });
});
