import { describe, it, expect } from "vitest";
import { readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { createRequire } from "node:module";
import nextConfig from "../next.config.mjs";
import { PDF_ROUTES } from "../scripts/aws/pdfFunction.mjs";

/**
 * Chrome's files (67 MB) go only to the routes that print a PDF.
 *
 * 2026-12-12: the AWS deploy split the four printing routes into their own function, and the main
 * server stayed at 245 MB of its 250 MB limit anyway. Next matches an `outputFileTracingIncludes`
 * key with picomatch `contains: true`, so the key "/api/export" also caught /api/export/access
 * (a permission check that prints nothing). That route stays in the main server, and so did
 * Chrome's binaries and the PDF and KaTeX fonts. This test applies Next's own rule
 * (next/dist/build/collect-build-traces.js) to every route in src/app.
 */
// The picomatch Next itself uses (it ships no type declarations).
type Matcher = (glob: string | string[], opts: { dot: boolean; contains: boolean }) => (path: string) => boolean;
const picomatch = createRequire(import.meta.url)("next/dist/compiled/picomatch") as Matcher;

const APP = join(process.cwd(), "src", "app");
const CHROME_BIN = "./node_modules/@sparticuz/chromium/bin/**";

function routeFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) return routeFiles(p);
    return /^(route|page)\.tsx?$/.test(n) ? [p] : [];
  });
}
/** src/app/api/export/route.ts -> "app/api/export/route" (the PDF_ROUTES form). */
const entryName = (file: string) => "app/" + relative(APP, file).split(sep).join("/").replace(/\.tsx?$/, "");
/** Next's normalizeAppPath: drop route groups, parallel slots and the trailing page/route. */
const routeOf = (entry: string) =>
  "/" +
  entry
    .split("/")
    .slice(1, -1)
    .filter((s) => !/^\(.*\)$/.test(s) && !s.startsWith("@"))
    .join("/");

const includes = (nextConfig.outputFileTracingIncludes ?? {}) as Record<string, string[]>;
const excludes = (nextConfig.outputFileTracingExcludes ?? {}) as Record<string, string[]>;
const keysMatching = (map: Record<string, string[]>, route: string) =>
  Object.keys(map).filter((k) => picomatch(k, { dot: true, contains: true })(route));

/** Whether a route's trace ends up with `file` (a glob from the includes), as Next decides it. */
function traces(route: string, file: string): boolean {
  const included = keysMatching(includes, route).some((k) => includes[k].includes(file));
  if (!included) return false;
  const excluded = keysMatching(excludes, route).flatMap((k) => excludes[k]);
  // Next joins each exclude onto the project root and matches the traced file's absolute path.
  const isExcluded = picomatch(excluded.map((g) => join("/root", g).split(sep).join("/")), { dot: true, contains: true });
  return !isExcluded(join("/root", file.replace(/\*\*/g, "x/y").replace(/\*/g, "x")).split(sep).join("/"));
}

const entries = routeFiles(APP).map(entryName);

describe("Chrome's files in the build traces (next.config.mjs)", () => {
  it("reach every route that prints a PDF", () => {
    for (const e of PDF_ROUTES) expect(traces(routeOf(e), CHROME_BIN), e).toBe(true);
  });

  it("reach no other route, so the main server function does not carry them", () => {
    const others = entries.filter((e) => !PDF_ROUTES.includes(e) && traces(routeOf(e), CHROME_BIN));
    expect(others).toEqual([]);
  });

  it("the PDF and KaTeX fonts stay off the routes that do not print", () => {
    const fonts = Object.values(includes)
      .flat()
      .filter((g) => /pdf\/fonts|katex\/dist/.test(g));
    expect(fonts.length).toBeGreaterThan(0);
    for (const g of fonts) {
      const others = entries.filter((e) => !PDF_ROUTES.includes(e) && traces(routeOf(e), g));
      expect(others, g).toEqual([]);
    }
  });
});
