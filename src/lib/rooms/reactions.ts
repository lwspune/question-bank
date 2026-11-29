/**
 * Reactions on circle messages (owner, 2026-11-28; migration 0298). Six,
 * stored as words and drawn as emoji here; one per student per message; the
 * window sees counts and which one is the viewer's, never who reacted.
 * Pure. Spec: tests/rooms-reactions.test.ts.
 */

export const REACTIONS = [
  { key: "like", emoji: "👍", label: "thumbs up" },
  { key: "love", emoji: "❤️", label: "heart" },
  { key: "laugh", emoji: "😂", label: "laughing" },
  { key: "wow", emoji: "😮", label: "surprised" },
  { key: "thanks", emoji: "🙏", label: "thank you" },
  { key: "fire", emoji: "🔥", label: "fire" },
] as const;

export type ReactionKey = (typeof REACTIONS)[number]["key"];
export const REACTION_KEYS = REACTIONS.map((r) => r.key) as [ReactionKey, ...ReactionKey[]];

export type ReactionView = { key: ReactionKey; count: number; mine: boolean };

/** How many of the latest messages a poll refreshes the counts of. */
export const REACTION_WINDOW = 50;
/** The most ids a poll may send (the window plus slack). */
const MAX_POLL_IDS = 60;

const ORDER = new Map<string, number>(REACTIONS.map((r, i) => [r.key, i]));
const BY_KEY = new Map<string, (typeof REACTIONS)[number]>(REACTIONS.map((r) => [r.key, r]));

export function isReactionKey(v: unknown): v is ReactionKey {
  return typeof v === "string" && ORDER.has(v);
}

export function reactionOf(key: ReactionKey): (typeof REACTIONS)[number] {
  return BY_KEY.get(key)!;
}

/** Every kind of message takes a reaction except a grey line (0291). */
export function canReact(kind: "student" | "team" | "v" | "system"): boolean {
  return kind !== "system";
}

function sorted(list: ReactionView[]): ReactionView[] {
  return list.sort((x, y) => y.count - x.count || ORDER.get(x.key)! - ORDER.get(y.key)!);
}

/** exam_room_reaction_counts' rows, by message, busiest first. */
export function tallyReactions(
  rows: readonly { message_id: number | string; reaction: string; n: number; mine: boolean }[]
): Map<number, ReactionView[]> {
  const out = new Map<number, ReactionView[]>();
  for (const r of rows) {
    if (!isReactionKey(r.reaction) || !(r.n > 0)) continue;
    const id = Number(r.message_id);
    const list = out.get(id) ?? [];
    list.push({ key: r.reaction, count: r.n, mine: !!r.mine });
    out.set(id, list);
  }
  for (const [id, list] of out) out.set(id, sorted(list));
  return out;
}

/** What a tap on `tapped` sets: your own one again takes it away. */
export function nextReaction(list: readonly ReactionView[], tapped: ReactionKey): ReactionKey | null {
  return list.some((r) => r.key === tapped && r.mine) ? null : tapped;
}

/** The counts after the viewer's own reaction becomes `next` (null = none). */
export function applyMyReaction(list: readonly ReactionView[], next: ReactionKey | null): ReactionView[] {
  const out: ReactionView[] = [];
  for (const r of list) {
    const count = r.mine ? r.count - 1 : r.count;
    if (count > 0) out.push({ key: r.key, count, mine: false });
  }
  if (next) {
    const hit = out.find((r) => r.key === next);
    if (hit) {
      hit.count += 1;
      hit.mine = true;
    } else out.push({ key: next, count: 1, mine: true });
  }
  return sorted(out);
}

/** The ids a poll asks counts for: the latest messages that can carry one. */
export function reactionWindowIds(messages: readonly { id: number; kind: "student" | "team" | "v" | "system" }[]): number[] {
  return messages
    .filter((m) => canReact(m.kind))
    .slice(-REACTION_WINDOW)
    .map((m) => m.id);
}

/** A poll's `rids=1,2,3`: positive whole ids, at most 60, junk ignored. */
export function parseReactionIds(raw: string | null): number[] {
  if (!raw) return [];
  const out: number[] = [];
  for (const part of raw.split(",")) {
    if (!/^\d{1,15}$/.test(part)) continue;
    const n = Number(part);
    if (n > 0) out.push(n);
    if (out.length >= MAX_POLL_IDS) break;
  }
  return out;
}

function same(a: readonly ReactionView[], b: readonly ReactionView[]): boolean {
  return a.length === b.length && a.every((r, i) => r.key === b[i].key && r.count === b[i].count && r.mine === b[i].mine);
}

/**
 * A poll's fresh counts: each polled id gets what came back (nothing = no
 * reactions now); messages not polled keep theirs. The same array back when
 * nothing changed.
 */
export function mergeReactions<T extends { id: number; reactions: ReactionView[] }>(
  messages: T[],
  polledIds: readonly number[],
  byId: Readonly<Record<number, ReactionView[]>>
): T[] {
  const polled = new Set(polledIds);
  let changed = false;
  const out = messages.map((m) => {
    if (!polled.has(m.id)) return m;
    const fresh = byId[m.id] ?? [];
    if (same(m.reactions, fresh)) return m;
    changed = true;
    return { ...m, reactions: fresh };
  });
  return changed ? out : messages;
}

/**
 * Who gave each reaction, for the staff page only (/dashboard/rooms/<exam>):
 * students see counts, never names (owner, 2026-11-28).
 */
export function reactorsByMessage(
  rows: readonly { message_id: number | string; user_id: string; reaction: string }[],
  nameOf: (userId: string) => string
): Map<number, { key: ReactionKey; people: string[] }[]> {
  const out = new Map<number, { key: ReactionKey; people: string[] }[]>();
  for (const r of rows) {
    if (!isReactionKey(r.reaction)) continue;
    const id = Number(r.message_id);
    const list = out.get(id) ?? [];
    let hit = list.find((x) => x.key === r.reaction);
    if (!hit) {
      hit = { key: r.reaction, people: [] };
      list.push(hit);
    }
    hit.people.push(nameOf(r.user_id));
    out.set(id, list);
  }
  for (const list of out.values()) {
    list.sort((x, y) => y.people.length - x.people.length || ORDER.get(x.key)! - ORDER.get(y.key)!);
  }
  return out;
}
