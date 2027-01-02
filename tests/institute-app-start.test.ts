/**
 * Where an institute's Android app opens (2027-01-02). The app's first page is fixed inside the
 * APK (/app/open/<slug>), so everything it may do is decided here: ask once to join the
 * institute's class, otherwise straight to Home. Joining lets teachers see a student's results,
 * so it is always the student's tap, never automatic.
 */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { APP_CLASS, APP_HOME, appStartPath, appStartView } from "@/lib/institute/appStart";

const apps: { slug: string; packageId: string }[] = JSON.parse(
  readFileSync(new URL("../scripts/institute-app/apps.json", import.meta.url), "utf8"),
).apps;
const target = { open: true, enrolled: false };

describe("the class behind each app", () => {
  it("every institute's app has one, and nothing else does", () => {
    const institutes = apps.map((a) => a.slug).filter((s) => s !== "pyqvault");
    expect(Object.keys(APP_CLASS).sort()).toEqual(institutes.sort());
    for (const id of Object.values(APP_CLASS)) expect(id).toMatch(/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/);
  });

  it("an institute's app opens on its own page; the public app on Home", () => {
    expect(appStartPath("lws")).toBe("/app/open/lws");
    expect(appStartPath("pyqvault")).toBe(APP_HOME);
  });
});

describe("appStartView", () => {
  it("asks a student who is not in the institute yet, signed in or not", () => {
    expect(appStartView({ target, signedIn: true, skipped: false })).toBe("join");
    expect(appStartView({ target, signedIn: false, skipped: false })).toBe("join");
  });

  it.each([
    ["already in the institute", { target: { open: true, enrolled: true }, signedIn: true, skipped: false }],
    ["they said Not now", { target, signedIn: true, skipped: true }],
    ["the class is closed", { target: { open: false, enrolled: false }, signedIn: true, skipped: false }],
    ["the class is gone, or the app is unknown", { target: null, signedIn: true, skipped: false }],
  ])("goes Home when %s", (_, input) => expect(appStartView(input)).toBe("home"));

  it("a Not now given before signing in does not count: the account may be someone else's", () => {
    expect(appStartView({ target, signedIn: false, skipped: true })).toBe("join");
  });
});
