/**
 * The Cloudflare test address (`*.workers.dev`) tells search engines not to index it
 * (CLOUDFLARE_MOVE_SPEC.md Phase 7, SEO parity).
 *
 * WHY: during the trial and the side-by-side run the whole site is reachable at a second
 * address. Indexed, it would be a duplicate of www.pyqvault.com. The rule is keyed on the
 * request's host, so the real domains never carry it, on either host.
 */
import { describe, expect, it } from "vitest";
import nextConfig from "../next.config.mjs";

type Rule = {
  source: string;
  has?: { type: string; value?: string }[];
  headers: { key: string; value: string }[];
};

/** The X-Robots-Tag values the config would send for a request to this host. */
async function robotsFor(host: string): Promise<string[]> {
  const rules = (await nextConfig.headers!()) as Rule[];
  return rules
    .filter((r) => r.source === "/:path*")
    .filter((r) => (r.has ?? []).every((h) => h.type === "host" && new RegExp(`^${h.value}$`).test(host)))
    .flatMap((r) => r.headers.filter((h) => h.key.toLowerCase() === "x-robots-tag").map((h) => h.value));
}

describe("noindex on the test address", () => {
  it("is sent for the workers.dev address", async () => {
    expect(await robotsFor("pyqvault.lwspune.workers.dev")).toEqual(["noindex, nofollow"]);
  });

  it.each(["www.pyqvault.com", "pyqvault.com", "intl.pyqvault.com", "localhost"])(
    "is never sent for %s",
    async (host) => {
      expect(await robotsFor(host)).toEqual([]);
    }
  );
});
