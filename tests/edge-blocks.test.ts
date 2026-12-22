import { describe, it, expect } from "vitest";
import {
  blockState,
  blockVerdict,
  checkBlockInput,
  edgeKey,
  networkLookupUrl,
  refusalText,
  toFingerprints,
  type EdgeBlockRow,
  type EdgeFingerprint,
} from "@/lib/visitors/edgeBlocks";

/**
 * The Block buttons on /dashboard/bots (migration 0366): what the page shows per network
 * and TLS fingerprint, what it refuses before asking the database, and what it says
 * about each block's journey to CloudFront. The database repeats every refusal
 * (edge-blocks-db.test.ts); these are the first line.
 */

const JA4 = "t13d1516h2_8daaf6152771_02713d6af862";
const fp = (o: Partial<EdgeFingerprint> = {}): EdgeFingerprint => ({
  value: "14061",
  automated: 40,
  other: 2,
  india: 0,
  signedIn: 0,
  countries: ["US"],
  protected: false,
  blocked: false,
  ...o,
});

describe("toFingerprints", () => {
  it("reads both lists, defaulting what is missing", () => {
    const r = toFingerprints({
      asn: [{ value: "14061", automated: "40", other: 2, india: 1, signed_in: 0, countries: ["US", "DE"], protected: false, blocked: true }],
      ja4: [{ value: JA4, automated: 3 }],
    });
    expect(r.asn[0]).toEqual({ value: "14061", automated: 40, other: 2, india: 1, signedIn: 0, countries: ["US", "DE"], protected: false, blocked: true });
    expect(r.ja4[0]).toMatchObject({ value: JA4, automated: 3, signedIn: 0, countries: [], protected: false, blocked: false });
    expect(toFingerprints(null)).toEqual({ asn: [], ja4: [] });
  });
});

describe("blockVerdict", () => {
  it("offers Block only when nothing argues against it", () => {
    expect(blockVerdict(fp())).toEqual({ canBlock: true, why: null });
  });

  it("never offers it on a protected network", () => {
    expect(blockVerdict(fp({ protected: true }))).toMatchObject({ canBlock: false, why: expect.stringMatching(/never blocked/i) });
  });

  it("never offers it when a signed-in visit shared it", () => {
    expect(blockVerdict(fp({ signedIn: 3 }))).toEqual({ canBlock: false, why: "3 signed-in visits share it" });
    expect(blockVerdict(fp({ signedIn: 1 })).why).toBe("1 signed-in visit shares it");
  });

  it("says when it is blocked already", () => {
    expect(blockVerdict(fp({ blocked: true }))).toEqual({ canBlock: false, why: "Blocked" });
  });
});

describe("checkBlockInput", () => {
  it("accepts a network or a fingerprint with a reason, trimmed", () => {
    expect(checkBlockInput({ kind: "asn", value: " 14061 ", reason: "  US one-view bot " })).toEqual({
      ok: true,
      value: { kind: "asn", value: "14061", reason: "US one-view bot" },
    });
    expect(checkBlockInput({ kind: "ja4", value: JA4, reason: "scraper" }).ok).toBe(true);
  });

  it("refuses anything else before the database is asked", () => {
    expect(checkBlockInput({ kind: "ip", value: "1.2.3.4", reason: "x x x" })).toEqual({ ok: false, error: "Pick a network or a fingerprint." });
    expect(checkBlockInput({ kind: "asn", value: "AS14061", reason: "bot" }).ok).toBe(false);
    expect(checkBlockInput({ kind: "ja4", value: JA4.toUpperCase(), reason: "bot" }).ok).toBe(false);
    expect(checkBlockInput({ kind: "asn", value: "14061", reason: "  " })).toEqual({ ok: false, error: "Say why, in 3 to 200 characters." });
    expect(checkBlockInput({ kind: "asn", value: "14061", reason: "x".repeat(201) }).ok).toBe(false);
    expect(checkBlockInput({ kind: "asn", value: null, reason: null }).ok).toBe(false);
  });
});

describe("refusalText", () => {
  it("passes the database's refusal on, without its prefix", () => {
    expect(refusalText("edge block refused: 2 signed-in visit(s) in the last 7 days came with this asn")).toBe(
      "Refused: 2 signed-in visit(s) in the last 7 days came with this asn"
    );
  });

  it("names a second open block plainly and hides anything else", () => {
    expect(refusalText('duplicate key value violates unique constraint "edge_blocks_one_open_idx"')).toBe("Refused: it is blocked already.");
    expect(refusalText("connection reset")).toBe("The block was not saved. Try again.");
  });
});

describe("blockState", () => {
  const now = new Date("2026-12-22T12:00:00Z");
  const row = (o: Partial<EdgeBlockRow> = {}): EdgeBlockRow => ({
    id: 1,
    kind: "asn",
    value: "14061",
    reason: "bot",
    createdAt: "2026-12-22T11:00:00Z",
    expiresAt: "2027-01-21T11:00:00Z",
    removedAt: null,
    edgePutAt: null,
    edgeRemovedAt: null,
    ...o,
  });

  it("follows a block from the database to CloudFront and back", () => {
    expect(blockState(row(), now)).toEqual({ open: true, label: "Waiting for CloudFront" });
    expect(blockState(row({ edgePutAt: "2026-12-22T11:02:00Z" }), now)).toEqual({ open: true, label: "Live at CloudFront" });
    expect(blockState(row({ removedAt: "2026-12-22T11:30:00Z", edgePutAt: "2026-12-22T11:02:00Z" }), now)).toEqual({
      open: false,
      label: "Unblocked, leaving CloudFront",
    });
    expect(
      blockState(row({ removedAt: "2026-12-22T11:30:00Z", edgePutAt: "2026-12-22T11:02:00Z", edgeRemovedAt: "2026-12-22T11:32:00Z" }), now)
    ).toEqual({ open: false, label: "Unblocked" });
    expect(blockState(row({ removedAt: "2026-12-22T11:30:00Z" }), now)).toEqual({ open: false, label: "Unblocked" });
  });

  it("calls a block past its 30 days ended, even before anyone closed it", () => {
    expect(blockState(row({ expiresAt: "2026-12-22T11:59:00Z", edgePutAt: "2026-12-01T00:00:00Z" }), now)).toEqual({
      open: false,
      label: "Ended after 30 days",
    });
  });
});

describe("edgeKey and networkLookupUrl", () => {
  it("name the key CloudFront's function looks up", () => {
    expect(edgeKey("asn", "14061")).toBe("a:14061");
    expect(edgeKey("ja4", JA4)).toBe(`j:${JA4}`);
  });

  it("links a network to a public lookup of its owner", () => {
    expect(networkLookupUrl("14061")).toBe("https://bgp.he.net/AS14061");
    expect(networkLookupUrl("x")).toBeNull();
  });
});
