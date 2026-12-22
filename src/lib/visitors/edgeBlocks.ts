import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * The Block buttons on /dashboard/bots (owner, 2026-12-22; migration 0366).
 *
 * A block names a network (AS number, CloudFront-Viewer-ASN) or a TLS fingerprint
 * (JA4, CloudFront-Viewer-JA4-Fingerprint). The database refuses a protected
 * network, anything a signed-in visit used in the last 7 days and anything not
 * seen in that time, and ends every block after 30 days. A small AWS function
 * copies open blocks into CloudFront's key-value store (scripts/aws/edgeBlocksSync.mjs),
 * where the viewer-request function answers 403.
 *
 * Spec: tests/edge-blocks.test.ts (this file), tests/edge-blocks-db.test.ts (the rules).
 */

export type EdgeKind = "asn" | "ja4";

export type EdgeFingerprint = {
  value: string;
  /** Visitor-days that look automated (0365's rule). */
  automated: number;
  other: number;
  india: number;
  /** Signed-in visitor-days, staff included: the count the database refuses on. */
  signedIn: number;
  /** Top countries of the automated ones. */
  countries: string[];
  protected: boolean;
  blocked: boolean;
};

export type EdgeBlockRow = {
  id: number;
  kind: EdgeKind;
  value: string;
  reason: string;
  createdAt: string;
  expiresAt: string;
  removedAt: string | null;
  edgePutAt: string | null;
  edgeRemovedAt: string | null;
};

const ASN_RE = /^[1-9][0-9]{0,9}$/;
const JA4_RE = /^[a-z0-9]{10}_[0-9a-f]{12}_[0-9a-f]{12}$/;

const num = (v: unknown) => Number(v ?? 0) || 0;
const list = (v: unknown): Record<string, unknown>[] =>
  Array.isArray(v) ? v.filter((x): x is Record<string, unknown> => !!x && typeof x === "object") : [];

function toFingerprint(r: Record<string, unknown>): EdgeFingerprint {
  return {
    value: String(r.value ?? ""),
    automated: num(r.automated),
    other: num(r.other),
    india: num(r.india),
    signedIn: num(r.signed_in),
    countries: Array.isArray(r.countries) ? r.countries.map(String) : [],
    protected: r.protected === true,
    blocked: r.blocked === true,
  };
}

/** site_bot_fingerprints' jsonb, typed. */
export function toFingerprints(raw: unknown): { asn: EdgeFingerprint[]; ja4: EdgeFingerprint[] } {
  const o = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  return { asn: list(o.asn).map(toFingerprint), ja4: list(o.ja4).map(toFingerprint) };
}

/** Whether the page offers Block, and if not, the reason it shows instead. */
export function blockVerdict(fp: EdgeFingerprint): { canBlock: boolean; why: string | null } {
  if (fp.blocked) return { canBlock: false, why: "Blocked" };
  if (fp.protected) return { canBlock: false, why: "Never blocked (search, AI, big clouds, Indian networks)" };
  if (fp.signedIn > 0) {
    return { canBlock: false, why: `${fp.signedIn} signed-in ${fp.signedIn === 1 ? "visit shares" : "visits share"} it` };
  }
  return { canBlock: true, why: null };
}

/** The form's input, checked before the database is asked. */
export function checkBlockInput(input: {
  kind: unknown;
  value: unknown;
  reason: unknown;
}): { ok: true; value: { kind: EdgeKind; value: string; reason: string } } | { ok: false; error: string } {
  if (input.kind !== "asn" && input.kind !== "ja4") return { ok: false, error: "Pick a network or a fingerprint." };
  const value = typeof input.value === "string" ? input.value.trim() : "";
  if (!(input.kind === "asn" ? ASN_RE : JA4_RE).test(value)) {
    return { ok: false, error: input.kind === "asn" ? "A network is a plain AS number, like 14061." : "That is not a JA4 fingerprint." };
  }
  const reason = typeof input.reason === "string" ? input.reason.trim() : "";
  if (reason.length < 3 || reason.length > 200) return { ok: false, error: "Say why, in 3 to 200 characters." };
  return { ok: true, value: { kind: input.kind, value, reason } };
}

/** What the page says when the database refused or failed. Only its own refusals pass through. */
export function refusalText(message: string): string {
  const m = /^edge block refused: (.+)$/.exec(message);
  if (m) return `Refused: ${m[1]}`;
  if (/edge_blocks_one_open_idx/.test(message)) return "Refused: it is blocked already.";
  return "The block was not saved. Try again.";
}

/** Where a block stands: open or not, and how far it has got to CloudFront. */
export function blockState(b: EdgeBlockRow, now: Date): { open: boolean; label: string } {
  const expired = Date.parse(b.expiresAt) <= now.getTime();
  if (!b.removedAt && !expired) return { open: true, label: b.edgePutAt ? "Live at CloudFront" : "Waiting for CloudFront" };
  if (expired && !b.removedAt) return { open: false, label: "Ended after 30 days" };
  if (b.edgePutAt && !b.edgeRemovedAt) return { open: false, label: "Unblocked, leaving CloudFront" };
  return { open: false, label: expired && Date.parse(b.removedAt ?? "") === Date.parse(b.expiresAt) ? "Ended after 30 days" : "Unblocked" };
}

/** The key CloudFront's viewer-request function looks up (its value is the expiry, epoch seconds). */
export function edgeKey(kind: EdgeKind, value: string): string {
  return `${kind === "asn" ? "a" : "j"}:${value}`;
}

/** A public page naming a network's owner. */
export function networkLookupUrl(asn: string): string | null {
  return ASN_RE.test(asn) ? `https://bgp.he.net/AS${asn}` : null;
}

export async function loadFingerprints(
  admin: SupabaseClient,
  range: { from: string; to: string }
): Promise<{ asn: EdgeFingerprint[]; ja4: EdgeFingerprint[] } | null> {
  const { data, error } = await admin.rpc("site_bot_fingerprints", { p_from: range.from, p_to: range.to });
  if (error) {
    console.error("bot fingerprints read failed", error.message);
    return null;
  }
  return toFingerprints(data);
}

/** Open blocks, then the 10 that ended most recently. */
export async function loadBlocks(admin: SupabaseClient, now: Date = new Date()): Promise<EdgeBlockRow[] | null> {
  const { data, error } = await admin
    .from("edge_blocks")
    .select("id, kind, value, reason, created_at, expires_at, removed_at, edge_put_at, edge_removed_at")
    .order("created_at", { ascending: false })
    .limit(200);
  if (error) {
    console.error("edge blocks read failed", error.message);
    return null;
  }
  const rows: EdgeBlockRow[] = (data ?? []).map((r) => ({
    id: Number(r.id),
    kind: r.kind === "ja4" ? "ja4" : "asn",
    value: String(r.value),
    reason: String(r.reason),
    createdAt: String(r.created_at),
    expiresAt: String(r.expires_at),
    removedAt: r.removed_at ? String(r.removed_at) : null,
    edgePutAt: r.edge_put_at ? String(r.edge_put_at) : null,
    edgeRemovedAt: r.edge_removed_at ? String(r.edge_removed_at) : null,
  }));
  const open = rows.filter((r) => blockState(r, now).open);
  const ended = rows.filter((r) => !blockState(r, now).open).slice(0, 10);
  return [...open, ...ended];
}
