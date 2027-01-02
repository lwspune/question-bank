/**
 * Adding a school computer (migration 0410). The computer makes a secret and shows its hash, as a QR
 * code and a two-digit number; the superadmin approves the hash; the computer then trades the secret
 * for its key. Runs in the browser and on the server. Spec: tests/video-computers.test.ts.
 */
const HASH = /^[A-Za-z0-9_-]{43}$/;

/** A secret, a hash and a key all look like this: 32 bytes in base64url. */
export const isHash = (s: unknown): s is string => typeof s === "string" && HASH.test(s);

const base64url = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

export const newSecret = (): string => base64url(crypto.getRandomValues(new Uint8Array(32)));

export async function hashSecret(secret: string): Promise<string> {
  return base64url(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(secret))));
}

/** 10 to 99: the same on both screens, so the right computer is approved. */
export function pairNumber(hash: string): number {
  let n = 0;
  for (const c of hash) n = (n * 31 + c.charCodeAt(0)) % 9973;
  return 10 + (n % 90);
}

/** "PC 07": the lowest numbers no computer has yet. */
export function pcNames(taken: readonly string[], count: number): string[] {
  const used = new Set(taken.map((n) => /^pc\s*0*(\d+)$/i.exec(n.trim())?.[1]).filter(Boolean).map(Number));
  const out: string[] = [];
  for (let n = 1; out.length < count; n++) if (!used.has(n)) out.push(`PC ${String(n).padStart(2, "0")}`);
  return out;
}
