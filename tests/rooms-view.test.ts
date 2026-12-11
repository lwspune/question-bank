/**
 * Exam rooms: the route-side pure pieces.
 * - roomErrorOf: a guard trigger's `exam_room:<key>` (migration 0289) becomes
 *   one plain line and a status; anything else is a 500.
 * - parseRoomPost / parseRoomReport / parseRoomAnswer / parseRoomAskV: request bodies.
 * - parseRoomReact / parseReactionIds: a reaction tap and a poll's id list (0298).
 * - toMessageView: what the window gets. Never the author's user id, never
 *   is_correct before the student answered; "own" and "V already replied" flags.
 */
import { describe, it, expect } from "vitest";
import { roomErrorOf } from "@/lib/rooms/errors";
import { parseRoomPost, parseRoomReport, parseRoomAnswer, parseRoomAskV, parseRoomReact } from "@/lib/rooms/validate";
import { parseReactionIds } from "@/lib/rooms/reactions";
import { toMessageView, questionLabel, embeddedName, cardTranslations, type RoomMessageRow } from "@/lib/rooms/view";
import { nextPollDelay, badgeCacheFresh, isNearEnd } from "@/lib/rooms/poll";
import { cardLangDefault } from "@/lib/rooms/lang";

describe("roomErrorOf", () => {
  it("maps each guard key to a line and a status", () => {
    expect(roomErrorOf("exam_room:too_fast")).toEqual({ status: 429, error: expect.stringMatching(/few seconds/i) });
    expect(roomErrorOf("exam_room:daily_limit")?.status).toBe(429);
    expect(roomErrorOf("exam_room:v_limit")?.status).toBe(429);
    expect(roomErrorOf("exam_room:not_member")?.status).toBe(403);
    expect(roomErrorOf("exam_room:system")?.status).toBe(400);
    expect(roomErrorOf("exam_room:reply_target")?.status).toBe(400);
    expect(roomErrorOf("exam_room:muted")?.status).toBe(403);
    expect(roomErrorOf("exam_room:closed")?.status).toBe(403);
    expect(roomErrorOf("exam_room:own_message")?.status).toBe(400);
  });
  it("finds the key inside a longer message and leaves other errors alone", () => {
    expect(roomErrorOf('ERROR: exam_room:muted (SQLSTATE P0001)')?.status).toBe(403);
    expect(roomErrorOf("connection reset")).toBeNull();
  });
  it("treats a duplicate V reply as already answered", () => {
    expect(roomErrorOf('duplicate key value violates unique constraint "exam_room_messages_one_v_reply"')?.status).toBe(409);
  });
});

describe("request bodies", () => {
  it("parses a post with an optional reply", () => {
    expect(parseRoomPost({ body: "Why 23?" })).toEqual({ ok: true, value: { body: "Why 23?", replyTo: null } });
    expect(parseRoomPost({ body: "ok", replyTo: 42 })).toEqual({ ok: true, value: { body: "ok", replyTo: 42 } });
    expect(parseRoomPost({ body: 5 }).ok).toBe(false);
    expect(parseRoomPost({ body: "ok", replyTo: -1 }).ok).toBe(false);
  });
  it("parses a report with a known reason", () => {
    expect(parseRoomReport({ messageId: 3, reason: "spam" }).ok).toBe(true);
    expect(parseRoomReport({ messageId: 3, reason: "boring" }).ok).toBe(false);
  });
  it("parses an answer and an Ask V", () => {
    expect(parseRoomAnswer({ messageId: 3, optionId: "6f1c2a52-6c0e-4b8e-9d55-5a0b2d1e7f10" }).ok).toBe(true);
    expect(parseRoomAnswer({ messageId: 3, optionId: "x" }).ok).toBe(false);
    expect(parseRoomAskV({ messageId: 9 }).ok).toBe(true);
    expect(parseRoomAskV({}).ok).toBe(false);
  });
});

describe("polling and the badge cache", () => {
  it("checks every 6 seconds while messages flow, every 20 once quiet for a minute", () => {
    expect(nextPollDelay(0)).toBe(6000);
    expect(nextPollDelay(59_000)).toBe(6000);
    expect(nextPollDelay(60_000)).toBe(20_000);
  });
  it("reuses a badge count for 10 minutes", () => {
    const t = Date.parse("2026-11-25T10:00:00Z");
    expect(badgeCacheFresh(t, t + 9 * 60_000)).toBe(true);
    expect(badgeCacheFresh(t, t + 11 * 60_000)).toBe(false);
    expect(badgeCacheFresh(null, t)).toBe(false);
  });
});

describe("toMessageView", () => {
  const row: RoomMessageRow = {
    id: 10,
    author_kind: "student",
    user_id: "u-1",
    display_name: "Priya S.",
    body: "Why take 2 away?",
    reply_to: null,
    question_id: null,
    pinned: false,
    created_at: "2026-11-25T13:08:00Z",
    system_event: null,
    image_path: null,
    image_alt: null,
  };

  it("hides the author's id and marks own messages", () => {
    const mine = toMessageView(row, { viewerId: "u-1", repliedByV: new Set(), byId: new Map() });
    expect(mine).not.toHaveProperty("user_id");
    expect(mine.own).toBe(true);
    expect(toMessageView(row, { viewerId: "u-2", repliedByV: new Set(), byId: new Map() }).own).toBe(false);
  });

  it("says whether V can still be asked", () => {
    expect(toMessageView(row, { viewerId: "u-2", repliedByV: new Set(), byId: new Map() }).canAskV).toBe(true);
    expect(toMessageView(row, { viewerId: "u-2", repliedByV: new Set([10]), byId: new Map() }).canAskV).toBe(false);
    const v = toMessageView({ ...row, id: 11, author_kind: "v", reply_to: 10 }, { viewerId: "u-2", repliedByV: new Set(), byId: new Map() });
    expect(v.canAskV).toBe(false);
  });

  it("marks a system line (0291): its event, the viewer's own, and never askable", () => {
    const line = { ...row, id: 12, author_kind: "system" as const, system_event: "answered" as const, body: "answered the daily question" };
    const mine = toMessageView(line, { viewerId: "u-1", repliedByV: new Set(), byId: new Map() });
    expect(mine).toMatchObject({ kind: "system", event: "answered", own: true, canAskV: false });
    expect(toMessageView(line, { viewerId: "u-2", repliedByV: new Set(), byId: new Map() }).own).toBe(false);
    expect(toMessageView(row, { viewerId: "u-2", repliedByV: new Set(), byId: new Map() }).event).toBeNull();
  });

  it("quotes the message it replies to, shortened", () => {
    const parent = { ...row, id: 5, display_name: "Aman", body: "Got (a). Squared both sides and took 2 away, which gives 23 in the end." };
    const v = toMessageView({ ...row, id: 11, author_kind: "v", display_name: "V", reply_to: 5 }, {
      viewerId: "u-2",
      repliedByV: new Set(),
      byId: new Map([[5, parent]]),
    });
    expect(v.replyTo?.name).toBe("Aman");
    expect(v.replyTo?.snippet.length).toBeLessThanOrEqual(61);
  });

  it("gives a team message its picture's public address and description (0295)", () => {
    const team = { ...row, id: 20, author_kind: "team" as const, user_id: null, image_path: "circles/cbse-12/abc.png", image_alt: "Chart" };
    const v = toMessageView(team, { viewerId: "u-2", repliedByV: new Set(), byId: new Map(), supabaseUrl: "https://x.supabase.co/" });
    expect(v.image).toEqual({ url: "https://x.supabase.co/storage/v1/object/public/question-images/circles/cbse-12/abc.png", alt: "Chart" });
    expect(toMessageView(row, { viewerId: "u-2", repliedByV: new Set(), byId: new Map(), supabaseUrl: "https://x.supabase.co" }).image).toBeNull();
  });

  it("never shows a picture on a student message, whatever the row says", () => {
    const odd = { ...row, image_path: "circles/cbse-12/abc.png", image_alt: "x" };
    expect(toMessageView(odd, { viewerId: "u-2", repliedByV: new Set(), byId: new Map(), supabaseUrl: "https://x.supabase.co" }).image).toBeNull();
  });

  it("carries the message's reaction counts (0298), and none when it has none", () => {
    const counts = [{ key: "like" as const, count: 2, mine: true }];
    const v = toMessageView(row, { viewerId: "u-2", repliedByV: new Set(), byId: new Map(), reactions: new Map([[10, counts]]) });
    expect(v.reactions).toEqual(counts);
    expect(toMessageView(row, { viewerId: "u-2", repliedByV: new Set(), byId: new Map() }).reactions).toEqual([]);
  });
});

describe("parseRoomReact (0298)", () => {
  it("takes one of the six words or null, nothing else", () => {
    expect(parseRoomReact({ messageId: 4, reaction: "love" })).toEqual({ ok: true, value: { messageId: 4, reaction: "love" } });
    expect(parseRoomReact({ messageId: 4, reaction: null })).toEqual({ ok: true, value: { messageId: 4, reaction: null } });
    expect(parseRoomReact({ messageId: 4, reaction: "👍" }).ok).toBe(false);
    expect(parseRoomReact({ messageId: 4, reaction: "angry" }).ok).toBe(false);
    expect(parseRoomReact({ messageId: -1, reaction: "like" }).ok).toBe(false);
  });
});

describe("reaction refusals (0298)", () => {
  it("say plainly why a reaction was refused", () => {
    expect(roomErrorOf("exam_room:react_target")).toEqual({ status: 400, error: "You can't react to that." });
    expect(roomErrorOf("exam_room:react_limit")?.status).toBe(429);
  });
});

describe("parseReactionIds (0298)", () => {
  it("reads a poll's comma list of ids, capped, and ignores junk", () => {
    expect(parseReactionIds("3,4,5")).toEqual([3, 4, 5]);
    expect(parseReactionIds("3,x,-2,4")).toEqual([3, 4]);
    expect(parseReactionIds(null)).toEqual([]);
    expect(parseReactionIds(Array.from({ length: 80 }, (_, i) => i + 1).join(","))).toHaveLength(60);
  });
});

describe("isNearEnd", () => {
  it("is true within 80 px of the bottom", () => {
    expect(isNearEnd({ scrollHeight: 2000, scrollTop: 1500, clientHeight: 450 })).toBe(true);
    expect(isNearEnd({ scrollHeight: 2000, scrollTop: 1000, clientHeight: 450 })).toBe(false);
    expect(isNearEnd({ scrollHeight: 300, scrollTop: 0, clientHeight: 450 })).toBe(true);
  });
});

describe("questionLabel", () => {
  it("names a daily question's subject, chapter and year (owner, 2026-11-28)", () => {
    expect(questionLabel({ subject: "Chemistry", chapter: "Chemical Kinetics", year: 2026 })).toBe("Chemistry · Chemical Kinetics · 2026");
  });
  it("leaves out whatever is missing", () => {
    expect(questionLabel({ subject: "Chemistry", chapter: null, year: 2026 })).toBe("Chemistry · 2026");
    expect(questionLabel({ subject: "History", chapter: "Modern India", year: null })).toBe("History · Modern India");
    expect(questionLabel({ subject: null, chapter: null, year: null })).toBeNull();
  });
});

describe("embeddedName", () => {
  it("reads a joined name whether PostgREST gives an object or an array", () => {
    expect(embeddedName({ name: "Chemistry" })).toBe("Chemistry");
    expect(embeddedName([{ name: "Chemical Kinetics" }])).toBe("Chemical Kinetics");
    expect(embeddedName(null)).toBeNull();
    expect(embeddedName([])).toBeNull();
  });
});

describe("cardTranslations (2026-12-11: the circle card follows the language switch)", () => {
  const qRows = [{ lang: "hi", text: "प्रश्न", context: null, solution: "हल" }];
  const oRows = [
    { label: "A", option_translations: [{ lang: "hi", text: "क" }] },
    { label: "B", option_translations: [{ lang: "hi", text: "ख" }] },
  ];

  it("is undefined for an English-only question, so its card is unchanged", () => {
    expect(cardTranslations([], [{ label: "A", option_translations: [] }], false)).toBeUndefined();
    expect(cardTranslations(null, null, true)).toBeUndefined();
  });

  it("carries the question and its options in the other language", () => {
    const t = cardTranslations(qRows, oRows, false);
    expect(t?.hi?.text).toBe("प्रश्न");
    expect(t?.hi?.options).toEqual({ A: "क", B: "ख" });
  });

  it("holds back the translated solution until the student answered, like the English one", () => {
    expect(cardTranslations(qRows, oRows, false)?.hi).not.toHaveProperty("solution");
    expect(cardTranslations(qRows, oRows, true)?.hi?.solution).toBe("हल");
  });
});

describe("cardLangDefault: where a circle card starts before the student chooses", () => {
  it("is the exam's own default (UP Board opens in Hindi), else null for the language rule", () => {
    expect(cardLangDefault("up-board-12")).toBe("hi");
    expect(cardLangDefault("mpsc-group-b-c")).toBeNull();
    expect(cardLangDefault("not-an-exam")).toBeNull();
  });
});
