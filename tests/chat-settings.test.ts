/**
 * V's settings as /dashboard/chat edits them (migration 0158): the AI switch,
 * messages per hour per person, and AI answers per day for the whole site.
 */
import { describe, it, expect } from "vitest";
import {
  DEFAULT_CHAT_SETTINGS,
  parseChatSettingsInput,
  personBucket,
  istDayStart,
} from "@/lib/chat/settings";

describe("parseChatSettingsInput", () => {
  it("accepts a valid set", () => {
    expect(parseChatSettingsInput({ aiEnabled: true, explainEnabled: false, planEnabled: true, progressEnabled: false, followUpFree: true, tryFirst: true, askFirst: true, rememberSlip: true, photoEnabled: true, noticedCard: true, askHowCard: true, checkAsItGoes: true, stepByStep: true, featurePreviews: true, studentBrief: "split", comeBack: "off", basicsCheck: true, knowsScreen: true, studyLesson: true, perPersonPerHour: 20, premiumPerPersonPerHour: 60, aiAnswersPerDay: 500 })).toEqual({
      ok: true,
      settings: { aiEnabled: true, explainEnabled: false, planEnabled: true, progressEnabled: false, followUpFree: true, tryFirst: true, askFirst: true, rememberSlip: true, photoEnabled: true, noticedCard: true, askHowCard: true, checkAsItGoes: true, stepByStep: true, featurePreviews: true, studentBrief: "split", comeBack: "off", basicsCheck: true, knowsScreen: true, studyLesson: true, perPersonPerHour: 20, premiumPerPersonPerHour: 60, aiAnswersPerDay: 500 },
    });
  });

  // 2026-10-19 (migration 0168): "Ask V about this question" has its own switch, off until the owner turns it on.
  it("refuses a missing explanations switch, and starts with explanations off", () => {
    expect(parseChatSettingsInput({ aiEnabled: true, perPersonPerHour: 20, aiAnswersPerDay: 500 }).ok).toBe(false);
    expect(DEFAULT_CHAT_SETTINGS.explainEnabled).toBe(false);
  });

  // 2026-10-19 (migration 0170): V's week plan has its own switch too, off until the owner turns it on.
  it("refuses a missing week-plan switch, and starts with plans off", () => {
    expect(parseChatSettingsInput({ aiEnabled: true, explainEnabled: false, perPersonPerHour: 20, aiAnswersPerDay: 500 }).ok).toBe(false);
    expect(DEFAULT_CHAT_SETTINGS.planEnabled).toBe(false);
  });

  // 2026-10-27 (migration 0191): the progress card has its own switch, ON from the start: it makes no AI call.
  it("refuses a missing progress switch, and starts with the progress card on", () => {
    expect(parseChatSettingsInput({ aiEnabled: true, explainEnabled: false, planEnabled: false, perPersonPerHour: 20, aiAnswersPerDay: 500 }).ok).toBe(false);
    expect(DEFAULT_CHAT_SETTINGS.progressEnabled).toBe(true);
  });

  // 2026-11-10 (migration 0250): the free follow-up after an explanation has its own switch, off until the owner turns it on.
  it("refuses a missing follow-up switch, and starts with free follow-ups off", () => {
    expect(
      parseChatSettingsInput({ aiEnabled: true, explainEnabled: true, planEnabled: false, progressEnabled: true, perPersonPerHour: 15, premiumPerPersonPerHour: 50, aiAnswersPerDay: 300 }).ok
    ).toBe(false);
    expect(DEFAULT_CHAT_SETTINGS.followUpFree).toBe(false);
  });

  // 2026-12-15 (migration 0353): "Try it first" before an Ask V explanation has its own switch, off until the owner turns it on.
  it("refuses a missing try-first switch, and starts with the offer off", () => {
    expect(
      parseChatSettingsInput({ aiEnabled: true, explainEnabled: true, planEnabled: false, progressEnabled: true, followUpFree: false, perPersonPerHour: 15, premiumPerPersonPerHour: 50, aiAnswersPerDay: 300 }).ok
    ).toBe(false);
    expect(DEFAULT_CHAT_SETTINGS.tryFirst).toBe(false);
  });

  // 2026-12-15 (migration 0354): "How did you get it?" after a wrong pick has its own switch, off until the owner turns it on.
  it("refuses a missing ask-first switch, and starts with the question off", () => {
    expect(
      parseChatSettingsInput({ aiEnabled: true, explainEnabled: true, planEnabled: false, progressEnabled: true, followUpFree: false, tryFirst: false, perPersonPerHour: 15, premiumPerPersonPerHour: 50, aiAnswersPerDay: 300 }).ok
    ).toBe(false);
    expect(DEFAULT_CHAT_SETTINGS.askFirst).toBe(false);
  });

  // 2026-12-15 (migration 0355): V remembers the slip has its own switch too, off until the owner turns it on.
  it("refuses a missing remember-slip switch, and starts with it off", () => {
    expect(
      parseChatSettingsInput({ aiEnabled: true, explainEnabled: true, planEnabled: false, progressEnabled: true, followUpFree: false, tryFirst: false, askFirst: true, perPersonPerHour: 15, premiumPerPersonPerHour: 50, aiAnswersPerDay: 300 }).ok
    ).toBe(false);
    expect(DEFAULT_CHAT_SETTINGS.rememberSlip).toBe(false);
  });

  // 2026-12-21 (migration 0364): photo questions have their own switch, off until the owner turns it on.
  it("refuses a missing photo switch, and starts with photos off", () => {
    expect(
      parseChatSettingsInput({ aiEnabled: true, explainEnabled: true, planEnabled: false, progressEnabled: true, followUpFree: false, tryFirst: false, askFirst: true, rememberSlip: false, perPersonPerHour: 15, premiumPerPersonPerHour: 50, aiAnswersPerDay: 300 }).ok
    ).toBe(false);
    expect(DEFAULT_CHAT_SETTINGS.photoEnabled).toBe(false);
  });

  // 2026-12-22 (migration 0367): the "What V noticed about you" card on Home has its own switch, off until the owner turns it on.
  it("refuses a missing noticed-card switch, and starts with the card off", () => {
    expect(
      parseChatSettingsInput({ aiEnabled: true, explainEnabled: true, planEnabled: false, progressEnabled: true, followUpFree: false, tryFirst: false, askFirst: true, rememberSlip: false, photoEnabled: false, perPersonPerHour: 15, premiumPerPersonPerHour: 50, aiAnswersPerDay: 300 }).ok
    ).toBe(false);
    expect(DEFAULT_CHAT_SETTINGS.noticedCard).toBe(false);
  });

  // 2026-12-23 (migration 0371): "How did you get it?" on the card has its own switch, off until the owner turns it on.
  it("refuses a missing ask-how card switch, and starts with the line off", () => {
    expect(
      parseChatSettingsInput({ aiEnabled: true, explainEnabled: true, planEnabled: false, progressEnabled: true, followUpFree: false, tryFirst: false, askFirst: true, rememberSlip: false, photoEnabled: false, noticedCard: false, perPersonPerHour: 15, premiumPerPersonPerHour: 50, aiAnswersPerDay: 300 }).ok
    ).toBe(false);
    expect(DEFAULT_CHAT_SETTINGS.askHowCard).toBe(false);
  });

  // 2026-12-23 (migration 0373): V's check inside an explanation has its own switch, off until the owner turns it on.
  it("refuses a missing check-as-it-goes switch, and starts with checks off", () => {
    expect(
      parseChatSettingsInput({ aiEnabled: true, explainEnabled: true, planEnabled: false, progressEnabled: true, followUpFree: false, tryFirst: false, askFirst: true, rememberSlip: false, photoEnabled: false, noticedCard: false, askHowCard: false, perPersonPerHour: 15, premiumPerPersonPerHour: 50, aiAnswersPerDay: 300 }).ok
    ).toBe(false);
    expect(DEFAULT_CHAT_SETTINGS.checkAsItGoes).toBe(false);
    expect(DEFAULT_CHAT_SETTINGS.stepByStep).toBe(false);
    // The five later feature previews (0383) start off too.
    expect(DEFAULT_CHAT_SETTINGS.featurePreviews).toBe(false);
  });

  // 2026-12-26 (migration 0383): the five later feature previews have their own switch.
  it("refuses a missing feature-previews switch", () => {
    const r = parseChatSettingsInput({ aiEnabled: true, explainEnabled: true, planEnabled: false, progressEnabled: true, followUpFree: false, tryFirst: false, askFirst: false, rememberSlip: false, photoEnabled: false, noticedCard: false, askHowCard: false, checkAsItGoes: false, stepByStep: false, studentBrief: "off", comeBack: "off", basicsCheck: true, knowsScreen: true, studyLesson: true, perPersonPerHour: 15, premiumPerPersonPerHour: 50, aiAnswersPerDay: 300 });
    expect(r).toEqual({ ok: false, message: "Missing the feature previews switch" });
  });

  // 2026-12-26 (migration 0381): V's student brief is off, half of students (split) or everyone (on); off to start.
  it("takes the student brief as off, split or on, refuses anything else, and starts off", () => {
    const base = { aiEnabled: true, explainEnabled: true, planEnabled: false, progressEnabled: true, followUpFree: false, tryFirst: false, askFirst: false, rememberSlip: false, photoEnabled: false, noticedCard: false, askHowCard: false, checkAsItGoes: false, stepByStep: false, featurePreviews: false, comeBack: "off", basicsCheck: true, knowsScreen: true, studyLesson: true, perPersonPerHour: 15, premiumPerPersonPerHour: 50, aiAnswersPerDay: 300 };
    for (const mode of ["off", "split", "on"] as const) {
      const r = parseChatSettingsInput({ ...base, studentBrief: mode });
      expect(r.ok && r.settings.studentBrief).toBe(mode);
    }
    expect(parseChatSettingsInput({ ...base, studentBrief: "half" }).ok).toBe(false);
    expect(parseChatSettingsInput(base).ok).toBe(false);
    expect(DEFAULT_CHAT_SETTINGS.studentBrief).toBe("off");
  });

  // 2026-12-26 (migration 0385): V comes back is off, half of students (split) or everyone (on); off to start.
  it("takes V comes back as off, split or on, refuses anything else, and starts off", () => {
    const base = { aiEnabled: true, explainEnabled: true, planEnabled: false, progressEnabled: true, followUpFree: false, tryFirst: false, askFirst: false, rememberSlip: false, photoEnabled: false, noticedCard: false, askHowCard: false, checkAsItGoes: false, stepByStep: false, featurePreviews: false, studentBrief: "off", basicsCheck: true, knowsScreen: true, studyLesson: true, perPersonPerHour: 15, premiumPerPersonPerHour: 50, aiAnswersPerDay: 300 };
    for (const mode of ["off", "split", "on"] as const) {
      const r = parseChatSettingsInput({ ...base, comeBack: mode });
      expect(r.ok && r.settings.comeBack).toBe(mode);
    }
    expect(parseChatSettingsInput({ ...base, comeBack: "half" })).toEqual({ ok: false, message: "V comes back must be off, split or on" });
    expect(parseChatSettingsInput(base).ok).toBe(false);
    expect(DEFAULT_CHAT_SETTINGS.comeBack).toBe("off");
  });

  // 2026-12-31 (migration 0400): V knows what is on the screen, off until the owner turns it on.
  it("refuses a missing knows-the-screen switch, and starts with it off", () => {
    const { knowsScreen, ...rest } = { ...DEFAULT_CHAT_SETTINGS };
    expect(knowsScreen).toBe(false);
    expect(parseChatSettingsInput(rest)).toEqual({ ok: false, message: "Missing the knows-the-screen switch" });
  });

  // 2026-12-31 (migration 0401): Study with V, off until the owner turns it on.
  it("refuses a missing Study with V switch, and starts with it off", () => {
    const { studyLesson, ...rest } = { ...DEFAULT_CHAT_SETTINGS };
    expect(studyLesson).toBe(false);
    expect(parseChatSettingsInput(rest)).toEqual({ ok: false, message: "Missing the Study with V switch" });
  });

  // 2026-12-30 (migration 0398): V's basics check has its own switch, off until the owner turns it on.
  it("refuses a missing check-basics switch, and starts with it off", () => {
    const { basicsCheck, ...rest } = { ...DEFAULT_CHAT_SETTINGS };
    expect(basicsCheck).toBe(false);
    expect(parseChatSettingsInput(rest)).toEqual({ ok: false, message: "Missing the check-basics switch" });
  });

  it("refuses a missing switch", () => {
    expect(parseChatSettingsInput({ perPersonPerHour: 20, aiAnswersPerDay: 500 }).ok).toBe(false);
  });

  it("refuses an hourly limit under 1 or over 200", () => {
    expect(parseChatSettingsInput({ aiEnabled: true, perPersonPerHour: 0, aiAnswersPerDay: 500 }).ok).toBe(false);
    expect(parseChatSettingsInput({ aiEnabled: true, perPersonPerHour: 201, aiAnswersPerDay: 500 }).ok).toBe(false);
  });

  it("refuses a daily cap under 0 or over 5000, and a fraction", () => {
    expect(parseChatSettingsInput({ aiEnabled: true, perPersonPerHour: 15, aiAnswersPerDay: -1 }).ok).toBe(false);
    expect(parseChatSettingsInput({ aiEnabled: true, perPersonPerHour: 15, aiAnswersPerDay: 5001 }).ok).toBe(false);
    expect(parseChatSettingsInput({ aiEnabled: true, perPersonPerHour: 15.5, aiAnswersPerDay: 300 }).ok).toBe(false);
  });

  it("accepts a daily cap of 0 (AI on, but no answers today)", () => {
    expect(parseChatSettingsInput({ aiEnabled: true, explainEnabled: true, planEnabled: false, progressEnabled: true, followUpFree: false, tryFirst: false, askFirst: false, rememberSlip: false, photoEnabled: false, noticedCard: false, askHowCard: false, checkAsItGoes: false, stepByStep: false, featurePreviews: false, studentBrief: "off", comeBack: "off", basicsCheck: true, knowsScreen: true, studyLesson: true, perPersonPerHour: 15, premiumPerPersonPerHour: 50, aiAnswersPerDay: 0 }).ok).toBe(true);
  });
});

describe("the Premium hourly limit (2026-11-07)", () => {
  const base = { aiEnabled: true, explainEnabled: true, planEnabled: true, progressEnabled: true, followUpFree: false, tryFirst: false, askFirst: false, rememberSlip: false, photoEnabled: false, noticedCard: false, askHowCard: false, checkAsItGoes: false, stepByStep: false, featurePreviews: false, studentBrief: "off", comeBack: "off", basicsCheck: true, knowsScreen: true, studyLesson: true, perPersonPerHour: 5, aiAnswersPerDay: 300 };
  it("is required, a whole number from 1 to 500", () => {
    expect(parseChatSettingsInput(base).ok).toBe(false);
    expect(parseChatSettingsInput({ ...base, premiumPerPersonPerHour: 501 }).ok).toBe(false);
    expect(parseChatSettingsInput({ ...base, premiumPerPersonPerHour: 12.5 }).ok).toBe(false);
    expect(parseChatSettingsInput({ ...base, premiumPerPersonPerHour: 500 }).ok).toBe(true);
  });
  it("may not be below the free limit", () => {
    expect(parseChatSettingsInput({ ...base, premiumPerPersonPerHour: 4 }).ok).toBe(false);
    expect(parseChatSettingsInput({ ...base, premiumPerPersonPerHour: 5 }).ok).toBe(true);
  });
});

describe("defaults", () => {
  it("ship with the AI, explanations, plans, free follow-ups and the try-first and ask-first offers off, the progress card on, 15 an hour, 300 a day", () => {
    expect(DEFAULT_CHAT_SETTINGS).toEqual({ aiEnabled: false, explainEnabled: false, planEnabled: false, progressEnabled: true, followUpFree: false, tryFirst: false, askFirst: false, rememberSlip: false, photoEnabled: false, noticedCard: false, askHowCard: false, checkAsItGoes: false, stepByStep: false, featurePreviews: false, studentBrief: "off", comeBack: "off", basicsCheck: false, knowsScreen: false, studyLesson: false, perPersonPerHour: 15, premiumPerPersonPerHour: 50, aiAnswersPerDay: 300 });
  });
});

describe("personBucket", () => {
  it("counts a signed-in student by account, so one Wi-Fi is not one person", () => {
    expect(personBucket({ userId: "u1", ip: "1.2.3.4" })).toBe("chat-typed:user:u1");
  });

  it("counts a signed-out visitor by connection", () => {
    expect(personBucket({ userId: null, ip: "1.2.3.4" })).toBe("chat-typed:anon:1.2.3.4");
  });
});

describe("istDayStart", () => {
  it("is midnight in India, written in UTC", () => {
    // 2026-10-15 17:10 IST = 11:40 UTC -> the day began 2026-10-14 18:30 UTC.
    expect(istDayStart(new Date("2026-10-15T11:40:00Z")).toISOString()).toBe("2026-10-14T18:30:00.000Z");
  });

  it("rolls over at 00:00 IST, not at 00:00 UTC", () => {
    // 2026-10-15 00:10 IST = 2026-10-14 18:40 UTC.
    expect(istDayStart(new Date("2026-10-14T18:40:00Z")).toISOString()).toBe("2026-10-14T18:30:00.000Z");
    // 2026-10-14 23:50 IST = 18:20 UTC belongs to the day before.
    expect(istDayStart(new Date("2026-10-14T18:20:00Z")).toISOString()).toBe("2026-10-13T18:30:00.000Z");
  });
});
