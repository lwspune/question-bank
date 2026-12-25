/**
 * Every route that reads the notes content files at request time ships them (CLOUDFLARE_MOVE_SPEC.md
 * Phase 2, step 2). Why and how: scripts/lib/notesContentFilesRoutes.ts.
 */
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import routes from "@/lib/notes/contentFileRoutes.json";
import { isRouteEntryName } from "../scripts/lib/notesContentReach";
import { GALLERY_SOURCE, globCovers, routePathOf, routesReading, routesReadingContentFiles, traceFileOf } from "../scripts/lib/notesContentFilesRoutes";

function memFs(files: Record<string, string>) {
  return (p: string) => (p in files ? files[p] : null);
}

describe("routePathOf", () => {
  it("gives the path Next serves a route file at", () => {
    expect(routePathOf("src/app/notes/[slug]/[chapterSlug]/page.tsx")).toBe("/notes/[slug]/[chapterSlug]");
    expect(routePathOf("src/app/api/chat/typed/route.ts")).toBe("/api/chat/typed");
    expect(routePathOf("src/app/sitemap.ts")).toBe("/sitemap.xml");
    expect(routePathOf("src/app/intl/sitemap.xml/route.ts")).toBe("/intl/sitemap.xml");
    expect(routePathOf("src/app/formula/page.tsx")).toBe("/formula");
    expect(routePathOf("src/app/(marketing)/about/page.tsx")).toBe("/about");
    expect(routePathOf("src/app/page.tsx")).toBe("/");
  });
});

describe("traceFileOf", () => {
  it("gives where Next writes the route's trace", () => {
    expect(traceFileOf("src/app/notes/[slug]/[chapterSlug]/page.tsx")).toBe(".next/server/app/notes/[slug]/[chapterSlug]/page.js.nft.json");
    expect(traceFileOf("src/app/api/chat/typed/route.ts")).toBe(".next/server/app/api/chat/typed/route.js.nft.json");
    expect(traceFileOf("src/app/sitemap.ts")).toBe(".next/server/app/sitemap.xml/route.js.nft.json");
  });
});

describe("globCovers", () => {
  it("matches an exact path, and a /** glob below or at its base", () => {
    expect(globCovers("/notes/**", "/notes/nda-maths/[chapterSlug]")).toBe(true);
    expect(globCovers("/notes/**", "/notes")).toBe(true);
    expect(globCovers("/notes/**", "/notesx")).toBe(false);
    expect(globCovers("/formula", "/formula")).toBe(true);
    expect(globCovers("/formula", "/formula/x")).toBe(false);
  });
});

describe("routesReadingContentFiles", () => {
  it("finds routes that reach chapterSource.ts, and not through the development-only loaders", () => {
    const read = memFs({
      "src/app/notes/a/page.tsx": `import { loadNotesChapter } from "@/lib/notes/chapterIndex";`,
      "src/app/b/page.tsx": `import "@/lib/notes/chapterLoaders.generated";`,
      "src/lib/notes/chapterIndex.ts": `import { loadChapterContent } from "./chapterSource";`,
      "src/lib/notes/chapterSource.ts": `if (process.env.NODE_ENV !== "production") { await import("./chapterLoaders.generated"); }`,
      "src/lib/notes/chapterLoaders.generated.ts": `import "./chapterSource";`,
    });
    expect(routesReadingContentFiles(["src/app/notes/a/page.tsx", "src/app/b/page.tsx"], read)).toEqual(["src/app/notes/a/page.tsx"]);
  });
});

const REPO = path.resolve(__dirname, "..");

describe("the real routes", () => {
  it(
    "every route that reads the content files is covered by src/lib/notes/contentFileRoutes.json",
    () => {
      const entries: string[] = [];
      (function walk(rel: string) {
        for (const n of fs.readdirSync(path.join(REPO, rel))) {
          const r = `${rel}/${n}`;
          if (fs.statSync(path.join(REPO, r)).isDirectory()) walk(r);
          else if (isRouteEntryName(n)) entries.push(r);
        }
      })("src/app");
      const read = (rel: string) => {
        try {
          const p = path.join(REPO, rel);
          return fs.statSync(p).isFile() ? fs.readFileSync(p, "utf8") : null;
        } catch {
          return null;
        }
      };
      const reading = routesReadingContentFiles(entries, read);
      // Was > 100 while each notes subject had its own route files; one shared set since
      // ARCHITECTURE_SPEC.md 1.7 (25 routes then). The floor only proves the walk found them.
      expect(reading.length).toBeGreaterThan(20);
      expect(reading).toEqual(
        expect.arrayContaining([
          "src/app/notes/[slug]/page.tsx",
          "src/app/notes/[slug]/[chapterSlug]/page.tsx",
          "src/app/notes/[slug]/[chapterSlug]/[subtopicSlug]/page.tsx",
        ])
      );
      const uncovered = reading.filter((e) => !routes.globs.some((g) => globCovers(g, routePathOf(e))));
      expect(uncovered, "add a glob for these routes to src/lib/notes/contentFileRoutes.json").toEqual([]);

      // The Visuals gallery's data files (step 4) go to `galleryGlobs`.
      const galleryReading = routesReading(entries, read, GALLERY_SOURCE);
      expect(galleryReading.length).toBeGreaterThan(0);
      const galleryUncovered = galleryReading.filter((e) => !routes.galleryGlobs.some((g) => globCovers(g, routePathOf(e))));
      expect(galleryUncovered, "add a glob for these routes to galleryGlobs in src/lib/notes/contentFileRoutes.json").toEqual([]);
    },
    60_000,
  );

  it("next.config.mjs gives the content files to those globs", () => {
    const config = fs.readFileSync(path.join(REPO, "next.config.mjs"), "utf8");
    expect(config).toMatch(/contentFileRoutes\.json/);
    expect(config).toMatch(/generated\/notes-content\/\*\*/);
    expect(config).toMatch(/generated\/gallery-content\/\*\*/);
    expect(config).toMatch(/galleryGlobs/);
  });

  it("the build writes the content files before Next builds", () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(REPO, "package.json"), "utf8"));
    expect(pkg.scripts.build).toMatch(/^tsx --no-cache scripts\/notes\/gen-content-files\.ts && next build\b/);
  });
});
