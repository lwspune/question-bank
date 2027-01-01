/**
 * /.well-known/assetlinks.json: proves to Android that the PYQ Vault app (com.pyqvault.app) is
 * ours (2027-01-01). Without a matching file the app still opens, but with the browser's address
 * bar on top. The fingerprint is the PUBLIC half of the app's signing key; the key itself is
 * never in this repo. A Play Store listing adds Google's own fingerprint beside this one.
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("assetlinks.json", () => {
  const read = () => JSON.parse(readFileSync(new URL("../public/.well-known/assetlinks.json", import.meta.url), "utf8"));

  it("lets the app open the site's links, with well-formed fingerprints", () => {
    const [entry] = read();
    expect(entry.relation).toEqual(["delegate_permission/common.handle_all_urls"]);
    expect(entry.target.namespace).toBe("android_app");
    expect(entry.target.package_name).toBe("com.pyqvault.app");
    expect(entry.target.sha256_cert_fingerprints.length).toBeGreaterThan(0);
    for (const f of entry.target.sha256_cert_fingerprints) expect(f).toMatch(/^([0-9A-F]{2}:){31}[0-9A-F]{2}$/);
  });
});
