import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/** Owner, 2026-12-29: a notes page opens on the reading, so the results card is not on it. */
describe("an exam's notes page", () => {
  it("does not carry the results card", () => {
    const hub = readFileSync(join(__dirname, "..", "src/app/notes/_components/NotesExamHub.tsx"), "utf8");
    expect(hub).not.toContain("ResultsStrip");
  });
});
