import { describe, expect, it } from "vitest";
import {
  MEMORY_SAID_CHARS,
  MEMORY_SESSIONS,
  chatMemory,
  chatMemoryLine,
  isTemplateMessage,
  type ChatMemoryRow,
} from "@/lib/chat/chatMemory";

const NOW = new Date("2026-12-26T10:00:00Z"); // Sat 26 Dec, 15:30 IST

function row(over: Partial<ChatMemoryRow> = {}): ChatMemoryRow {
  return {
    conversationId: "c1",
    at: "2026-12-22T09:00:00Z",
    page: "/notes/nda-maths/vectors",
    message: "how to find angle between two vectors",
    asked: false,
    chapter: null,
    understood: null,
    feedback: null,
    ...over,
  };
}

describe("isTemplateMessage", () => {
  it("knows the button messages, so they are counted, never quoted", () => {
    for (const m of [
      "Explain this question.",
      "I picked (C). Explain this question.",
      "Give me a hint.",
      "Write it for the board.",
      "I didn't understand. Please explain it more simply.",
    ]) {
      expect(isTemplateMessage(m)).toBe(true);
    }
    expect(isTemplateMessage("why is option B wrong")).toBe(false);
  });
});

describe("chatMemory", () => {
  it("groups by conversation, newest first, and leaves out the chat in progress", () => {
    const sessions = chatMemory(
      [
        row({ conversationId: "old", at: "2026-12-19T09:00:00Z", message: "make me a plan for april" }),
        row({ conversationId: "mid", at: "2026-12-22T09:00:00Z" }),
        row({ conversationId: "now", at: "2026-12-26T09:50:00Z", message: "hello again" }),
      ],
      { currentConversationId: "now", now: NOW }
    );
    expect(sessions.map((s) => s.said[0])).toEqual(["how to find angle between two vectors", "make me a plan for april"]);
  });

  it(`keeps at most ${MEMORY_SESSIONS} earlier chats`, () => {
    const rows = ["a", "b", "c", "d", "e"].map((id, i) =>
      row({ conversationId: id, at: `2026-12-${String(15 + i).padStart(2, "0")}T09:00:00Z`, message: `msg ${id}` })
    );
    const sessions = chatMemory(rows, { currentConversationId: null, now: NOW });
    expect(sessions.map((s) => s.said[0])).toEqual(["msg e", "msg d", "msg c"]);
  });

  it("drops chats older than 30 days", () => {
    const sessions = chatMemory([row({ at: "2026-11-20T09:00:00Z" })], { currentConversationId: null, now: NOW });
    expect(sessions).toEqual([]);
  });

  it("quotes their first two typed messages, in order, clipped", () => {
    const long = "x".repeat(MEMORY_SAID_CHARS + 50);
    const sessions = chatMemory(
      [
        row({ at: "2026-12-22T09:00:00Z", message: "first one" }),
        row({ at: "2026-12-22T09:01:00Z", message: long }),
        row({ at: "2026-12-22T09:02:00Z", message: "third one" }),
      ],
      { currentConversationId: null, now: NOW }
    );
    expect(sessions[0].said[0]).toBe("first one");
    expect(sessions[0].said[1].length).toBe(MEMORY_SAID_CHARS);
    expect(sessions[0].said[1].endsWith("…")).toBe(true);
    expect(sessions[0].said).toHaveLength(2);
  });

  it("counts questions they tapped Ask V on by chapter, without quoting the button text", () => {
    const sessions = chatMemory(
      [
        row({ asked: true, chapter: "Vectors", message: "Explain this question." }),
        row({ asked: true, chapter: "Vectors", message: "I picked (B). Explain this question.", at: "2026-12-22T09:05:00Z" }),
        row({ asked: true, chapter: "Probability", message: "Give me a hint.", at: "2026-12-22T09:06:00Z" }),
        row({ asked: true, chapter: null, message: "Explain this question.", at: "2026-12-22T09:07:00Z" }),
      ],
      { currentConversationId: null, now: NOW }
    );
    expect(sessions[0].said).toEqual([]);
    expect(sessions[0].askedChapters).toEqual([
      { chapter: "Vectors", count: 2 },
      { chapter: "Probability", count: 1 },
    ]);
    expect(sessions[0].askedOther).toBe(1);
  });

  it("quotes a typed follow-up about a tapped question", () => {
    const sessions = chatMemory([row({ asked: true, chapter: "Vectors", message: "why not option B?" })], {
      currentConversationId: null,
      now: NOW,
    });
    expect(sessions[0].said).toEqual(["why not option B?"]);
    expect(sessions[0].askedChapters).toEqual([{ chapter: "Vectors", count: 1 }]);
  });

  it("marks a chat where they said they did not understand (button, thumbs down or the card)", () => {
    for (const over of [
      { understood: false },
      { feedback: -1 },
      { message: "I didn't understand. Please explain it more simply." },
    ] as Partial<ChatMemoryRow>[]) {
      const [s] = chatMemory([row(), row({ ...over, at: "2026-12-22T09:03:00Z" })], { currentConversationId: null, now: NOW });
      expect(s.notUnderstood).toBe(true);
    }
    const [plain] = chatMemory([row({ understood: true, feedback: 1 })], { currentConversationId: null, now: NOW });
    expect(plain.notUnderstood).toBe(false);
  });

  it("takes the day (India time) and the page of the chat's first message", () => {
    const [s] = chatMemory(
      [
        row({ at: "2026-12-22T19:00:00Z", page: null }), // 00:30 IST on the 23rd
        row({ at: "2026-12-22T19:05:00Z", page: "/mock" }),
      ],
      { currentConversationId: null, now: NOW }
    );
    expect(s.day).toBe("2026-12-23");
    expect(s.page).toBe("/mock");
  });

  it("groups rows with no conversation id by India day", () => {
    const sessions = chatMemory(
      [
        row({ conversationId: null, at: "2026-12-20T09:00:00Z", message: "one" }),
        row({ conversationId: null, at: "2026-12-20T10:00:00Z", message: "two" }),
        row({ conversationId: null, at: "2026-12-21T09:00:00Z", message: "three" }),
      ],
      { currentConversationId: null, now: NOW }
    );
    expect(sessions.map((s) => s.said)).toEqual([["three"], ["one", "two"]]);
  });

  it("skips a chat with nothing to say about it", () => {
    const sessions = chatMemory([row({ message: "Explain this question.", asked: false })], {
      currentConversationId: null,
      now: NOW,
    });
    expect(sessions).toEqual([]);
  });
});

describe("chatMemoryLine", () => {
  it("writes the day, the page, their words, the questions and the not-understood mark", () => {
    const line = chatMemoryLine({
      day: "2026-12-22",
      page: "/notes/nda-maths/vectors",
      said: ["how to find angle between two vectors"],
      askedChapters: [
        { chapter: "Vectors", count: 3 },
        { chapter: "Probability", count: 1 },
      ],
      askedOther: 0,
      notUnderstood: true,
    });
    expect(line).toBe(
      'Earlier chat, Tue 22 Dec, on /notes/nda-maths/vectors: they wrote "how to find angle between two vectors"; asked about 3 Vectors questions and 1 Probability question; said they did not understand a reply.'
    );
  });

  it("names other questions without a chapter, and leaves out what is empty", () => {
    expect(
      chatMemoryLine({ day: "2026-12-19", page: null, said: [], askedChapters: [], askedOther: 2, notUnderstood: false })
    ).toBe("Earlier chat, Sat 19 Dec: asked about 2 questions.");
  });

  it("keeps their quotes clean: no double quotes, no dashes, one line", () => {
    const line = chatMemoryLine({
      day: "2026-12-19",
      page: null,
      said: ['he said "do this" — now\nwhat'],
      askedChapters: [],
      askedOther: 0,
      notUnderstood: false,
    });
    expect(line).toBe("Earlier chat, Sat 19 Dec: they wrote \"he said 'do this', now what\".");
  });
});
