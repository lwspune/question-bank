/**
 * The data API's feed cursor: a position in the change log, (xid, id), as an
 * opaque string. Migration 0344 explains why the position is (xid, id) and
 * not an id alone. Fixed-width hex, so cursors sort as their positions do.
 */
export type FeedPosition = { xid: string; id: string };

const CURSOR_RE = /^c_([0-9a-f]{16})([0-9a-f]{16})$/;
const HEX16 = (v: bigint) => v.toString(16).padStart(16, "0");

export function encodeCursor(pos: FeedPosition): string {
  return `c_${HEX16(BigInt(pos.xid))}${HEX16(BigInt(pos.id))}`;
}

/** The position a cursor names, or null for anything we did not make. */
export function decodeCursor(cursor: string | null | undefined): FeedPosition | null {
  if (typeof cursor !== "string") return null;
  const m = CURSOR_RE.exec(cursor);
  if (!m) return null;
  return { xid: BigInt(`0x${m[1]}`).toString(), id: BigInt(`0x${m[2]}`).toString() };
}
