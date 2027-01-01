import { describe, expect, it } from "vitest";
import { rowHash } from "../scripts/lib/rowHash";
import { contentHash, numericContentHash, subjectiveContentHash } from "../src/lib/upload/hash";

const opts = [
  { label: "A", text: "one", is_correct: false },
  { label: "B", text: "two", is_correct: true },
];

describe("rowHash", () => {
  it("gives each kind of question the hash its ingestion gave it", () => {
    expect(rowHash("mcq", "q", "ctx", opts)).toBe(contentHash("q", ["one", "two"], "B"));
    expect(rowHash("numeric", "q", "ctx", [])).toBe(numericContentHash("q", "ctx"));
    expect(rowHash("subjective", "q", "ctx", [])).toBe(subjectiveContentHash("q", "ctx"));
  });

  it("refuses what it cannot hash", () => {
    expect(() => rowHash("mcq", "q", null, [{ ...opts[0] }])).toThrow(/correct option/);
    expect(() => rowHash("msq", "q", null, opts)).toThrow(/msq/);
  });
});
