/**
 * The deploy's function-size guard (scripts/deploy/check-functions.ts).
 *
 * 2026-11-30: the build passed, uploaded 763 MB, and Vercel refused the deploy because
 * `api/chat/progress` was 576 MB (limit 250 MB). This fails the deploy right after the
 * build instead, for any function over the limit, and names it.
 */
import { describe, expect, it } from "vitest";
import { functionSizes, oversizeFunctions, FUNCTION_LIMIT_BYTES } from "../scripts/deploy/functionSizeCore";

const MB = 1024 * 1024;

describe("functionSizes", () => {
  const sizes: Record<string, number> = { "a.js": 10 * MB, "b.js": 20 * MB, "shared.js": 5 * MB, "nm/next.js": 40 * MB };
  const sizeOf = (f: string) => sizes[f] ?? null;

  it("sums each function's unique files plus the shared server files, largest first", () => {
    const out = functionSizes(
      [
        { name: "small", files: ["a.js", "a.js"] },
        { name: "big", files: ["a.js", "b.js", "nm/next.js"] },
      ],
      ["shared.js", "nm/next.js"],
      sizeOf,
    );
    expect(out).toEqual([
      { name: "big", bytes: 75 * MB, files: 4, missing: 0 },
      { name: "small", bytes: 55 * MB, files: 3, missing: 0 },
    ]);
  });

  it("counts files it cannot find instead of failing on them", () => {
    expect(functionSizes([{ name: "x", files: ["a.js", "gone.js"] }], [], sizeOf)).toEqual([{ name: "x", bytes: 10 * MB, files: 1, missing: 1 }]);
  });
});

describe("oversizeFunctions", () => {
  it("returns only functions over Vercel's 250 MB limit", () => {
    expect(FUNCTION_LIMIT_BYTES).toBe(250 * MB);
    const list = [
      { name: "api/chat/progress", bytes: 576 * MB, files: 9, missing: 0 },
      { name: "ok", bytes: 250 * MB, files: 1, missing: 0 },
    ];
    expect(oversizeFunctions(list).map((f) => f.name)).toEqual(["api/chat/progress"]);
  });
});
