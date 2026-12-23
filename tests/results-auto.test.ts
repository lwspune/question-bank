/**
 * The daily results job (migration 0375): which sittings get a "Did you clear
 * it?" card, when, and which are skipped and why. Pure: src/lib/results/auto.ts.
 */
import { describe, it, expect } from "vitest";
import { EXAM_REGISTRY, type ExamSlug } from "@/lib/exam/examContext";
import {
  RESULT_RULES,
  RESULT_BUFFER_DAYS,
  AUTO_ASK_DAYS,
  dueOn,
  planResultOpenings,
  jobOutlook,
  type ResultRule,
  type SittingForResults,
  type KnownAnnouncement,
} from "@/lib/results/auto";

const sitting = (over: Partial<SittingForResults> = {}): SittingForResults => ({
  exam: "nda",
  sitting: "2027-I",
  label: "NDA 2027 (I)",
  date: "2027-04-11",
  resultOn: null,
  ...over,
});

const rules: Partial<Record<ExamSlug, ResultRule>> = {
  nda: { stage: "written", days: 26, source: "test" },
  "jee-mains": { stage: "score", days: 26, bySitting: { Apr: 18 }, scoreLine: "99 percentile or more", source: "test" },
  clat: { stage: "score", days: 12, scoreLine: null, source: "test" },
};

const students = (pairs: Record<string, number>) => new Map(Object.entries(pairs));

function plan(opts: {
  sittings: SittingForResults[];
  announcements?: KnownAnnouncement[];
  counts?: Record<string, number>;
  today: string;
}) {
  return planResultOpenings({
    sittings: opts.sittings,
    announcements: opts.announcements ?? [],
    studentCounts: students(opts.counts ?? { nda: 5, "jee-mains": 5, clat: 5 }),
    today: opts.today,
    rules,
  });
}

describe("dueOn: the day a sitting's card opens", () => {
  it("is the exam day plus the exam's usual wait plus the buffer", () => {
    // 2027-04-11 + 26 + 2 = 2027-05-09
    expect(RESULT_BUFFER_DAYS).toBe(2);
    expect(dueOn(sitting(), rules.nda!)).toBe("2027-05-09");
  });

  it("uses the per-sitting wait for the part of the key after the year", () => {
    const apr = sitting({ exam: "jee-mains", sitting: "2027-Apr", date: "2027-04-02" });
    const jan = sitting({ exam: "jee-mains", sitting: "2027-Jan", date: "2027-01-20" });
    expect(dueOn(apr, rules["jee-mains"]!)).toBe("2027-04-22"); // 18 + 2
    expect(dueOn(jan, rules["jee-mains"]!)).toBe("2027-02-17"); // 26 + 2
  });

  it("uses a recorded result date as it is, with no buffer", () => {
    expect(dueOn(sitting({ resultOn: "2027-05-02" }), rules.nda!)).toBe("2027-05-02");
  });
});

describe("planResultOpenings", () => {
  it("opens a due sitting today, asking for the auto window", () => {
    const [p] = plan({ sittings: [sitting()], today: "2027-05-09" });
    expect(p).toMatchObject({
      action: "open",
      exam: "nda",
      sittingKey: "2027-I",
      sitting: "NDA 2027 (I)",
      stage: "written",
      scoreLine: null,
      announcedOn: "2027-05-09",
      askUntil: "2027-06-13",
    });
    expect(AUTO_ASK_DAYS).toBe(35);
  });

  it("opens a late-found sitting from today, not from its due day", () => {
    const [p] = plan({ sittings: [sitting()], today: "2027-05-20" });
    expect(p).toMatchObject({ action: "open", announcedOn: "2027-05-20", askUntil: "2027-06-24" });
  });

  it("waits for a sitting that is not due yet", () => {
    const [p] = plan({ sittings: [sitting()], today: "2027-05-08" });
    expect(p).toMatchObject({ action: "skip", reason: "not due", dueOn: "2027-05-09" });
  });

  it("does not ask about a sitting whose window has passed (last year's exams)", () => {
    // due 2027-05-09, window to 2027-06-13
    expect(plan({ sittings: [sitting()], today: "2027-06-13" })[0].action).toBe("open");
    expect(plan({ sittings: [sitting()], today: "2027-06-14" })[0]).toMatchObject({ action: "skip", reason: "window passed" });
  });

  it("skips an exam with no rule, and one no student chose", () => {
    const [noRule] = plan({ sittings: [sitting({ exam: "cds", label: "CDS 2027 (I)" })], today: "2027-05-09" });
    expect(noRule).toMatchObject({ action: "skip", reason: "no rule" });
    const [none] = plan({ sittings: [sitting()], counts: { nda: 0 }, today: "2027-05-09" });
    expect(none).toMatchObject({ action: "skip", reason: "no students" });
  });

  it("never opens a score exam whose line the owner has not set", () => {
    const clat = sitting({ exam: "clat", sitting: "2027", label: "CLAT 2027", date: "2026-12-06" });
    expect(plan({ sittings: [clat], today: "2026-12-23" })[0]).toMatchObject({ action: "skip", reason: "no score line" });
  });

  it("carries the score line onto a score exam's card", () => {
    const jan = sitting({ exam: "jee-mains", sitting: "2027-Jan", label: "JEE Main 2027 (January)", date: "2027-01-20" });
    expect(plan({ sittings: [jan], today: "2027-02-17" })[0]).toMatchObject({
      action: "open",
      stage: "score",
      scoreLine: "99 percentile or more",
    });
  });

  it("does not open twice: an announcement with the same sitting key, or the same label and stage, already exists", () => {
    const byKey: KnownAnnouncement = {
      id: "a1", exam: "nda", sittingKey: "2027-I", sitting: "anything", stage: "written",
      announcedOn: "2027-05-09", askUntil: "2027-06-13", openedBy: "auto",
    };
    expect(plan({ sittings: [sitting()], announcements: [byKey], today: "2027-05-10" })[0]).toMatchObject({
      action: "skip",
      reason: "already open",
    });
    const byLabel: KnownAnnouncement = { ...byKey, id: "a2", sittingKey: null, sitting: "NDA 2027 (I)", openedBy: "staff" };
    expect(plan({ sittings: [sitting()], announcements: [byLabel], today: "2027-05-10" })[0]).toMatchObject({
      action: "skip",
      reason: "already open",
    });
  });

  it("does not match another exam's announcement with the same key", () => {
    const other: KnownAnnouncement = {
      id: "a1", exam: "cds", sittingKey: "2027-I", sitting: "CDS 2027 (I)", stage: "written",
      announcedOn: "2027-05-09", askUntil: "2027-06-13", openedBy: "auto",
    };
    expect(plan({ sittings: [sitting()], announcements: [other], today: "2027-05-09" })[0].action).toBe("open");
  });

  it("moves an auto card to a later official result date recorded after it opened", () => {
    const opened: KnownAnnouncement = {
      id: "a1", exam: "nda", sittingKey: "2027-I", sitting: "NDA 2027 (I)", stage: "written",
      announcedOn: "2027-05-09", askUntil: "2027-06-13", openedBy: "auto",
    };
    const late = sitting({ resultOn: "2027-05-15" });
    expect(plan({ sittings: [late], announcements: [opened], today: "2027-05-11" })[0]).toMatchObject({
      action: "move",
      announcementId: "a1",
      announcedOn: "2027-05-15",
      askUntil: "2027-06-19",
    });
  });

  it("never moves a card staff opened, nor one whose recorded date has already come", () => {
    const base: KnownAnnouncement = {
      id: "a1", exam: "nda", sittingKey: "2027-I", sitting: "NDA 2027 (I)", stage: "written",
      announcedOn: "2027-05-09", askUntil: "2027-06-13", openedBy: "staff",
    };
    const late = sitting({ resultOn: "2027-05-15" });
    expect(plan({ sittings: [late], announcements: [base], today: "2027-05-11" })[0].action).toBe("skip");
    const auto = { ...base, openedBy: "auto" as const };
    expect(plan({ sittings: [late], announcements: [auto], today: "2027-05-15" })[0].action).toBe("skip");
    const earlier = sitting({ resultOn: "2027-05-08" });
    expect(plan({ sittings: [earlier], announcements: [auto], today: "2027-05-11" })[0].action).toBe("skip");
  });
});

describe("RESULT_RULES: the shipped table", () => {
  const slugs = new Set(EXAM_REGISTRY.map((e) => e.slug));

  it("names only exams on the site, each with a wait and a source", () => {
    for (const [slug, rule] of Object.entries(RESULT_RULES)) {
      expect(slugs.has(slug as ExamSlug), slug).toBe(true);
      expect(rule!.days, slug).toBeGreaterThan(0);
      expect(rule!.days, slug).toBeLessThan(200);
      for (const d of Object.values(rule!.bySitting ?? {})) expect(d, slug).toBeGreaterThan(0);
      expect(rule!.source.length, slug).toBeGreaterThan(10);
    }
  });

  it("gives a score line only to a score exam, and keeps it short enough for the card", () => {
    for (const [slug, rule] of Object.entries(RESULT_RULES)) {
      if (rule!.stage !== "score") expect(rule!.scoreLine ?? null, slug).toBeNull();
      if (rule!.scoreLine) expect(rule!.scoreLine.length, slug).toBeLessThanOrEqual(40);
    }
  });

  it("covers every exam the calendar counts down to that students sit for a result", () => {
    // The exams in exam_sittings on 2026-12-23. A new exam in the calendar
    // needs a rule here, or its results are never asked about.
    const expected: ExamSlug[] = [
      "nda", "cds", "upsc-cse", "capf-ac", "ugc-net", "mpsc-group-b-c", "clat",
      "homi-bhabha-6", "homi-bhabha-9", "rms-cet-6", "rms-cet-9", "aissee-6", "aissee-9", "rimc", "spi",
      "mh-scholarship-4", "mh-scholarship-7", "mh-hsc-12", "mh-ssc-10", "cbse-10", "cbse-12", "isc-12", "icse-10",
      "mht-cet", "jee-mains", "jee-advanced", "neet", "uceed", "ipmat-indore", "ipmat-rohtak", "jipmat", "iiser-iat",
    ];
    for (const slug of expected) expect(RESULT_RULES[slug], slug).toBeDefined();
  });
});

describe("jobOutlook: what the review page lists from today's plan", () => {
  it("lists the sittings waiting on a score line, and the next cards to open, soonest first", () => {
    const plans = plan({
      sittings: [
        sitting({ exam: "clat", sitting: "2027", label: "CLAT 2027", date: "2026-12-06" }),
        sitting({ sitting: "2027-II", label: "NDA 2027 (II)", date: "2027-09-19" }),
        sitting(),
        sitting({ exam: "cds", label: "CDS 2027 (I)" }),
      ],
      today: "2026-12-23",
    });
    expect(jobOutlook(plans)).toEqual({
      needLine: [{ exam: "clat", sitting: "CLAT 2027", dueOn: "2026-12-20" }],
      comingUp: [
        { exam: "nda", sitting: "NDA 2027 (I)", dueOn: "2027-05-09" },
        { exam: "nda", sitting: "NDA 2027 (II)", dueOn: "2027-10-17" },
      ],
      noRule: [{ exam: "cds", sitting: "CDS 2027 (I)" }],
    });
  });
});
