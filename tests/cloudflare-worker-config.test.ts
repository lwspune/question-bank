/**
 * wrangler.jsonc, the Cloudflare Worker's settings: the parts the content files depend on
 * (CLOUDFLARE_MOVE_SPEC.md Phase 2, step 5).
 *
 * - main is scripts/deploy/worker-entry.mjs, whose guard keeps /_content/* private;
 * - /_content/* runs the Worker first, so that guard sees those requests at all (otherwise
 *   Cloudflare serves static assets before the Worker runs);
 * - html_handling and not_found_handling are "none", which OpenNext's build demands once any
 *   path runs the Worker first (ensureAssetsConfig);
 * - the content is read through the ASSETS binding by that name (src/lib/notes/contentRead.ts),
 *   and HOST_PLATFORM=cloudflare switches the reader to it.
 */
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const REPO = path.resolve(__dirname, "..");
const text = fs.readFileSync(path.join(REPO, "wrangler.jsonc"), "utf8");
const config = JSON.parse(
  text
    .split(/\r?\n/)
    .filter((l) => !/^\s*\/\//.test(l))
    .join("\n"),
);

describe("wrangler.jsonc", () => {
  it("starts at the guarded entry", () => {
    expect(config.main).toBe("scripts/deploy/worker-entry.mjs");
    expect(fs.existsSync(path.join(REPO, config.main))).toBe(true);
  });

  it("runs the Worker first for the content folder, with the asset settings OpenNext needs", () => {
    expect(config.assets.run_worker_first).toContain("/_content/*");
    expect(config.assets.html_handling).toBe("none");
    expect(config.assets.not_found_handling).toBe("none");
  });

  it("names the binding and switch the content reader uses", () => {
    expect(config.assets.binding).toBe("ASSETS");
    expect(config.vars.HOST_PLATFORM).toBe("cloudflare");
  });

  it("sends the real entry and the trial probe through the guard", () => {
    const entry = fs.readFileSync(path.join(REPO, "scripts/deploy/worker-entry.mjs"), "utf8");
    expect(entry).toMatch(/isPrivateContentPath/);
    // Step C0: every host but the real domains gets noindex (tests/cloudflare-host-guard.test.ts).
    expect(entry).toMatch(/isProductionHost\(url\.host\)/);
    expect(entry).toMatch(/"x-robots-tag", "noindex, nofollow"/);
    const probe = fs.readFileSync(path.join(REPO, "scripts/deploy/trial-entry.mjs"), "utf8");
    expect(probe).toMatch(/from "\.\/worker-entry\.mjs"/);
  });
});
