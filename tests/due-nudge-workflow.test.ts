/**
 * The daily due-nudge job sends browser push only (owner, 2026-12-29). The
 * email half was stopped: 840 sends in a month, no clicks, and 6 of 810
 * followed by a drill within 24 hours. The sender stays in the repo for a dry
 * run or a sample; this keeps it out of the schedule until someone decides
 * otherwise.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const steps = readFileSync(join(process.cwd(), ".github/workflows/due-nudge.yml"), "utf8")
  .split(/\r?\n/)
  .filter((line) => !line.trim().startsWith("#"))
  .join("\n");

describe("due-nudge workflow", () => {
  it("still sends the browser notification", () => {
    expect(steps).toContain("npm run push:due-nudge -- --apply");
  });

  it("does not email the nudge", () => {
    expect(steps).not.toContain("email:due-nudge");
  });

  it("fails the job when the push run fails, now that nothing runs after it", () => {
    expect(steps).not.toContain("continue-on-error");
  });
});
