/**
 * Where V's face goes (owner, 2026-12-07): above the first message of each V
 * turn, with "V" beside it, and the reply at the chat's full width below. It
 * used to sit beside every V bubble, taking ~40 px of a 390 px phone from each
 * reply and each card under it. Spec: tests/chat-turn-face.test.ts.
 */
export type TurnRole = "user" | "assistant";

/** True when message `n` is V's and the message before it, if any, is the student's. */
export function startsVTurn(roles: readonly TurnRole[], n: number): boolean {
  if (roles[n] !== "assistant") return false;
  return n === 0 || roles[n - 1] !== "assistant";
}
