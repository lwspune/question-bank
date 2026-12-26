/**
 * Which pushes skip the build and only publish the notes (ARCHITECTURE_SPEC.md 1.5).
 *
 * A push whose every changed file is notes DATA (`src/app/notes/**\/_data/**`) or the generated
 * sitemap dates needs no new server: the live pages read the notes from the database, and no
 * server route carries the `_data` files (scripts/notes/content-reach-baseline.json, count 0,
 * kept by tests/notes-content-reach.test.ts). The same list sits in three places, and this test
 * keeps them equal: the rule here, aws-prod.yml's `paths-ignore` (the build skips) and
 * notes-publish.yml's `paths` (the publish runs).
 */
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { NOTES_ONLY_GLOBS, isNotesOnlyPush } from "../scripts/lib/notesOnlyPush";

const REPO = path.resolve(__dirname, "..");

describe("isNotesOnlyPush", () => {
  it("is true when every file is notes data", () => {
    expect(isNotesOnlyPush(["src/app/notes/nda-maths/statistics/_data/dispersion.ts"])).toBe(true);
    expect(isNotesOnlyPush(["src/app/notes/nda-maths/statistics/_data/index.ts", "src/app/notes/nda-maths/vectors/_data/dot.ts"])).toBe(true);
  });

  it("is false for the sitemap dates file: since 2026-12-26 it holds guide dates only (notes dates are in the database)", () => {
    expect(isNotesOnlyPush(["src/app/notes/nda-maths/statistics/_data/index.ts", "src/lib/seo/contentDates.generated.ts"])).toBe(false);
  });

  it("is false when any file is code, a route, a component or a generated index", () => {
    const data = "src/app/notes/nda-maths/statistics/_data/dispersion.ts";
    for (const other of [
      "src/app/notes/nda-maths/page.tsx",
      "src/app/notes/_components/NotesSubtopicPage.tsx",
      "src/app/notes/_types.ts",
      "src/lib/notes/notesNavIndex.generated.ts",
      "src/lib/notes/chapters.ts",
      "package.json",
      "src/app/notesX/_data/a.ts",
    ]) {
      expect(isNotesOnlyPush([data, other]), other).toBe(false);
    }
  });

  it("is false for an empty change (nothing to publish, nothing to skip)", () => {
    expect(isNotesOnlyPush([])).toBe(false);
  });
});

describe("the three copies of the list agree", () => {
  const yamlList = (file: string, key: string) => {
    // A Windows checkout writes the workflows with CRLF; the hook runs this test there.
    const text = fs.readFileSync(path.join(REPO, file), "utf8").replace(/\r\n/g, "\n");
    const m = new RegExp(`\\n\\s+${key}:\\n((?:\\s+- .+\\n)+)`).exec(text);
    expect(m, `${file} has no ${key} list`).not.toBeNull();
    return m![1]
      .trim()
      .split("\n")
      .map((l) => l.trim().replace(/^- /, "").replace(/^["']|["']$/g, ""));
  };

  it("aws-prod.yml skips exactly these paths", () => {
    expect(yamlList(".github/workflows/aws-prod.yml", "paths-ignore")).toEqual([...NOTES_ONLY_GLOBS]);
  });

  it("notes-publish.yml runs on exactly these paths", () => {
    expect(yamlList(".github/workflows/notes-publish.yml", "paths")).toEqual([...NOTES_ONLY_GLOBS]);
  });
});

describe("notes data stays data", () => {
  it("has no components under any _data folder (a .tsx there would need a build)", () => {
    const found: string[] = [];
    (function walk(rel: string) {
      for (const n of fs.readdirSync(path.join(REPO, rel), { withFileTypes: true })) {
        const r = `${rel}/${n.name}`;
        if (n.isDirectory()) walk(r);
        else if (r.includes("/_data/") && !r.endsWith(".ts")) found.push(r);
      }
    })("src/app/notes");
    expect(found).toEqual([]);
  });
});
