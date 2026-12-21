/**
 * The AWS build's settings come from GitHub secrets alone (2026-12-21, Vercel retired): no
 * `vercel pull`. scripts/lib/buildEnv.ts picks the named settings out of the step's environment;
 * a required one that is missing or blank stops the deploy BEFORE the build reads production.
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { BUILD_SETTINGS, pickBuildSettings } from "../scripts/lib/buildEnv";

const full = Object.fromEntries(BUILD_SETTINGS.required.map((n) => [n, `value-of-${n}`]));

describe("pickBuildSettings", () => {
  it("takes every required setting and nothing else from the environment", () => {
    const r = pickBuildSettings({ ...full, PATH: "/usr/bin", GITHUB_TOKEN: "x", VERCEL: "1" });
    expect(Object.keys(r.env).sort()).toEqual([...BUILD_SETTINGS.required].sort());
    expect(r.missing).toEqual([]);
  });

  it("names a missing or blank required setting", () => {
    const env: Record<string, string | undefined> = { ...full, NEXT_PUBLIC_GOOGLE_CLIENT_ID: undefined, RESEND_API_KEY: "  \n" };
    const r = pickBuildSettings(env);
    expect(r.missing.sort()).toEqual(["NEXT_PUBLIC_GOOGLE_CLIENT_ID", "RESEND_API_KEY"]);
    expect(r.env).not.toHaveProperty("RESEND_API_KEY");
  });

  it("keeps an optional setting only when it has a value", () => {
    const [opt] = BUILD_SETTINGS.optional;
    expect(pickBuildSettings({ ...full, [opt]: "1" }).env[opt]).toBe("1");
    expect(pickBuildSettings({ ...full, [opt]: "" }).env).not.toHaveProperty(opt);
    expect(pickBuildSettings(full).missing).toEqual([]);
  });

  it("keeps a value byte for byte (no trim of a real value)", () => {
    expect(pickBuildSettings({ ...full, EMAIL_FROM: "PYQ Vault <mocks@pyqvault.com>" }).env.EMAIL_FROM).toBe("PYQ Vault <mocks@pyqvault.com>");
  });
});

describe("aws-prod.yml", () => {
  const wf = readFileSync(".github/workflows/aws-prod.yml", "utf8");

  it("never reads settings from Vercel", () => {
    expect(wf).not.toMatch(/vercel\s+pull|VERCEL_TOKEN|VERCEL_ORG_ID|VERCEL_PROJECT_ID|fill-vercel-env/);
  });

  it("passes every build setting from a GitHub secret of the same name", () => {
    for (const n of [...BUILD_SETTINGS.required, ...BUILD_SETTINGS.optional]) {
      expect(wf, n).toContain(`${n}: \${{ secrets.${n} }}`);
    }
  });
});
