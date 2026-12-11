import { describe, expect, it } from "vitest";
import { keepLive, keptLive } from "../src/lib/builders/keepLive";

// 2026-12-11: `papers:build --apply` without --publish took 40 live UP Board
// papers off /question-papers, because the builder wrote published=false on
// every row it touched. A builder run must never take a live row down.
describe("keepLive", () => {
  const live = new Set(["a", "b"]);

  it("publishes when the run asks to", () => {
    expect(keepLive(true, live, "new")).toBe(true);
    expect(keepLive(true, live, "a")).toBe(true);
  });

  it("keeps a live row live when the run does not ask to publish", () => {
    expect(keepLive(false, live, "a")).toBe(true);
  });

  it("leaves a row that was not live unpublished", () => {
    expect(keepLive(false, live, "new")).toBe(false);
  });

  it("names the rows kept live only because they were live", () => {
    expect(keptLive(false, live, ["a", "new", "b"])).toEqual(["a", "b"]);
    expect(keptLive(true, live, ["a", "new"])).toEqual([]);
  });
});
