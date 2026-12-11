/**
 * Data API keys. A key is shown once, when it is made; the database keeps
 * only its sha256 hash and a short prefix to display (migration 0344).
 */
import { createHash, randomBytes } from "node:crypto";

const KEY_RE = /^pqv_live_[0-9a-f]{40}$/;
const PREFIX_LEN = 13; // "pqv_live_" + 4 hex: enough to tell keys apart in a list

const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");

export function newApiKey(): { raw: string; hash: string; prefix: string } {
  const raw = `pqv_live_${randomBytes(20).toString("hex")}`;
  return { raw, hash: sha256(raw), prefix: raw.slice(0, PREFIX_LEN) };
}

/** The hash of the key in an Authorization header, or null when there is no key of our shape. */
export function keyHashFromHeader(header: string | null | undefined): string | null {
  if (!header) return null;
  const m = /^Bearer\s+(\S+)\s*$/i.exec(header.trim());
  if (!m || !KEY_RE.test(m[1])) return null;
  return sha256(m[1]);
}
