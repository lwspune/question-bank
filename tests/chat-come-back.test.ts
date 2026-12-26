/**
 * V comes back (V_SPEC.md "V knows the student" step 4, owner 2026-12-26):
 * a signed-in student who asked V about a question on an earlier day gets one
 * offer to try a question like it, as a bubble above V's button and in V's
 * window. Pure rules; the facts come from v_my_comeback_facts() (0385).
 */
import { describe, it, expect } from "vitest";
import {
  COMEBACK_V_FACT,
  comeBackArm,
  comeBackBubbleDue,
  comeBackOn,
  comeBackText,
  comeBackWaiting,
  parseComeBack,
  parseComeBackAction,
  parseComeBackFacts,
  parseComeBackMode,
  parseDeviceMark,
  pickComeBack,
  type ComeBack,
  type ComeBackAsk,
  type ComeBackRow,
} from "@/lib/chat/comeBack";
import { vLauncherBadge, vLauncherLabel } from "@/lib/chat/launcher";

// 10:00 India time on 26 Dec.
const NOW = new Date("2026-12-26T04:30:00Z");
const Q1 = "11111111-1111-4111-8111-111111111111";
const Q2 = "22222222-2222-4222-8222-222222222222";
const Q3 = "33333333-3333-4333-8333-333333333333";

function ask(over: Partial<ComeBackAsk> = {}): ComeBackAsk {
  return { questionId: Q1, chapter: "Vectors", askedAt: "2026-12-25T10:00:00Z", practisedSince: false, ...over };
}
function row(over: Partial<ComeBackRow> = {}): ComeBackRow {
  return { day: "2026-12-20", questionId: Q2, chapter: "Probability", tapped: false, dismissed: false, ...over };
}

describe("who gets it", () => {
  // The sixth-to-last character: the other V and site experiments use the last five.
  const odd = "00000000-0000-4000-8000-000000100000";
  const even = "00000000-0000-4000-8000-000000200000";

  it("splits by the sixth-to-last character of the account id", () => {
    expect(comeBackArm(odd)).toBe("comeback");
    expect(comeBackArm(even)).toBe("none");
  });

  it("follows the switch: off for no one, split for the odd half, on for everyone, never signed out", () => {
    expect(comeBackOn("off", odd)).toBe(false);
    expect(comeBackOn("split", odd)).toBe(true);
    expect(comeBackOn("split", even)).toBe(false);
    expect(comeBackOn("on", even)).toBe(true);
    expect(comeBackOn("on", null)).toBe(false);
  });

  it("reads the stored switch, anything unknown as off", () => {
    expect(parseComeBackMode("split")).toBe("split");
    expect(parseComeBackMode("on")).toBe("on");
    expect(parseComeBackMode("yes")).toBe("off");
    expect(parseComeBackMode(null)).toBe("off");
  });
});

describe("which question", () => {
  it("offers the latest question they asked V about on an earlier day", () => {
    const cb = pickComeBack({ asks: [ask({ questionId: Q2, askedAt: "2026-12-22T10:00:00Z" }), ask()], rows: [], now: NOW });
    expect(cb).toEqual({ questionId: Q1, chapter: "Vectors", day: "2026-12-26", bubbleShown: false });
  });

  it("never offers a question asked today: that chat is still going", () => {
    // 09:30 India time today.
    expect(pickComeBack({ asks: [ask({ askedAt: "2026-12-26T04:00:00Z" })], rows: [], now: NOW })).toBeNull();
  });

  it("counts India days: 11 pm India time yesterday is yesterday", () => {
    expect(pickComeBack({ asks: [ask({ askedAt: "2026-12-25T17:30:00Z" })], rows: [], now: NOW })?.questionId).toBe(Q1);
  });

  it("looks back 7 days, no further", () => {
    expect(pickComeBack({ asks: [ask({ askedAt: "2026-12-19T10:00:00Z" })], rows: [], now: NOW })?.questionId).toBe(Q1);
    expect(pickComeBack({ asks: [ask({ askedAt: "2026-12-18T10:00:00Z" })], rows: [], now: NOW })).toBeNull();
  });

  it("skips a topic they have practised since: they came back on their own", () => {
    const cb = pickComeBack({
      asks: [ask({ practisedSince: true }), ask({ questionId: Q2, chapter: "Probability", askedAt: "2026-12-23T10:00:00Z" })],
      rows: [],
      now: NOW,
    });
    expect(cb?.questionId).toBe(Q2);
  });

  it("never offers the same question twice", () => {
    expect(pickComeBack({ asks: [ask()], rows: [row({ questionId: Q1, day: "2026-12-25" })], now: NOW })).toBeNull();
  });

  it("is nothing with no question asked", () => {
    expect(pickComeBack({ asks: [], rows: [], now: NOW })).toBeNull();
  });
});

describe("once a day", () => {
  it("keeps today's offer for the window, its bubble already shown", () => {
    const cb = pickComeBack({ asks: [ask({ questionId: Q3 })], rows: [row({ day: "2026-12-26", questionId: Q1, chapter: "Vectors" })], now: NOW });
    expect(cb).toEqual({ questionId: Q1, chapter: "Vectors", day: "2026-12-26", bubbleShown: true });
  });

  it("is over for the day once tapped or set aside", () => {
    expect(pickComeBack({ asks: [ask({ questionId: Q3 })], rows: [row({ day: "2026-12-26", tapped: true })], now: NOW })).toBeNull();
    expect(pickComeBack({ asks: [ask({ questionId: Q3 })], rows: [row({ day: "2026-12-26", dismissed: true })], now: NOW })).toBeNull();
  });
});

describe("stops by itself", () => {
  const ignored = [
    row({ day: "2026-12-24", questionId: Q2 }),
    row({ day: "2026-12-22", questionId: Q3, dismissed: true }),
    row({ day: "2026-12-20", questionId: "44444444-4444-4444-8444-444444444444" }),
  ];

  it("after 3 offers in a row not taken", () => {
    expect(pickComeBack({ asks: [ask()], rows: ignored, now: NOW })).toBeNull();
  });

  it("not when one of the last 3 was taken", () => {
    const rows = [ignored[0], { ...ignored[1], dismissed: false, tapped: true }, ignored[2]];
    expect(pickComeBack({ asks: [ask()], rows, now: NOW })?.questionId).toBe(Q1);
  });

  it("offers again once the last of them is 14 days old", () => {
    const old = ignored.map((r, i) => ({ ...r, day: ["2026-12-11", "2026-12-09", "2026-12-07"][i] }));
    expect(pickComeBack({ asks: [ask()], rows: old, now: NOW })?.questionId).toBe(Q1);
  });
});

describe("what V says", () => {
  const cb: ComeBack = { questionId: Q1, chapter: "Vectors", day: "2026-12-26", bubbleShown: false };

  it("names the chapter and asks; never counts days away", () => {
    const text = comeBackText(cb);
    expect(text).toBe("Last time you asked me about a Vectors question. Want to try one like it?");
    expect(text).not.toMatch(/\d+ days?|yesterday|ago/i);
  });

  it("still asks without a chapter name", () => {
    expect(comeBackText({ ...cb, chapter: null })).toBe("Last time you asked me about a question. Want to try one like it?");
  });

  it("tells V what the student may have seen", () => {
    expect(COMEBACK_V_FACT).toMatch(/try one like it/i);
  });
});

describe("the bubble and the window, on this device", () => {
  const cb: ComeBack = { questionId: Q1, chapter: "Vectors", day: "2026-12-26", bubbleShown: false };
  const base = { cb, mark: null, open: false, unread: 0, previewThisVisit: false };

  it("rises when an offer waits whose bubble has not shown", () => {
    expect(comeBackBubbleDue(base)).toBe(true);
  });

  it("waits while V is open, a reply is unread, or a feature preview showed this visit", () => {
    expect(comeBackBubbleDue({ ...base, open: true })).toBe(false);
    expect(comeBackBubbleDue({ ...base, unread: 1 })).toBe(false);
    expect(comeBackBubbleDue({ ...base, previewThisVisit: true })).toBe(false);
  });

  it("rises once: the server or this device already showed it today", () => {
    expect(comeBackBubbleDue({ ...base, cb: { ...cb, bubbleShown: true } })).toBe(false);
    expect(comeBackBubbleDue({ ...base, mark: { day: "2026-12-26", questionId: Q1, state: "shown" } })).toBe(false);
    // Yesterday's mark is not today's.
    expect(comeBackBubbleDue({ ...base, mark: { day: "2026-12-25", questionId: Q1, state: "done" } })).toBe(true);
  });

  it("waits in the window until it is tapped or set aside", () => {
    expect(comeBackWaiting(cb, null)).toBe(true);
    expect(comeBackWaiting(cb, { day: "2026-12-26", questionId: Q1, state: "shown" })).toBe(true);
    expect(comeBackWaiting(cb, { day: "2026-12-26", questionId: Q1, state: "done" })).toBe(false);
    expect(comeBackWaiting(null, null)).toBe(false);
  });

  it("reads the device mark, refusing anything else", () => {
    expect(parseDeviceMark(JSON.stringify({ day: "2026-12-26", questionId: Q1, state: "done" }))).toEqual({
      day: "2026-12-26",
      questionId: Q1,
      state: "done",
    });
    expect(parseDeviceMark("{}")).toBeNull();
    expect(parseDeviceMark("not json")).toBeNull();
    expect(parseDeviceMark(null)).toBeNull();
  });
});

describe("the database's facts", () => {
  it("reads v_my_comeback_facts() as Postgres returns it", () => {
    const facts = parseComeBackFacts({
      asks: [{ questionId: Q1, chapter: "Vectors", askedAt: "2026-12-25T10:00:00.123+00:00", practisedSince: false }],
      rows: [{ day: "2026-12-20", questionId: Q2, chapter: null, tapped: true, dismissed: false }],
    });
    expect(facts).toEqual({
      asks: [{ questionId: Q1, chapter: "Vectors", askedAt: "2026-12-25T10:00:00.123+00:00", practisedSince: false }],
      rows: [{ day: "2026-12-20", questionId: Q2, chapter: null, tapped: true, dismissed: false }],
    });
  });

  it("drops a malformed entry and refuses a malformed whole", () => {
    const facts = parseComeBackFacts({ asks: [{ questionId: "x" }, ask()], rows: [{ day: 3 }] });
    expect(facts).toEqual({ asks: [ask()], rows: [] });
    expect(parseComeBackFacts(null)).toBeNull();
    expect(parseComeBackFacts({ asks: "no" })).toBeNull();
  });

  it("orders asks by time, whatever the offset written", () => {
    const cb = pickComeBack({
      asks: [ask({ questionId: Q2, askedAt: "2026-12-25T15:00:00+05:30" }), ask({ askedAt: "2026-12-25T10:00:00+00:00" })],
      rows: [],
      now: NOW,
    });
    // 15:00 India time is 09:30 UTC: the UTC 10:00 ask is the later one.
    expect(cb?.questionId).toBe(Q1);
  });
});

describe("across the wire", () => {
  it("reads the pulse's offer back, refusing anything malformed", () => {
    const cb: ComeBack = { questionId: Q1, chapter: "Vectors", day: "2026-12-26", bubbleShown: false };
    expect(parseComeBack(JSON.parse(JSON.stringify(cb)))).toEqual(cb);
    expect(parseComeBack({ ...cb, chapter: null })).toEqual({ ...cb, chapter: null });
    expect(parseComeBack({ ...cb, questionId: "x" })).toBeNull();
    expect(parseComeBack({ ...cb, day: "26 Dec" })).toBeNull();
    expect(parseComeBack(null)).toBeNull();
  });

  it("reads a mark from the browser: a question id and one of three actions", () => {
    expect(parseComeBackAction({ questionId: Q1, action: "shown" })).toEqual({ questionId: Q1, action: "shown" });
    expect(parseComeBackAction({ questionId: Q1, action: "tap" })).toEqual({ questionId: Q1, action: "tap" });
    expect(parseComeBackAction({ questionId: Q1, action: "dismiss" })).toEqual({ questionId: Q1, action: "dismiss" });
    expect(parseComeBackAction({ questionId: Q1, action: "delete" })).toBeNull();
    expect(parseComeBackAction({ questionId: "1; drop", action: "tap" })).toBeNull();
    expect(parseComeBackAction(null)).toBeNull();
  });
});

describe("V's button while an offer waits", () => {
  const closed = { open: false, unread: 0, dayDue: false, giftDue: false };

  it("counts the offer, standing in front of the day card as one thing", () => {
    expect(vLauncherBadge({ ...closed, comeBackDue: true })).toEqual({ tone: "new", count: 1 });
    expect(vLauncherBadge({ ...closed, comeBackDue: true, dayDue: true })).toEqual({ tone: "new", count: 1 });
    expect(vLauncherBadge({ ...closed, comeBackDue: true, giftDue: true })).toEqual({ tone: "new", count: 2 });
    expect(vLauncherBadge({ ...closed, comeBackDue: true, open: true })).toBeNull();
  });

  it("says so to a screen reader, after a gift", () => {
    expect(vLauncherLabel({ ...closed, comeBackDue: true, dayDue: true })).toBe("Chat with V, V has a question for you");
    expect(vLauncherLabel({ ...closed, comeBackDue: true, giftDue: true })).toBe("Chat with V, V has a gift for you");
  });
});
