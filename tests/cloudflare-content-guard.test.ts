/**
 * isPrivateContentPath: the Cloudflare Worker's content files (/_content/<set>/<file>, read by
 * src/lib/notes/contentRead.ts through the ASSETS binding) are for the site's own server only.
 *
 * WHY a guard: wrangler.jsonc routes /_content/* to the Worker first, and OpenNext's asset resolver
 * then SERVES any static asset on such a path to whoever asks (@opennextjs/cloudflare
 * asset-resolver, checked 2026-11-30). scripts/deploy/worker-entry.mjs answers 404 before that.
 * The ASSETS binding itself is not routed through the Worker, so the server still reads them.
 */
import { describe, expect, it } from "vitest";
import { isPrivateContentPath } from "../scripts/lib/cloudflareContentGuard";

describe("isPrivateContentPath", () => {
  it("covers the content folder and everything under it", () => {
    expect(isPrivateContentPath("/_content")).toBe(true);
    expect(isPrivateContentPath("/_content/")).toBe(true);
    expect(isPrivateContentPath("/_content/notes/nda-maths/statistics.json")).toBe(true);
    expect(isPrivateContentPath("/_content/gallery/cds-maths.json")).toBe(true);
  });

  it("is not fooled by encoding, case or doubled slashes", () => {
    expect(isPrivateContentPath("/%5Fcontent/notes/x.json")).toBe(true);
    expect(isPrivateContentPath("/%5fcontent/notes/x.json")).toBe(true);
    expect(isPrivateContentPath("/_CONTENT/notes/x.json")).toBe(true);
    expect(isPrivateContentPath("//_content/notes/x.json")).toBe(true);
    expect(isPrivateContentPath("/_content%2Fnotes%2Fx.json")).toBe(true);
  });

  it("refuses a path it cannot decode rather than letting it through", () => {
    expect(isPrivateContentPath("/_content/%E0%A4%A")).toBe(true);
    expect(isPrivateContentPath("/%5Fcontent/%E0%A4%A")).toBe(true);
    expect(isPrivateContentPath("/notes/%E0%A4%A")).toBe(false);
  });

  it("leaves every other path alone", () => {
    expect(isPrivateContentPath("/")).toBe(false);
    expect(isPrivateContentPath("/notes/nda-maths/statistics/dispersion")).toBe(false);
    expect(isPrivateContentPath("/_contents/x")).toBe(false);
    expect(isPrivateContentPath("/_next/static/chunks/a.js")).toBe(false);
    expect(isPrivateContentPath("/visuals/_content")).toBe(false);
  });
});
