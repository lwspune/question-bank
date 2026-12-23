import { describe, it, expect } from "vitest";
import { parseAnnounceArgs } from "../scripts/results/announceArgs";

describe("parseAnnounceArgs: results:announce's flags", () => {
  const today = "2026-10-10";

  it("reads a full announcement, asking for 21 days by default", () => {
    expect(parseAnnounceArgs(["--exam=nda", "--sitting=NDA 2 2026", "--stage=ssb"], today)).toEqual({
      ok: true,
      value: { examSlug: "nda", sitting: "NDA 2 2026", stage: "ssb", scoreLine: null, announcedOn: "2026-10-10", askUntil: "2026-10-31", apply: false },
    });
  });

  it("takes a given date, window and --apply", () => {
    const r = parseAnnounceArgs(["--exam=cds", "--sitting=CDS 2 2026", "--stage=written", "--announced=2026-11-02", "--ask-days=7", "--apply"], today);
    expect(r).toMatchObject({ ok: true, value: { announcedOn: "2026-11-02", askUntil: "2026-11-09", apply: true } });
  });

  it("refuses an unknown exam, a missing sitting, a bad stage or a bad date", () => {
    expect(parseAnnounceArgs(["--exam=nope", "--sitting=X", "--stage=written"], today).ok).toBe(false);
    expect(parseAnnounceArgs(["--exam=nda", "--stage=written"], today).ok).toBe(false);
    expect(parseAnnounceArgs(["--exam=nda", "--sitting=X", "--stage=interview"], today).ok).toBe(false);
    expect(parseAnnounceArgs(["--exam=nda", "--sitting=X", "--stage=written", "--announced=10/10/2026"], today).ok).toBe(false);
  });

  it("takes the cleared stage (0375), and a score stage only with its line", () => {
    expect(parseAnnounceArgs(["--exam=ugc-net", "--sitting=UGC NET December 2026", "--stage=cleared"], today)).toMatchObject({
      ok: true,
      value: { stage: "cleared", scoreLine: null },
    });
    expect(parseAnnounceArgs(["--exam=mh-hsc-12", "--sitting=HSC boards 2027", "--stage=score"], today).ok).toBe(false);
    expect(
      parseAnnounceArgs(["--exam=mh-hsc-12", "--sitting=HSC boards 2027", "--stage=score", "--score-line=90% or more"], today)
    ).toMatchObject({ ok: true, value: { stage: "score", scoreLine: "90% or more" } });
    expect(parseAnnounceArgs(["--exam=nda", "--sitting=X", "--stage=written", "--score-line=90%"], today).ok).toBe(false);
  });

  it("takes a sitting up to 80 characters, the calendar's label length", () => {
    expect(parseAnnounceArgs(["--exam=nda", `--sitting=${"x".repeat(80)}`, "--stage=written"], today).ok).toBe(true);
    expect(parseAnnounceArgs(["--exam=nda", `--sitting=${"x".repeat(81)}`, "--stage=written"], today).ok).toBe(false);
  });
});
