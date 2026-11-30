/**
 * No `process.cwd()` path the build cannot follow.
 *
 * WHY (2026-11-30): the notes reader built its folder as `path.join(process.cwd(), FOLDER[set])`.
 * Turbopack cannot resolve that while building, so it traced THE WHOLE PROJECT into every route
 * that reads notes ("Dynamic filesystem access causes tracing of the whole project"), and the
 * production deploy failed: the Vercel function api/chat/progress came to 575.72 MB against a
 * 250 MB limit (deploy run 46409744662). The live site stayed on the previous version.
 *
 * A `process.cwd()` path is safe when every other part is a string literal (the tracer scopes it
 * to that folder), or when it carries Turbopack's opt-out comment `/*turbopackIgnore: true*\/` and
 * the files it reads ship another way (next.config.mjs `outputFileTracingIncludes`).
 */
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

const REPO = path.resolve(__dirname, "..");

function sourceFiles(): string[] {
  const out: string[] = [];
  (function walk(rel: string) {
    for (const n of fs.readdirSync(path.join(REPO, rel))) {
      const r = `${rel}/${n}`;
      if (fs.statSync(path.join(REPO, r)).isDirectory()) walk(r);
      else if (/\.(tsx?|mjs|js)$/.test(n)) out.push(r);
    }
  })("src");
  return out;
}

/** `join(process.cwd(), "a", "b")`, `path.resolve(process.cwd(), 'x')`: only literals after it. */
const ALL_LITERAL = /\b(?:path\.)?(?:join|resolve)\(\s*process\.cwd\(\)\s*(?:,\s*(?:"[^"]*"|'[^']*'|`[^`$]*`)\s*)*\)/;
const OPTED_OUT = /\/\*\s*turbopackIgnore:\s*true\s*\*\/\s*process\.cwd\(\)/;

function unsafeCwdLines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .filter((line) => line.includes("process.cwd()") && !/^\s*(\/\/|\*)/.test(line))
    .filter((line) => !ALL_LITERAL.test(line) && !OPTED_OUT.test(line));
}

describe("unsafeCwdLines", () => {
  it("accepts a literal-only path and an opted-out one", () => {
    expect(unsafeCwdLines(`const d = join(process.cwd(), "src", "lib", "fonts");`)).toEqual([]);
    expect(unsafeCwdLines(`const d = path.join(process.cwd(), 'src/app/x.tsx');`)).toEqual([]);
    expect(unsafeCwdLines(`const d = path.join(/*turbopackIgnore: true*/ process.cwd(), "generated", set);`)).toEqual([]);
  });

  it("flags a path built from a variable or a lookup, as the notes reader did", () => {
    expect(unsafeCwdLines(`const dir = process.env.X || path.join(process.cwd(), FOLDER[set]);`)).toHaveLength(1);
    expect(unsafeCwdLines(`readFile(path.join(process.cwd(), dir, name))`)).toHaveLength(1);
    expect(unsafeCwdLines("const p = `${process.cwd()}/data/${name}`;")).toHaveLength(1);
  });
});

describe("the site's source", () => {
  it("has no process.cwd() path the build would trace the whole project for", () => {
    const offenders: string[] = [];
    for (const f of sourceFiles()) {
      for (const line of unsafeCwdLines(fs.readFileSync(path.join(REPO, f), "utf8"))) offenders.push(`${f}: ${line.trim()}`);
    }
    expect(offenders).toEqual([]);
  });
});
