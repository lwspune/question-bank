/**
 * A static import-graph walker for gate rules that name the files a script
 * READS. Pure: the filesystem is injected, so the spec runs on an in-memory
 * map and the real walk (tests/notes-lint-import-roots.test.ts) plugs in fs.
 *
 * Resolves what tsx resolves for this repo: relative specifiers, the `@/`
 * alias → `src/`, extension-less imports (.ts / .tsx / index.ts / index.tsx).
 * Bare specifiers (`node:fs`, packages) are not files of ours and are skipped.
 * `import type` and `export … from` count — a type-only import still names a
 * file whose change can break the importer.
 */
import { describe, it, expect } from "vitest";
import { collectImports, entriesReaching } from "../scripts/lib/importGraph";

function memFs(files: Record<string, string>) {
  return (p: string) => (p in files ? files[p] : null);
}

describe("collectImports", () => {
  it("walks relative imports transitively and returns every reached file", () => {
    const read = memFs({
      "scripts/x.ts": `import { a } from "./lib/a";`,
      "scripts/lib/a.ts": `import { b } from "../../src/lib/b";`,
      "src/lib/b.ts": `export const b = 1;`,
    });
    expect([...collectImports("scripts/x.ts", read)].sort()).toEqual([
      "scripts/lib/a.ts",
      "src/lib/b.ts",
    ]);
  });

  it("resolves the @/ alias to src/", () => {
    const read = memFs({
      "scripts/x.ts": `import { c } from "@/lib/notes/chapters";`,
      "src/lib/notes/chapters.ts": ``,
    });
    expect([...collectImports("scripts/x.ts", read)]).toEqual(["src/lib/notes/chapters.ts"]);
  });

  it("tries .ts, .tsx, /index.ts and /index.tsx for an extension-less specifier", () => {
    const read = memFs({
      "src/a.ts": `import "./b"; import "./c"; import "./d"; import "./e";`,
      "src/b.ts": ``,
      "src/c.tsx": ``,
      "src/d/index.ts": ``,
      "src/e/index.tsx": ``,
    });
    expect([...collectImports("src/a.ts", read)].sort()).toEqual([
      "src/b.ts",
      "src/c.tsx",
      "src/d/index.ts",
      "src/e/index.tsx",
    ]);
  });

  it("counts `import type` and `export … from` re-exports", () => {
    const read = memFs({
      "src/a.ts": `import type { T } from "./types";\nexport { x } from "./x";\nexport * from "./y";`,
      "src/types.ts": ``,
      "src/x.ts": ``,
      "src/y.ts": ``,
    });
    expect([...collectImports("src/a.ts", read)].sort()).toEqual([
      "src/types.ts",
      "src/x.ts",
      "src/y.ts",
    ]);
  });

  it("handles multi-line import lists and single-quoted specifiers", () => {
    const read = memFs({
      "src/a.ts": `import {\n  one,\n  two,\n} from './b';\nimport { three } from "./c";`,
      "src/b.ts": ``,
      "src/c.ts": ``,
    });
    expect([...collectImports("src/a.ts", read)].sort()).toEqual(["src/b.ts", "src/c.ts"]);
  });

  it("skips bare specifiers — packages and node builtins are not our files", () => {
    const read = memFs({
      "src/a.ts": `import fs from "node:fs";\nimport { createClient } from "@supabase/supabase-js";\nimport "./b";`,
      "src/b.ts": ``,
    });
    expect([...collectImports("src/a.ts", read)]).toEqual(["src/b.ts"]);
  });

  it("does not loop on a cycle and visits each file once", () => {
    const read = memFs({
      "src/a.ts": `import "./b";`,
      "src/b.ts": `import "./a";`,
    });
    expect([...collectImports("src/a.ts", read)]).toEqual(["src/b.ts"]);
  });

  it("reports an unresolvable relative import rather than silently dropping it", () => {
    const read = memFs({ "src/a.ts": `import "./missing";` });
    expect(() => collectImports("src/a.ts", read)).toThrow(/src\/a\.ts.*\.\/missing/);
  });

  it("normalises `..` segments and does not escape the repo root", () => {
    const read = memFs({
      "scripts/deep/x.ts": `import "../../src/lib/b";`,
      "src/lib/b.ts": ``,
    });
    expect([...collectImports("scripts/deep/x.ts", read)]).toEqual(["src/lib/b.ts"]);
  });

  it("with valueOnly, skips type-only imports and re-exports — they never reach a bundle", () => {
    const read = memFs({
      "src/a.ts":
        `import type { T } from "./types";
` +
        `export type { U } from "./more-types";
` +
        `import { type V, w } from "./mixed";
` +
        `import {
  x,
} from "./x";`,
      "src/types.ts": ``,
      "src/more-types.ts": ``,
      "src/mixed.ts": ``,
      "src/x.ts": ``,
    });
    expect([...collectImports("src/a.ts", read, { valueOnly: true })].sort()).toEqual([
      "src/mixed.ts",
      "src/x.ts",
    ]);
  });

  it("without valueOnly, still counts type-only imports (the default the lint guard relies on)", () => {
    const read = memFs({ "src/a.ts": `import type { T } from "./types";`, "src/types.ts": `` });
    expect([...collectImports("src/a.ts", read)]).toEqual(["src/types.ts"]);
  });
});

/**
 * Which of many entries reach a target file? collectImports answers one entry at a time and
 * re-walks the shared graph each time (20 s for the 663 route files of src/app, 2026-11-30).
 * entriesReaching walks each file once and remembers the answer.
 */
describe("entriesReaching", () => {
  const isTarget = (f: string) => f.includes("/_data/");

  it("returns the entries whose imports reach a target, directly or through other files", () => {
    const read = memFs({
      "src/app/a/page.tsx": `import { x } from "@/lib/x";`,
      "src/app/b/page.tsx": `import { y } from "@/lib/y";`,
      "src/app/c/page.tsx": `import { data } from "../../notes/n/_data";`,
      "src/lib/x.ts": `import { data } from "@/notes/n/_data";`,
      "src/lib/y.ts": `export const y = 1;`,
      "src/notes/n/_data/index.ts": `export const data = 1;`,
    });
    expect(entriesReaching(["src/app/a/page.tsx", "src/app/b/page.tsx", "src/app/c/page.tsx"], read, isTarget)).toEqual([
      "src/app/a/page.tsx",
      "src/app/c/page.tsx",
    ]);
  });

  it("counts a dynamic import(), which still puts the target in the bundle", () => {
    const read = memFs({
      "src/app/a/page.tsx": `const m = () => import("@/notes/n/_data");`,
      "src/notes/n/_data/index.ts": ``,
    });
    expect(entriesReaching(["src/app/a/page.tsx"], read, isTarget)).toEqual(["src/app/a/page.tsx"]);
  });

  it("ends on an import cycle and still finds a target behind it", () => {
    const read = memFs({
      "src/app/a/page.tsx": `import "@/lib/p";`,
      "src/app/b/page.tsx": `import "@/lib/q";`,
      "src/lib/p.ts": `import "./q"; import "@/notes/n/_data";`,
      "src/lib/q.ts": `import "./p";`,
      "src/notes/n/_data/index.ts": ``,
    });
    expect(entriesReaching(["src/app/a/page.tsx", "src/app/b/page.tsx"], read, isTarget)).toEqual([
      "src/app/a/page.tsx",
      "src/app/b/page.tsx",
    ]);
  });

  it("with valueOnly, a type-only import does not reach", () => {
    const read = memFs({
      "src/app/a/page.tsx": `import type { T } from "@/notes/n/_data";`,
      "src/notes/n/_data/index.ts": ``,
    });
    expect(entriesReaching(["src/app/a/page.tsx"], read, isTarget, { valueOnly: true })).toEqual([]);
    expect(entriesReaching(["src/app/a/page.tsx"], read, isTarget)).toEqual(["src/app/a/page.tsx"]);
  });

  it("does not read past a target (a target is a leaf)", () => {
    const seen: string[] = [];
    const files: Record<string, string> = {
      "src/app/a/page.tsx": `import "@/notes/n/_data";`,
      "src/notes/n/_data/index.ts": `import "./big";`,
    };
    const read = (p: string) => {
      seen.push(p);
      return p in files ? files[p] : null;
    };
    entriesReaching(["src/app/a/page.tsx"], read, isTarget);
    expect(seen.filter((p) => p.includes("big"))).toEqual([]);
  });

  it("agrees with collectImports on every entry", () => {
    const files: Record<string, string> = {
      "src/app/a/page.tsx": `import "@/lib/p";`,
      "src/app/b/page.tsx": `import "@/lib/r";`,
      "src/app/c/page.tsx": `import "@/lib/q";`,
      "src/lib/p.ts": `import "./q";`,
      "src/lib/q.ts": `import "./p"; import "@/notes/n/_data";`,
      "src/lib/r.ts": ``,
      "src/notes/n/_data/index.ts": ``,
    };
    const read = memFs(files);
    const entries = Object.keys(files).filter((f) => f.startsWith("src/app/"));
    const slow = entries.filter((e) => [...collectImports(e, read)].some(isTarget));
    expect(entriesReaching(entries, read, isTarget)).toEqual(slow);
  });

  it("throws on an import that resolves to nothing, as collectImports does", () => {
    const read = memFs({ "src/app/a/page.tsx": `import "@/lib/missing";` });
    expect(() => entriesReaching(["src/app/a/page.tsx"], read, isTarget)).toThrow(/nothing resolves/);
  });
});
