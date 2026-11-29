/**
 * The browser's half of V's board answers: the button's message and how the
 * chat draws the answer (components/chat/VBoardAnswer.tsx). Apart from
 * lib/chat/boardAnswer.ts because that one hashes with node:crypto.
 * Spec: tests/chat-board-answer.test.ts.
 */
/** What the button sends, and what the chat records as the student's message. */
export const BOARD_ANSWER_MESSAGE = "Write it for the board.";

export type BoardLine ={ text: string; kind: "label" | "heading" | "line" | "figure" };

const LABEL = /^(Given|To find|To prove|Answer|Formula|Data|Construction)\s*:/i;
const HEADING = /^(Solution|Proof|Part \d+\b.*|\([a-z]\)|\([ivx]+\))\s*:?\s*$/i;
const PART = /^Part \d+\s*:/i;

/** The card's lines: its exam headings drawn bold, its figure line apart, the rest as written. */
export function boardAnswerLines(text: string): BoardLine[] {
  return text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0)
    .map((l) => ({
      text: l,
      kind: /^Figure\s*:/i.test(l)
        ? "figure"
        : LABEL.test(l)
          ? "label"
          : HEADING.test(l) || PART.test(l)
            ? "heading"
            : "line",
    }));
}
