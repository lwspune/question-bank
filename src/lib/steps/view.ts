/**
 * Which solution view opens (owner 2026-12-23): Step by step first wherever a
 * question has steps; Animated and Still as before elsewhere
 * (lib/visuals/viewPref). The device remembers a choice made in a switch that
 * offered Step by step (`choice`), apart from the older Animated-or-Still
 * memory (`legacy`), so a student who once picked Still still starts on Step
 * by step until they choose otherwise in the new switch.
 */
export type StepsState = "off" | "loading" | "ready" | "none";
export type StepsChoice = "steps" | "animated" | "still";
export type ShownView = StepsChoice | "loading";

export function solutionViewFor(input: {
  /** off = this question cannot have steps; none = it has none (or the switch is off). */
  steps: StepsState;
  hasVisual: boolean;
  choice: StepsChoice;
  legacy: "animated" | "still";
}): ShownView {
  const { steps, hasVisual, choice, legacy } = input;
  if (steps === "off" || steps === "none") return hasVisual ? legacy : "still";
  if (choice === "steps") return steps === "ready" ? "steps" : "loading";
  if (choice === "animated" && hasVisual) return "animated";
  return "still";
}

/** The switch's buttons: none until there are two views to choose between. */
export function viewOptions(input: { steps: StepsState; hasVisual: boolean }): StepsChoice[] {
  const out: StepsChoice[] = [];
  if (input.steps === "ready") out.push("steps");
  if (input.hasVisual) out.push("animated");
  if (out.length === 0) return [];
  out.push("still");
  return out;
}
