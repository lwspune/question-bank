import { describe, expect, it } from "vitest";
import type { ConversationRow, HistoryTurn } from "@/lib/chat/conversation";
import type { VLesson } from "@/lib/chat/lesson";
import { lessonToReplay, withLessonMap } from "@/lib/chat/lessonReplay";

function row(over: Partial<ConversationRow>): ConversationRow {
  return {
    id: "r",
    eventType: "typed_question",
    questionId: null,
    createdAt: "2026-12-24T07:00:00Z",
    message: "hi",
    reply: "hello",
    replySource: "ai",
    replyLinks: [],
    feedback: null,
    conversationId: "c",
    pagePath: "/learn",
    signedIn: true,
    toolCalls: null,
    ...over,
  };
}
const overview = (input: Record<string, unknown>) => [{ name: "chapter_overview", input }];

describe("lessonToReplay", () => {
  it("picks the newest reply that opened a chapter, with its page", () => {
    const rows = [
      row({ id: "a", createdAt: "2026-12-24T07:00:00Z", toolCalls: overview({ chapter: "vectors", exam: "NDA" }) }),
      row({ id: "b", createdAt: "2026-12-24T07:05:00Z", toolCalls: overview({ chapter: "the living world", exam: "NEET" }), pagePath: "/me" }),
      row({ id: "c", createdAt: "2026-12-24T07:06:00Z", toolCalls: [{ name: "search_questions", input: {} }] }),
    ];
    expect(lessonToReplay(rows)).toEqual({ rowId: "b", input: { chapter: "the living world", exam: "NEET" }, pagePath: "/me" });
  });

  it("skips a call for one part, which never drew the map", () => {
    const rows = [
      row({ id: "a", createdAt: "2026-12-24T07:00:00Z", toolCalls: overview({ chapter: "vectors" }) }),
      row({ id: "b", createdAt: "2026-12-24T07:05:00Z", toolCalls: overview({ chapter: "vectors", part: 3 }) }),
    ];
    expect(lessonToReplay(rows)?.rowId).toBe("a");
  });

  it("is null when no reply opened a chapter, or the call had no chapter", () => {
    expect(lessonToReplay([row({ toolCalls: null })])).toBeNull();
    expect(lessonToReplay([row({ toolCalls: overview({}) })])).toBeNull();
    expect(lessonToReplay([row({ replySource: "fallback", toolCalls: overview({ chapter: "vectors" }) })])).toBeNull();
  });
});

describe("withLessonMap", () => {
  const lesson = {
    kind: "learn",
    exam: "NEET",
    chapter: "The Living World",
    notesHref: null,
    questionsHref: "/questions/neet/biology/the-living-world",
    parts: [{ n: 1, title: "Basic properties of life", href: "/learn/lesson/living-world/life", missed: 0, progress: "done" }],
    current: 1,
    order: [1],
    next: null,
    showMap: true,
    missed: 0,
    tryQuestionId: "11111111-1111-4111-8111-111111111111",
    tryOwn: true,
    tryLearn: { chapter: "living-world", concept: "life" },
  } satisfies VLesson;
  const turns: HistoryTurn[] = [
    { role: "user", text: "teach me the living world" },
    { role: "assistant", text: "Here is the chapter", id: "b" },
    { role: "user", text: "thanks" },
    { role: "assistant", text: "Any time", id: "c" },
  ];

  it("puts the map back on that reply only, without a new question to try", () => {
    const out = withLessonMap(turns, "b", lesson);
    expect(out[1]).toMatchObject({ id: "b", lesson: { showMap: true, tryQuestionId: null, tryOwn: false, tryLearn: null, parts: lesson.parts } });
    expect(out.filter((t) => "lesson" in t)).toHaveLength(1);
  });

  it("changes nothing when that reply is no longer in the history", () => {
    expect(withLessonMap(turns, "gone", lesson)).toEqual(turns);
  });
});
