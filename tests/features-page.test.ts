/**
 * /features (owner, 2026-12-26): every feature that has a moving preview, on one
 * public, indexable page that reads lib/featurePreview/catalog, so the page and
 * the popups can never describe a feature differently. No jsdom here, so this
 * reads the sources: the page is static, links back from /start, sits in the
 * sitemap, and renders each clip from the one shared map.
 */
import { describe, it, expect } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const read = (p: string) => readFileSync(join(process.cwd(), p), "utf-8");
const PAGE = "src/app/features/page.tsx";

describe("/features", () => {
  it("exists, is canonical at /features, and reads the catalog", () => {
    expect(existsSync(join(process.cwd(), PAGE))).toBe(true);
    const src = read(PAGE);
    expect(src).toMatch(/canonical:\s*"\/features"/);
    expect(src).toContain("featuresNewestFirst");
    expect(src).toContain("FEATURE_CLIPS");
  });

  it("reads nothing per visitor, so it prerenders and caches", () => {
    const src = read(PAGE);
    expect(src).not.toMatch(/cookies\(|headers\(|createSupabaseServerClient|searchParams/);
    expect(src).toMatch(/export const revalidate = \d+/);
  });

  it("is linked from /start and listed in the sitemap", () => {
    expect(read("src/app/start/page.tsx")).toContain('href="/features"');
    expect(read("src/lib/seo/sitemapAll.ts")).toContain("${SITE_URL}/features");
  });

  it("shares one clip map with the popup", () => {
    expect(read("src/components/featurePreview/FeaturePreview.tsx")).toContain("FEATURE_CLIPS");
  });
});
