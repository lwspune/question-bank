import { describe, it, expect } from "vitest";
import {
  EXPERIMENTS,
  DECIDED_AGAINST,
  NORTH_STAR_KINDS,
  READINGS,
  checkOn,
  V_REVEAL_FOLLOWUP_BASELINE_PCT,
} from "@/lib/growth/registry";
import { ACTIVITY_KINDS } from "@/lib/activity/events";
import { growthParams } from "@/lib/growth/query";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

describe("NORTH_STAR_KINDS", () => {
  it("only names real activity kinds", () => {
    for (const k of NORTH_STAR_KINDS) expect(ACTIVITY_KINDS).toContain(k);
  });

  it("leaves out reach and funnel kinds, which record a visit, not study", () => {
    for (const k of ["surface_viewed", "goal_set", "paywall_event", "email_clicked"]) {
      expect(NORTH_STAR_KINDS).not.toContain(k);
    }
  });

  it("counts practice, mocks and drills", () => {
    for (const k of ["question_practiced", "mock_started", "mock_submitted", "drill_completed"]) {
      expect(NORTH_STAR_KINDS).toContain(k);
    }
  });
});

describe("checkOn", () => {
  it("is 28 days after the day an experiment went live", () => {
    expect(checkOn("2026-10-01")).toBe("2026-10-29");
    expect(checkOn("2026-12-20")).toBe("2027-01-17");
  });

  it("takes a shorter window when an experiment names one", () => {
    expect(checkOn("2026-10-16", 14)).toBe("2026-10-30");
  });
});

describe("EXPERIMENTS", () => {
  it("has unique ids", () => {
    const ids = EXPERIMENTS.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("dates every experiment from its merge day", () => {
    for (const e of EXPERIMENTS) expect(e.liveSince).toMatch(ISO_DATE);
  });

  it("gives a decided experiment its decision, and a running one none", () => {
    for (const e of EXPERIMENTS) {
      if (e.status === "decided") expect(e.decision?.length ?? 0).toBeGreaterThan(0);
      else expect(e.decision).toBeUndefined();
    }
  });

  it("states a decision rule for every experiment", () => {
    for (const e of EXPERIMENTS) expect(e.rule.length).toBeGreaterThan(0);
  });

  it("carries each readout the page knows how to compute exactly once", () => {
    const readouts = EXPERIMENTS.map((e) => e.readout).sort();
    expect(readouts).toEqual([
      "answer-limit",
      "answer-limit-copy",
      "answer-or-skip",
      "ask-box-card",
      "ask-how-line",
      "blog-posts",
      "board-path",
      "box-buy",
      "card-hint",
      "card-step-by-step",
      "chapter-fix",
      "chapter-share",
      "chapter-tests",
      "checkout-contact",
      "checkout-followup",
      "checkout-return",
      "clat",
      "common-trap",
      "creators",
      "download-pass",
      "ebook-store",
      "email-cap",
      "enem-interest",
      "exam-guess-card",
      "exam-rooms",
      "feature-preview-ask-box",
      "feature-preview-fix-mistakes",
      "feature-preview-hint",
      "feature-preview-learn",
      "feature-preview-photo-question",
      "feature-preview-step-by-step",
      "first-question",
      "fix-checks",
      "fix-points",
      "flashcards",
      "formula-pages",
      "gulf-price",
      "homework-progress",
      "homework-tab",
      "homi-bhabha-score",
      "imat",
      "indexing",
      "install-app",
      "learn",
      "learn-for-you",
      "learn-header",
      "me-class-offer",
      "mock-before-start",
      "mock-together",
      "notes-drill-panel",
      "notes-titles",
      "notes-visuals",
      "offline-classes",
      "onboarding-arms",
      "paper-pages",
      "parent-pay",
      "partner-courses",
      "pass-price",
      "pass-tiers",
      "pdf-online-link",
      "performance-starter",
      "play-games",
      "practice-friends",
      "practice-tests",
      "practice-trial",
      "premium-limits",
      "pyq-wording",
      "pyqs-tab",
      "pyqs-tab-2",
      "question-page-try",
      "question-pages",
      "referrals",
      "repeat-line",
      "resource-chips",
      "review-traps",
      "same-mistake",
      "score-calculator",
      "score-plan",
      "second-page",
      "self-mark",
      "signed-out-answers",
      "specific-offer",
      "stuck-offer",
      "study-circle",
      "study-time-card",
      "study-with-v",
      "teacher-or-student",
      "tutor-interest",
      "tutor-price",
      "ugc-net",
      "v-ask-first",
      "v-basics-check",
      "v-better-retry",
      "v-board-answer",
      "v-check-as-it-goes",
      "v-checkin",
      "v-comes-back",
      "v-day-card",
      "v-exam-countdown",
      "v-explain",
      "v-finder",
      "v-fix-line",
      "v-follow-up-loop",
      "v-gift",
      "v-intl",
      "v-knows-screen",
      "v-learn-first",
      "v-next-question",
      "v-noticed",
      "v-pass-talk",
      "v-pay-offer",
      "v-photo",
      "v-plan",
      "v-practice-hourly",
      "v-premium-hourly",
      "v-progress",
      "v-remember-slip",
      "v-reveal",
      "v-step-by-step",
      "v-step-chips",
      "v-strategy",
      "v-student-brief",
      "v-teach-chapter",
      "v-try-first",
      "visual-solutions",
      "welcome-exam-confirm",
      "why-not-buy",
    ]);
  });
});

describe("DECIDED_AGAINST", () => {
  it("records what was turned down, when and why", () => {
    expect(DECIDED_AGAINST.length).toBeGreaterThan(0);
    for (const d of DECIDED_AGAINST) {
      expect(d.on).toMatch(ISO_DATE);
      expect(d.why.length).toBeGreaterThan(0);
    }
  });
});

describe("READINGS", () => {
  it("starts the price and answer-limit experiments with a reading from before the change", () => {
    // Both changed on 2026-10-23, so a reading after it is only readable beside one from before.
    for (const metric of [
      "answer-limit-students",
      "answer-limit-return",
      "price-checkout-paid",
      "price-weekly-revenue",
    ] as const) {
      expect(READINGS[metric].entries[0]?.on).toBe("2026-10-23");
    }
  });

  it("starts the line-by-line reply experiment with the follow-up share from before it", () => {
    // V's replies shown a line at a time (2026-10-23): judged on follow-up questions, the owner's measure.
    expect(READINGS["v-follow-up"].entries[0]).toMatchObject({ on: "2026-10-23", value: 48 });
  });

  it("judges the reveal on follow-ups with repeat Ask V taps left out (2026-11-07)", () => {
    // 104 of 440 taps were repeats of the same question; counted, they held the share at 48%.
    expect(V_REVEAL_FOLLOWUP_BASELINE_PCT).toBe(39);
    expect(READINGS["v-follow-up"].source).toContain("repeat");
    expect(READINGS["v-follow-up"].entries.at(-1)).toMatchObject({ on: "2026-11-07", value: 27 });
  });

  it("keeps each metric's entries dated and oldest first", () => {
    for (const metric of Object.values(READINGS)) {
      const dates = metric.entries.map((e) => e.on);
      for (const d of dates) expect(d).toMatch(ISO_DATE);
      expect([...dates].sort()).toEqual(dates);
    }
  });
});

describe("growthParams", () => {
  it("passes no practice-first inputs: the halves left get_growth_snapshot in 0361", () => {
    expect(Object.keys(growthParams()).sort()).toEqual([
      "p_chapter_exam",
      "p_kinds",
      "p_share_campaign",
      "p_share_since",
      "p_weeks",
    ]);
  });
});
