/**
 * Reactions on circle messages (migration 0298), the pure core:
 *
 * - REACTIONS: the six, stored as words, shown as emoji, each with a label a
 *   screen reader can say;
 * - tallyReactions: the database's per-message counts as the window shows
 *   them, busiest first, never who reacted;
 * - nextReaction: a tap on the reaction you already gave takes it away, any
 *   other replaces it (one per student per message);
 * - applyMyReaction: the counts after your own tap, before the server answers;
 * - reactionWindowIds / mergeReactions: a poll refreshes the counts of the
 *   last messages on screen, and leaves older ones alone;
 * - canReact: never on a grey line.
 * - reactorsByMessage: the staff page's who-reacted list (students never see it).
 */
import { describe, it, expect } from "vitest";
import {
  REACTIONS,
  REACTION_WINDOW,
  applyMyReaction,
  canReact,
  isReactionKey,
  mergeReactions,
  nextReaction,
  reactionWindowIds,
  reactorsByMessage,
  tallyReactions,
  type ReactionView,
} from "@/lib/rooms/reactions";

describe("REACTIONS", () => {
  it("are the six agreed, in order, each with a spoken label", () => {
    expect(REACTIONS.map((r) => r.emoji)).toEqual(["👍", "❤️", "😂", "😮", "🙏", "🔥"]);
    expect(new Set(REACTIONS.map((r) => r.key)).size).toBe(6);
    for (const r of REACTIONS) expect(r.label.length).toBeGreaterThan(2);
  });

  it("knows its own keys and nothing else", () => {
    expect(isReactionKey("like")).toBe(true);
    expect(isReactionKey("👍")).toBe(false);
    expect(isReactionKey("angry")).toBe(false);
    expect(isReactionKey(null)).toBe(false);
  });
});

describe("tallyReactions", () => {
  it("groups by message, busiest first, ties in the six's order", () => {
    const out = tallyReactions([
      { message_id: 5, reaction: "fire", n: 1, mine: false },
      { message_id: 5, reaction: "like", n: 1, mine: true },
      { message_id: 5, reaction: "love", n: 3, mine: false },
      { message_id: 9, reaction: "thanks", n: 2, mine: false },
    ]);
    expect(out.get(5)).toEqual([
      { key: "love", count: 3, mine: false },
      { key: "like", count: 1, mine: true },
      { key: "fire", count: 1, mine: false },
    ]);
    expect(out.get(9)).toEqual([{ key: "thanks", count: 2, mine: false }]);
  });

  it("drops a word it does not know and a zero count", () => {
    const out = tallyReactions([
      { message_id: 1, reaction: "angry", n: 4, mine: false },
      { message_id: 1, reaction: "like", n: 0, mine: false },
    ]);
    expect(out.get(1) ?? []).toEqual([]);
  });
});

describe("nextReaction", () => {
  const list: ReactionView[] = [
    { key: "like", count: 2, mine: true },
    { key: "love", count: 1, mine: false },
  ];
  it("takes your reaction away when you tap it again", () => {
    expect(nextReaction(list, "like")).toBeNull();
  });
  it("replaces it with any other", () => {
    expect(nextReaction(list, "love")).toBe("love");
    expect(nextReaction([], "fire")).toBe("fire");
  });
});

describe("applyMyReaction", () => {
  it("moves your one reaction from the old to the new", () => {
    const before: ReactionView[] = [
      { key: "like", count: 1, mine: true },
      { key: "love", count: 2, mine: false },
    ];
    expect(applyMyReaction(before, "love")).toEqual([{ key: "love", count: 3, mine: true }]);
  });

  it("removes yours and keeps the others' count", () => {
    const before: ReactionView[] = [{ key: "like", count: 3, mine: true }];
    expect(applyMyReaction(before, null)).toEqual([{ key: "like", count: 2, mine: false }]);
  });

  it("adds a new one", () => {
    expect(applyMyReaction([], "thanks")).toEqual([{ key: "thanks", count: 1, mine: true }]);
  });
});

describe("canReact", () => {
  it("is every kind but a grey line", () => {
    expect(canReact("student")).toBe(true);
    expect(canReact("team")).toBe(true);
    expect(canReact("v")).toBe(true);
    expect(canReact("system")).toBe(false);
  });
});

describe("reactionWindowIds", () => {
  it("is the last messages that can carry a reaction, at most the window", () => {
    const msgs = [
      ...Array.from({ length: REACTION_WINDOW + 5 }, (_, i) => ({ id: i + 1, kind: "student" as const })),
      { id: 999, kind: "system" as const },
    ];
    const ids = reactionWindowIds(msgs);
    expect(ids).toHaveLength(REACTION_WINDOW);
    expect(ids).not.toContain(999);
    expect(ids[ids.length - 1]).toBe(REACTION_WINDOW + 5);
    expect(ids).not.toContain(1);
  });
});

describe("mergeReactions", () => {
  const msgs = [
    { id: 1, reactions: [{ key: "like" as const, count: 1, mine: false }] },
    { id: 2, reactions: [{ key: "love" as const, count: 1, mine: false }] },
    { id: 3, reactions: [] as ReactionView[] },
  ];

  it("refreshes the polled ids, clears one nobody reacts to any more, leaves the rest", () => {
    const out = mergeReactions(msgs, [2, 3], { 3: [{ key: "fire", count: 2, mine: true }] });
    expect(out[0].reactions).toEqual(msgs[0].reactions);
    expect(out[1].reactions).toEqual([]);
    expect(out[2].reactions).toEqual([{ key: "fire", count: 2, mine: true }]);
  });

  it("returns the same array when nothing changed, so React does not redraw", () => {
    const same = mergeReactions(msgs, [1, 3], { 1: [{ key: "like", count: 1, mine: false }] });
    expect(same).toBe(msgs);
  });
});

describe("reactorsByMessage", () => {
  it("lists who gave each reaction, busiest first, with the name staff can trace", () => {
    const out = reactorsByMessage(
      [
        { message_id: 7, user_id: "u1", reaction: "like" },
        { message_id: 7, user_id: "u2", reaction: "love" },
        { message_id: 7, user_id: "u3", reaction: "love" },
        { message_id: 8, user_id: "u1", reaction: "angry" },
      ],
      (id) => (id === "u3" ? "Chetan P. (c@x.in)" : `${id}-name`)
    );
    expect(out.get(7)).toEqual([
      { key: "love", people: ["u2-name", "Chetan P. (c@x.in)"] },
      { key: "like", people: ["u1-name"] },
    ]);
    expect(out.get(8)).toBeUndefined();
  });
});
