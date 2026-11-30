/**
 * Deploy guard, run right after the build (.github/workflows/deploy.yml): no route's
 * traced files may add up to more than Vercel's 250 MB limit. Prints the five largest
 * functions either way. Exits 1 on a problem, before anything is uploaded.
 *
 * Usage: npx tsx scripts/deploy/check-functions.ts
 *
 * Why (2026-11-30): a whole-project trace made one function 576 MB; the build passed
 * and Vercel refused the 763 MB upload 15 minutes in. Sizes come from Next's own `.nft.json` traces (paths relative to the trace),
 * plus the server's shared trace, each file counted once: an estimate of what Vercel
 * packs, close enough to catch a function several times too big.
 */
import fs from "node:fs";
import path from "node:path";
import { FUNCTION_LIMIT_BYTES, functionSizes, oversizeFunctions } from "./functionSizeCore";

const REPO = path.resolve(__dirname, "../..");
const APP = path.join(REPO, ".next/server/app");
const MB = (b: number) => `${(b / 1024 / 1024).toFixed(1)} MB`;

function readTrace(traceFile: string): string[] {
  const files = (JSON.parse(fs.readFileSync(traceFile, "utf8")).files ?? []) as string[];
  return files.map((f) => path.resolve(path.dirname(traceFile), f));
}

function traces(dir: string, out: string[] = []): string[] {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) traces(p, out);
    else if (e.name.endsWith(".js.nft.json")) out.push(p);
  }
  return out;
}

function main() {
  const problems: string[] = [];

  if (!fs.existsSync(APP)) {
    problems.push("no .next/server/app (was this a full build?)");
  } else {
    // Vercel runs app routes on Next's minimal server; fall back to the full one's trace.
    const sharedTrace = [".next/next-minimal-server.js.nft.json", ".next/next-server.js.nft.json"]
      .map((f) => path.join(REPO, f))
      .find((f) => fs.existsSync(f));
    const shared = sharedTrace ? readTrace(sharedTrace) : [];
    const sizeCache = new Map<string, number | null>();
    const sizeOf = (f: string) => {
      if (!sizeCache.has(f)) {
        try {
          const s = fs.statSync(f);
          sizeCache.set(f, s.isFile() ? s.size : 0);
        } catch {
          sizeCache.set(f, null);
        }
      }
      return sizeCache.get(f)!;
    };
    const fns = traces(APP).map((t) => ({
      name: path.relative(APP, t).replace(/\\/g, "/").replace(/\.js\.nft\.json$/, ""),
      files: [...readTrace(t), t.replace(/\.nft\.json$/, "")],
    }));
    const sizes = functionSizes(fns, shared, sizeOf);
    console.log(`functions: ${sizes.length} traced${sharedTrace ? `, plus ${shared.length} shared server files` : ", no shared server trace found"}. Largest:`);
    for (const f of sizes.slice(0, 5)) console.log(`  ${MB(f.bytes).padStart(9)}  ${f.name}${f.missing ? ` (${f.missing} traced files missing)` : ""}`);
    for (const f of oversizeFunctions(sizes)) problems.push(`${f.name} is ~${MB(f.bytes)}, over Vercel's ${MB(FUNCTION_LIMIT_BYTES)} limit`);
  }

  if (problems.length) {
    for (const p of problems.slice(0, 20)) console.log(`::error::${p}`);
    if (problems.length > 20) console.log(`::error::... and ${problems.length - 20} more`);
    process.exit(1);
  }
  console.log("function sizes: all under the limit.");
}

main();
