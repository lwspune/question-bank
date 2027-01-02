/**
 * The Android apps (2027-01-02): one public app plus one per institute, all listed in
 * scripts/institute-app/apps.json. /.well-known/assetlinks.json must name every one of them: an
 * app missing from it still opens, but with the browser's address bar on top. Two apps with the
 * same package id would replace each other on a student's phone. The fingerprint is the PUBLIC
 * half of the signing key; the key itself is never in this repo.
 */
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { type AppsFile, buildAssetLinks, findApp, validateApps } from "../scripts/institute-app/lib";

const root = new URL("../", import.meta.url);
const read = (p: string) => JSON.parse(readFileSync(new URL(p, root), "utf8"));
const FP = Array(32).fill("AB").join(":");
const app = (over = {}) => ({ slug: "abc", name: "ABC PYQ Vault", packageId: "com.pyqvault.abc", logo: "abc.png", versionCode: 1, ...over });
const file = (...apps: ReturnType<typeof app>[]): AppsFile => ({ fingerprint: FP, apps });

describe("the real list", () => {
  const list: AppsFile = read("scripts/institute-app/apps.json");

  it("is valid and every logo is there", () => {
    expect(validateApps(list)).toEqual([]);
    for (const a of list.apps) if (a.logo) expect(existsSync(new URL(`scripts/institute-app/logos/${a.logo}`, root)), a.logo).toBe(true);
  });

  it("keeps the package ids already given out, which can never change", () => {
    expect(findApp(list, "pyqvault").packageId).toBe("com.pyqvault.app");
    expect(findApp(list, "lws").packageId).toBe("com.pyqvault.lws");
  });

  it("matches the file the site serves (npm run app:links writes it)", () => {
    expect(read("public/.well-known/assetlinks.json")).toEqual(buildAssetLinks(list));
  });
});

describe("validateApps", () => {
  it("accepts a good list", () => expect(validateApps(file(app()))).toEqual([]));

  it.each([
    ["two apps with one package id", file(app(), app({ slug: "xyz", name: "XYZ" }))],
    ["two apps with one slug", file(app(), app({ packageId: "com.pyqvault.xyz", name: "XYZ" }))],
    ["two apps with one name, so one file", file(app(), app({ slug: "xyz", packageId: "com.pyqvault.xyz" }))],
    ["a package id outside ours", file(app({ packageId: "com.other.abc" }))],
    ["a package id Android refuses", file(app({ packageId: "com.pyqvault.9abc" }))],
    ["a slug that is not a plain word", file(app({ slug: "../abc" }))],
    ["a logo outside the logos folder", file(app({ logo: "../../x.png" }))],
    ["a name too long for a phone", file(app({ name: "A".repeat(31) }))],
    ["a name that is not a safe file name", file(app({ name: "ABC/PYQ" }))],
    ["a version that is not a whole number from 1", file(app({ versionCode: 0 }))],
    ["a broken fingerprint", { ...file(app()), fingerprint: "AB:CD" }],
  ])("refuses %s", (_, list) => expect(validateApps(list).length).toBeGreaterThan(0));
});

describe("buildAssetLinks", () => {
  it("has one entry per app, each with our fingerprint", () => {
    const links = buildAssetLinks(file(app(), app({ slug: "xyz", packageId: "com.pyqvault.xyz" })));
    expect(links.map((l) => l.target.package_name)).toEqual(["com.pyqvault.abc", "com.pyqvault.xyz"]);
    for (const l of links) {
      expect(l.relation).toEqual(["delegate_permission/common.handle_all_urls"]);
      expect(l.target.sha256_cert_fingerprints).toEqual([FP]);
    }
  });
});

it("findApp names the choices when the slug is unknown", () => {
  expect(() => findApp(file(app()), "nope")).toThrow(/abc/);
});
