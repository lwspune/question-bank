/**
 * isProductionHost: only the real domains may be indexed when the site runs on Cloudflare
 * (CLOUDFLARE_MOVE_SPEC.md, Step C0).
 *
 * WHY an allow-list: the old rule (next.config.mjs) sent "noindex" only to *.workers.dev, so the
 * planned test address cf.pyqvault.com, and any test address after it, would have been indexable
 * as a full copy of the site. scripts/deploy/worker-entry.mjs now sends noindex to EVERY host that
 * is not one of the real domains, so a new test address is covered without anyone remembering.
 */
import { describe, expect, it } from "vitest";
import { isProductionHost } from "../scripts/lib/cloudflareHostGuard";

describe("isProductionHost", () => {
  it("accepts the three real domains, any case, with or without a port", () => {
    expect(isProductionHost("www.pyqvault.com")).toBe(true);
    expect(isProductionHost("pyqvault.com")).toBe(true);
    expect(isProductionHost("intl.pyqvault.com")).toBe(true);
    expect(isProductionHost("WWW.PyqVault.com")).toBe(true);
    expect(isProductionHost("www.pyqvault.com:443")).toBe(true);
    expect(isProductionHost("www.pyqvault.com.")).toBe(true);
  });

  it("refuses test addresses and look-alikes", () => {
    expect(isProductionHost("cf.pyqvault.com")).toBe(false);
    expect(isProductionHost("pyqvault.connect-pyqvault.workers.dev")).toBe(false);
    expect(isProductionHost("www.pyqvault.com.evil.example")).toBe(false);
    expect(isProductionHost("evilpyqvault.com")).toBe(false);
    expect(isProductionHost("localhost:8787")).toBe(false);
    expect(isProductionHost("")).toBe(false);
    expect(isProductionHost(null)).toBe(false);
  });
});
