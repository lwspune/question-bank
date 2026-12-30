/**
 * The student's choices in V's chat (owner, 2026-12-30): a button that answers
 * V, or asks V for something, sits on the student's side as a line they could
 * say (VReplyChoices). A tap makes it their message and the others go. A
 * button that opens a page or starts a tool stays on V's side.
 */

/** Whether the choices under V's message `index` still wait: the student has said nothing since. */
export function choicesOpen(turns: readonly { role: "user" | "assistant" }[], index: number): boolean {
  return !turns.slice(index + 1).some((t) => t.role === "user");
}

/**
 * What a student's message shows. `label` is the choice they tapped, when the
 * message sent and kept is another line (Just explain sends the tap's own
 * line, so a repeat tap still finds the explanation): its question card is
 * already above, so it is not drawn twice.
 */
export function shownTurn<A>(t: { text: string; asked?: A; label?: string }): { text: string; asked: A | undefined } {
  return t.label ? { text: t.label, asked: undefined } : { text: t.text, asked: t.asked };
}
