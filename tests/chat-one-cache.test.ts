/**
 * One cache for V (2026-12-26). The check rule (0373) went into V's cached
 * instructions for signed-in students alone, so signed-out students and
 * replies on the question card got a second cached copy. About 35 signed-out
 * answers a day kept it expiring: 16 full rewrites (~38k tokens each at the
 * one-hour price) in 2.4 days, where there had been 3 in the 9 days before.
 *
 * The rule now rides in the cached part whenever the switch is on, and "no
 * check in this reply" is a line after the cache mark. loadVContext and the
 * route call the model and the database, so, like chat-earlier-links.test.ts,
 * their wiring is read from source; the decision itself is pure.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { checkPromptParts, CHECKS_OFF_NOTE } from "@/lib/chat/checkLine";
import { buildSystemTail } from "@/lib/chat/facts";

const read = (p: string) => readFileSync(join(process.cwd(), p), "utf8");

describe("checkPromptParts", () => {
  it("puts the rule in the cached part whenever the switch is on, whoever asks", () => {
    expect(checkPromptParts(true, true)).toEqual({ rule: true, offNote: false });
    expect(checkPromptParts(true, false)).toEqual({ rule: true, offNote: true });
  });

  it("says nothing about checks while the switch is off", () => {
    expect(checkPromptParts(false, false)).toEqual({ rule: false, offNote: false });
    expect(checkPromptParts(false, true)).toEqual({ rule: false, offNote: false });
  });
});

describe("the checks-off line after the cache mark", () => {
  it("is in the tail only when asked for", () => {
    expect(buildSystemTail({ page: null, signedIn: false, checksOff: true })).toContain(CHECKS_OFF_NOTE);
    expect(buildSystemTail({ page: null, signedIn: true })).not.toContain(CHECKS_OFF_NOTE);
    expect(buildSystemTail({ page: null, signedIn: true, checksOff: false })).not.toContain(CHECKS_OFF_NOTE);
  });

  it("tells V to write no check lines", () => {
    expect(CHECKS_OFF_NOTE).toMatch(/no check/i);
  });
});

describe("the wiring", () => {
  const context = read("src/lib/chat/context.ts");

  it("loadVContext builds the cached instructions from the switch, never from this reply's checks", () => {
    expect(context).toMatch(/checkPromptParts\(\s*Boolean\(opts\.questionTools\) && opts\.checksSwitch === true,\s*opts\.checks === true\s*\)/);
    expect(context).toMatch(/checks:\s*checkParts\.rule/);
    expect(context).not.toMatch(/checks:\s*Boolean\(opts\.questionTools\) && opts\.checks === true/);
  });

  it("loadVContext puts the checks-off line in the tail", () => {
    expect(context).toMatch(/checksOff:\s*checkParts\.offNote/);
  });

  it("the route and the eval runner pass the switch, so a test replays what students get", () => {
    expect(read("src/app/api/chat/typed/route.ts")).toMatch(/checksSwitch:\s*checksOn\(settings\)/);
    expect(read("scripts/chat/eval/run.ts")).toMatch(/checksSwitch:\s*checksOn\(settings\)/);
  });
});
