/**
 * toWorkerEnv: the Cloudflare Worker's runtime settings, made from the same `vercel pull` file the
 * Vercel deploy uses (after fillLockedSettings), so both hosts run on one set of values during the
 * move (CLOUDFLARE_MOVE_SPEC.md Phase 1 and 5).
 *
 * WHY it is careful: the result is uploaded as Worker secrets. A `[SENSITIVE]` placeholder that
 * slipped through would replace a working value with garbage, and Vercel's own system settings
 * (VERCEL_*, TURBO_*) describe the Vercel deploy, not this one, so they are left out.
 */
import { describe, expect, it } from "vitest";
import { toWorkerEnv } from "../scripts/lib/cloudflareEnv";

describe("toWorkerEnv", () => {
  it("parses quoted dotenv lines into values", () => {
    const r = toWorkerEnv('A="1"\nB=plain\nC="has \\"quotes\\" and \\\\ slash"\n');
    expect(r.env).toEqual({ A: "1", B: "plain", C: 'has "quotes" and \\ slash' });
  });

  it("turns an escaped newline back into a real one", () => {
    expect(toWorkerEnv('KEY="line1\\nline2"').env.KEY).toBe("line1\nline2");
  });

  it("leaves out settings still locked, and names them", () => {
    const r = toWorkerEnv('GOOD="x"\nANTHROPIC_API_KEY="[SENSITIVE]"\n');
    expect(r.env).toEqual({ GOOD: "x" });
    expect(r.locked).toEqual(["ANTHROPIC_API_KEY"]);
  });

  it("leaves out Vercel's own system settings", () => {
    const r = toWorkerEnv('VERCEL="1"\nVERCEL_ENV="production"\nVERCEL_OIDC_TOKEN="t"\nTURBO_CACHE="x"\nNX_DAEMON="false"\nKEEP="k"');
    expect(r.env).toEqual({ KEEP: "k" });
    expect(r.skipped).toEqual(["VERCEL", "VERCEL_ENV", "VERCEL_OIDC_TOKEN", "TURBO_CACHE", "NX_DAEMON"]);
  });

  it("ignores comments, blank lines and Windows line endings", () => {
    const r = toWorkerEnv('# Created by Vercel CLI\r\n\r\nA="1"\r\n');
    expect(r.env).toEqual({ A: "1" });
  });

  it("leaves out empty values (a blank secret would overwrite a working one)", () => {
    const r = toWorkerEnv('EMPTY=""\nA="1"');
    expect(r.env).toEqual({ A: "1" });
    expect(r.empty).toEqual(["EMPTY"]);
  });
});
