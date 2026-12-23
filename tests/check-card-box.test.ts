import { describe, expect, it } from "vitest";
import { checkBoxClass } from "../src/components/chat/VCheckCard";

// The quick check's box (owner 2026-12-23): inside Step by step on a phone it
// loses its side padding and full border for a bar on the left, so the options
// get the width; V's chat card and every desktop keep the full box.
describe("checkBoxClass", () => {
  const FULL = "rounded-2xl border border-brand-accent/25 bg-accent/40 p-3";
  it("keeps V's card exactly as it was", () => {
    expect(checkBoxClass()).toContain(FULL);
    expect(checkBoxClass()).not.toMatch(/border-l-|sm:/);
  });
  it("on a phone, a bar on the left and no side padding; from sm up, the full box again", () => {
    const c = checkBoxClass(true).split(/\s+/);
    for (const k of ["bg-accent/40", "border-0", "border-l-[3px]", "border-l-brand-accent", "rounded-r-xl", "py-3", "pl-2.5", "pr-0"]) expect(c).toContain(k);
    for (const k of ["sm:border", "sm:border-brand-accent/25", "sm:rounded-2xl", "sm:p-3"]) expect(c).toContain(k);
    expect(c).not.toContain("p-3");
  });
});
