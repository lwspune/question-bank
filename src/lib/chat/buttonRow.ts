/**
 * V's buttons above the message box: one row that slides sideways (owner,
 * 2027-01-01; they wrapped onto two lines before). These say which edge
 * still hides buttons, so the row can fade there and show an arrow.
 */

/** Browsers report part pixels at the ends of a scroll. */
const SLACK = 2;

export function slideEdges({ left, width, full }: { left: number; width: number; full: number }): {
  before: boolean;
  after: boolean;
} {
  return { before: left > SLACK, after: full - width - left > SLACK };
}

/** How far one press of an arrow moves the row: short of a full row, so the last button seen stays in view. */
export function slideStep(width: number): number {
  return Math.round(width * 0.7);
}
