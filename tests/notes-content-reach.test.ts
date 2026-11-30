/**
 * The routes that carry the notes content in their server bundle can only go DOWN.
 * (CLOUDFLARE_MOVE_SPEC.md Phase 2: the notes move out of the code into data files.)
 *
 * The baseline, scripts/notes/content-reach-baseline.json, lists every route file that reaches
 * the notes content today and which kinds (scripts/lib/notesContentReach.ts says why each kind
 * counts). A route that starts reaching it fails here. A route that stops reaching it fails too,
 * so the baseline never keeps a stale entry: run `npm run notes:content-reach -- --update`.
 */
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { compareReach, contentReachByEntry, isRouteEntryName } from "../scripts/lib/notesContentReach";

function memFs(files: Record<string, string>) {
  return (p: string) => (p in files ? files[p] : null);
}

describe("contentReachByEntry", () => {
  it("names each kind an entry reaches, through any number of files", () => {
    const read = memFs({
      "src/app/a/page.tsx": `import { x } from "@/lib/x";`,
      "src/app/b/route.ts": `const load = () => import("@/lib/gallery/subjects/nda-maths.generated");`,
      "src/app/c/page.tsx": `import { y } from "@/lib/y";`,
      "src/lib/x.ts": `import { NOTES_CHAPTERS } from "@/lib/notes/chapters";`,
      "src/lib/notes/chapters.ts": `import { S } from "@/app/notes/nda-maths/statistics/_data";`,
      "src/app/notes/nda-maths/statistics/_data/index.ts": `export const S = 1;`,
      "src/lib/gallery/subjects/nda-maths.generated.ts": ``,
      "src/lib/y.ts": `export const y = 1;`,
    });
    expect(contentReachByEntry(["src/app/a/page.tsx", "src/app/b/route.ts", "src/app/c/page.tsx"], read)).toEqual({
      // The registry is itself content, so the walk stops there: the text behind it is implied.
      "src/app/a/page.tsx": ["registry"],
      "src/app/b/route.ts": ["gallery data"],
    });
  });

  it("does not count a type-only import, which never reaches a bundle", () => {
    const read = memFs({
      "src/app/a/page.tsx": `import type { NotesChapterRegistration } from "@/lib/notes/chapters";`,
      "src/lib/notes/chapters.ts": ``,
    });
    expect(contentReachByEntry(["src/app/a/page.tsx"], read)).toEqual({});
  });

  it("does not follow a development-only file, which a production build never reaches", () => {
    const read = memFs({
      "src/app/a/page.tsx": `import { loadChapterContent } from "@/lib/notes/chapterSource";`,
      "src/lib/notes/chapterSource.ts": `if (process.env.NODE_ENV !== "production") { await import("./chapterLoaders.generated"); }`,
      "src/lib/notes/chapterLoaders.generated.ts": `const l = () => import("@/app/notes/nda-maths/statistics/_data");`,
      "src/app/notes/nda-maths/statistics/_data/index.ts": ``,
    });
    expect(contentReachByEntry(["src/app/a/page.tsx"], read)).toEqual({});
  });

  it("does not count guide `_data`, which is not notes content", () => {
    const read = memFs({
      "src/app/guide/x/page.tsx": `import { D } from "../_data";`,
      "src/app/guide/_data/index.ts": ``,
    });
    expect(contentReachByEntry(["src/app/guide/x/page.tsx"], read)).toEqual({});
  });
});

describe("isRouteEntryName", () => {
  it("knows the App Router's route files and nothing else", () => {
    for (const n of ["page.tsx", "route.ts", "layout.tsx", "sitemap.ts", "opengraph-image.tsx", "not-found.tsx"]) expect(isRouteEntryName(n), n).toBe(true);
    for (const n of ["NotesSubtopicPage.tsx", "page.test.tsx", "helpers.ts", "_data.ts"]) expect(isRouteEntryName(n), n).toBe(false);
  });
});

describe("compareReach", () => {
  it("separates new reach from reach that went away", () => {
    const r = compareReach(
      { "src/app/a/page.tsx": ["registry", "notes text"], "src/app/c/page.tsx": ["gallery data"] },
      { "src/app/a/page.tsx": ["registry"], "src/app/b/page.tsx": ["notes text"] },
    );
    expect(r.worse).toEqual(["src/app/a/page.tsx: now reaches notes text", "src/app/c/page.tsx: now reaches gallery data"]);
    expect(r.better).toEqual(["src/app/b/page.tsx: no longer reaches notes text"]);
  });
});

// The real repository against the committed baseline.
const REPO = path.resolve(__dirname, "..");
const BASELINE = path.join(REPO, "scripts/notes/content-reach-baseline.json");

function routeEntries(): string[] {
  const out: string[] = [];
  (function walk(rel: string) {
    for (const n of fs.readdirSync(path.join(REPO, rel))) {
      const r = `${rel}/${n}`;
      if (fs.statSync(path.join(REPO, r)).isDirectory()) walk(r);
      else if (isRouteEntryName(n)) out.push(r);
    }
  })("src/app");
  if (fs.existsSync(path.join(REPO, "src/middleware.ts"))) out.push("src/middleware.ts");
  return out.sort();
}

const cache = new Map<string, string | null>();
function readRepoFile(rel: string): string | null {
  if (cache.has(rel)) return cache.get(rel)!;
  let v: string | null = null;
  try {
    const p = path.join(REPO, rel);
    v = fs.statSync(p).isFile() ? fs.readFileSync(p, "utf8") : null;
  } catch {
    v = null;
  }
  cache.set(rel, v);
  return v;
}

describe("the routes that carry the notes content", () => {
  it(
    "only go down: matches scripts/notes/content-reach-baseline.json (`npm run notes:content-reach -- --update` after removing reach)",
    () => {
      const current = contentReachByEntry(routeEntries(), readRepoFile);
      const baseline = JSON.parse(fs.readFileSync(BASELINE, "utf8")).routes as Record<string, string[]>;
      const { worse, better } = compareReach(current, baseline);
      expect(worse, "these routes now carry notes content in their bundle (Phase 2 is taking it out)").toEqual([]);
      expect(better, "these routes no longer carry it: good. Run `npm run notes:content-reach -- --update`").toEqual([]);
    },
    60_000,
  );
});
