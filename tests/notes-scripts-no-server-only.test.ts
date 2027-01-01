/**
 * The notes generators and checks run under tsx, where `import "server-only"` does not resolve
 * (it is an alias Next's build provides; vitest stubs it, so a unit test cannot see the failure).
 * On 2026-11-30 step 2 of CLOUDFLARE_MOVE_SPEC.md Phase 2 marked the chapter reader server-only,
 * and `npm run notes:chapter-loaders` crashed with "Cannot find module 'server-only'" because it
 * reaches that reader through chapterIndexBuild -> formula/chapterPages -> chapterIndex. No gate
 * runs the generators, so nothing caught it. This walks each script's imports instead.
 */
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { collectImports } from "../scripts/lib/importGraph";

const REPO = path.resolve(__dirname, "..");
const SCRIPTS = [
  "scripts/notes/gen-chapter-loaders.ts",
  "scripts/notes/gen-content-files.ts",
  "scripts/notes/gen-nav-index.ts",
  "scripts/notes/check-build.ts",
  "scripts/notes/content-reach.ts",
  "scripts/notes/parity-pages.ts",
  "scripts/chat/gen-notes-data.ts",
  // Not scripts/gallery/gen-index.ts: it writes `import("./subjects/${...}")` lines as TEXT into
  // its output, which this regex scanner reads as an import it cannot resolve.
];

const read = (rel: string) => {
  try {
    const p = path.join(REPO, rel);
    return fs.statSync(p).isFile() ? fs.readFileSync(p, "utf8") : null;
  } catch {
    return null;
  }
};
const SERVER_ONLY = /^\s*import\s+["']server-only["']/m;

describe("notes scripts can run under tsx", () => {
  for (const script of SCRIPTS) {
    it(`${script} reaches no file that imports "server-only"`, () => {
      expect(read(script), `${script} exists`).not.toBeNull();
      const offenders = [...collectImports(script, read, { valueOnly: true })].filter((f) => SERVER_ONLY.test(read(f) ?? ""));
      expect(offenders).toEqual([]);
    }, 240_000); // 13,000 files: 29 s alone, over 60 s beside the full suite (2027-01-01)
  }
});
