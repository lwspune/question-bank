/**
 * The badge and the screen-reader label on V's button. Unread replies keep
 * their own brand-coloured count, as before; otherwise a red count of what is
 * waiting inside V: the "Your day" card (2026-11-15) and a gift (2026-11-21).
 * V's comeback offer (2026-12-26, lib/chat/comeBack) stands in front of the
 * day card, so the two count as one.
 * Pure. Spec: tests/chat-gift.test.ts, tests/chat-come-back.test.ts.
 */
export type LauncherState = { open: boolean; unread: number; dayDue: boolean; giftDue: boolean; comeBackDue?: boolean; /** V is V+ for them (0406). */ plus?: boolean };

export type LauncherBadge = { tone: "reply" | "new"; count: number };

export function vLauncherBadge(s: LauncherState): LauncherBadge | null {
  if (s.open) return null;
  if (s.unread > 0) return { tone: "reply", count: s.unread };
  const count = (s.dayDue || s.comeBackDue ? 1 : 0) + (s.giftDue ? 1 : 0);
  return count > 0 ? { tone: "new", count } : null;
}

export function vLauncherLabel(s: LauncherState): string {
  const v = s.plus ? "V+" : "V";
  if (s.open) return `Close chat with ${v}`;
  if (s.unread > 0) return `Chat with ${v}, ${s.unread} new ${s.unread === 1 ? "reply" : "replies"}`;
  if (s.giftDue) return `Chat with ${v}, ${v} has a gift for you`;
  if (s.comeBackDue) return `Chat with ${v}, ${v} has a question for you`;
  if (s.dayDue) return `Chat with ${v}, your day is ready`;
  return `Chat with ${v}`;
}
