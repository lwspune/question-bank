/**
 * Other sites may not show pyqvault.com inside a frame (2026-11-29).
 *
 * WHY: no page here sent a framing rule, so any site could load the sign-in,
 * pricing or checkout page inside an invisible frame and trick a student into
 * clicking it (clickjacking). Nothing legitimate frames us: nda-tracker and the
 * English tutor have no iframe of pyqvault, and the Razorpay and Paddle
 * checkouts are THEIR pages framed inside ours, which this rule does not touch.
 * `frame-ancestors` is the modern rule; `X-Frame-Options` covers old browsers.
 * The CSP carries ONLY frame-ancestors, so it restricts nothing else.
 */
import { describe, expect, it } from "vitest";
import nextConfig from "../next.config.mjs";

type Rule = {
  source: string;
  has?: { type: string; value?: string }[];
  headers: { key: string; value: string }[];
};

async function headerValues(key: string): Promise<{ source: string; value: string; has?: Rule["has"] }[]> {
  const rules = (await nextConfig.headers!()) as Rule[];
  return rules.flatMap((r) =>
    r.headers.filter((h) => h.key.toLowerCase() === key.toLowerCase()).map((h) => ({ source: r.source, value: h.value, has: r.has })),
  );
}

describe("framing is refused for other sites", () => {
  it("every page sends frame-ancestors 'self' and nothing else in its CSP", async () => {
    const csp = await headerValues("Content-Security-Policy");
    expect(csp).toEqual([{ source: "/:path*", value: "frame-ancestors 'self'", has: undefined }]);
  });

  it("every page sends X-Frame-Options SAMEORIGIN for older browsers", async () => {
    const xfo = await headerValues("X-Frame-Options");
    expect(xfo).toEqual([{ source: "/:path*", value: "SAMEORIGIN", has: undefined }]);
  });
});
