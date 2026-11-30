/**
 * Three circle questions a day (owner, 2026-11-30: a CBSE 12 student asked
 * "better 3 question per day", another "Next ques", and two of the day's five
 * answerers went back to answer older ones). Pure core:
 *
 * - slotStart: the start of the current posting slot, 07:00 / 13:00 / 19:00
 *   IST; before 07:00 it is the previous evening's. A late cron run still lands
 *   in its own slot.
 * - orderCandidates: Most Asked first, then the rest; within each, questions
 *   that already have answer data first, so the card can say how many got it
 *   right.
 * - roomPct / roomPctLine: "n% students got this right", from every answer to
 *   the question anywhere, from ROOM_PCT_MIN answers. No option is named and no
 *   count shown: the student reads it as how hard the question is.
 * - keepInsights: a poll's pinned question keeps the lines the page load read.
 */
import { describe, it, expect } from "vitest";
import { slotStart, DAILY_SLOTS_IST } from "@/lib/rooms/slots";
import { orderCandidates } from "@/lib/rooms/daily";
import { roomPct, roomPctLine, ROOM_PCT_MIN } from "@/lib/rooms/pctLine";
import { keepInsights, type RoomMessageView, type RoomQuestionView } from "@/lib/rooms/view";

// 2026-11-30 HH:MM IST as a Date (IST = UTC+05:30).
const ist = (day: number, hh: number, mm = 0) => new Date(Date.UTC(2026, 10, day, hh, mm) - 330 * 60_000);

describe("slotStart", () => {
  it("has three slots: 07:00, 13:00 and 19:00 IST", () => {
    expect(DAILY_SLOTS_IST).toEqual([7, 13, 19]);
  });

  it("is the slot just started at each slot time", () => {
    expect(slotStart(ist(30, 7))).toEqual(ist(30, 7));
    expect(slotStart(ist(30, 13))).toEqual(ist(30, 13));
    expect(slotStart(ist(30, 19))).toEqual(ist(30, 19));
  });

  it("is the slot still running between slots, so a late cron run stays in its own slot", () => {
    expect(slotStart(ist(30, 8, 1))).toEqual(ist(30, 7));
    expect(slotStart(ist(30, 12, 59))).toEqual(ist(30, 7));
    expect(slotStart(ist(30, 14, 30))).toEqual(ist(30, 13));
    expect(slotStart(ist(30, 23, 59))).toEqual(ist(30, 19));
  });

  it("before 07:00 IST is the previous evening's slot, across a UTC day boundary too", () => {
    expect(slotStart(ist(30, 6, 59))).toEqual(ist(29, 19));
    expect(slotStart(ist(30, 0, 10))).toEqual(ist(29, 19));
    // "31 Nov" rolls over to 1 Dec: 1 Dec 03:00 IST is still 30 Nov in UTC.
    expect(slotStart(ist(31, 3))).toEqual(ist(30, 19));
  });
});

describe("orderCandidates", () => {
  it("keeps Most Asked first and puts questions with answer data first within each group", () => {
    const out = orderCandidates(["m1", "m2", "m3"], ["r1", "r2", "r3"], new Set(["m3", "r2"]));
    expect(out).toEqual(["m3", "m1", "m2", "r2", "r1", "r3"]);
  });

  it("drops a question listed in both groups from the second", () => {
    expect(orderCandidates(["a", "b"], ["b", "c"], new Set())).toEqual(["a", "b", "c"]);
  });

  it("keeps the given order when no question has data", () => {
    expect(orderCandidates(["a", "b"], ["c"], new Set())).toEqual(["a", "b", "c"]);
  });
});

describe("roomPct", () => {
  // The tally is every answer to the question anywhere (owner, 2026-11-30):
  // mocks, the bank, /board, drill, V, the daily quiz, classroom tests and
  // circles, pooled in Postgres (question_answer_tally, 0304).
  it("shows nothing below the minimum and from the minimum on", () => {
    expect(ROOM_PCT_MIN).toBe(5);
    expect(roomPct({ answered: 4, correct: 4 })).toBeNull();
    expect(roomPct({ answered: 5, correct: 3 })).toEqual({ n: 5, pct: 60 });
  });

  it("rounds to a whole percent and allows 0% and 100%", () => {
    expect(roomPct({ answered: 48, correct: 16 })).toEqual({ n: 48, pct: 33 });
    expect(roomPct({ answered: 6, correct: 0 })).toEqual({ n: 6, pct: 0 });
    expect(roomPct({ answered: 7, correct: 7 })).toEqual({ n: 7, pct: 100 });
    expect(roomPct({ answered: 3, correct: 2 })).toBeNull();
  });
});

describe("roomPctLine", () => {
  it("says the share only (owner: the count is not needed) and names no option", () => {
    expect(roomPctLine({ n: 48, pct: 33 })).toBe("33% students got this right");
    expect(roomPctLine({ n: 5, pct: 100 })).toBe("100% students got this right");
  });
});

describe("keepInsights", () => {
  // A poll re-reads the pinned question without the two lines (they are read
  // on the page load and on the answer only), so the window keeps them.
  const pin = (id: number, answered: RoomQuestionView["answered"]): RoomMessageView => ({
    id,
    kind: "team",
    event: null,
    name: "PYQ Vault team",
    body: "Today's question.",
    at: "2026-11-30T07:30:00Z",
    own: false,
    pinned: true,
    replyTo: null,
    canAskV: false,
    question: { id: "q", label: null, text: "Q", context: null, options: [], answered },
    image: null,
    reactions: [],
  });
  const base = { optionId: "o1", correct: true, correctOptionId: "o1", solution: null };

  it("copies the lines onto the polled pin when it is the same message and has none", () => {
    const prev = pin(1, { ...base, pct: "60% students got this right", repeat: null });
    const next = pin(1, { ...base });
    expect(keepInsights(prev, next)?.question?.answered).toMatchObject({ pct: "60% students got this right", repeat: null });
  });

  it("takes the polled pin as it is when it is a new message, carries lines, or is unanswered", () => {
    const prev = pin(1, { ...base, pct: "60% students got this right", repeat: null });
    expect(keepInsights(prev, pin(2, { ...base }))?.question?.answered?.pct).toBeUndefined();
    expect(keepInsights(prev, pin(1, { ...base, pct: "70% students got this right", repeat: null }))?.question?.answered?.pct).toBe(
      "70% students got this right"
    );
    expect(keepInsights(prev, pin(1, null))?.question?.answered).toBeNull();
    expect(keepInsights(prev, null)).toBeNull();
    expect(keepInsights(null, pin(1, { ...base }))?.id).toBe(1);
  });
});
