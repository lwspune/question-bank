/**
 * V's face sits ABOVE the first message of each V turn, with the reply at the
 * chat's full width below it (owner, 2026-12-07). It used to sit beside every
 * V bubble, taking ~40 px of a 390 px phone from each reply and each card.
 * Pure core src/lib/chat/turnFace.ts.
 */
import { describe, it, expect } from "vitest";
import { startsVTurn } from "@/lib/chat/turnFace";

describe("startsVTurn: does this message open a V turn?", () => {
  it("the greeting, the first message, opens one", () => {
    expect(startsVTurn(["assistant"], 0)).toBe(true);
  });

  it("V's reply after a student message opens one", () => {
    expect(startsVTurn(["assistant", "user", "assistant"], 2)).toBe(true);
  });

  it("a second V message in a row does not", () => {
    expect(startsVTurn(["assistant", "user", "assistant", "assistant"], 3)).toBe(false);
    expect(startsVTurn(["assistant", "assistant"], 1)).toBe(false);
  });

  it("a student message never does", () => {
    expect(startsVTurn(["assistant", "user"], 1)).toBe(false);
  });

  it("an index outside the list does not", () => {
    expect(startsVTurn(["assistant"], 1)).toBe(false);
    expect(startsVTurn([], 0)).toBe(false);
  });
});
