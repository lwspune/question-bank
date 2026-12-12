// AWS PRODUCTION: delete the stored pages of old builds (cost, owner 2026-12-11).
//
//   node scripts/aws/prune-cache.mjs <bucket> <current build id> [--dry] [--budget-seconds=N]
//
// Every deploy uploads its stored pages (4.9 GB, ~20,700 files on 2026-12-10) under
// `_cache/<build id>/` and `_cache/__fetch/<build id>/` (OpenNext s3-lite keys by OPEN_NEXT_BUILD_ID,
// which is new for every build), and nothing deleted an old build's: the bucket grew by that much on
// every deploy. Run by prod-deploy.sh AFTER the stack update and the tag seed succeed, it keeps the
// live build and the one live before it (old server copies can run a short while after the switch)
// and deletes the rest. S3 does not charge for deletes.
//
// HOW (2026-12-12): its own workflow step, after the Page check, never failing the run. Each folder
// goes in bulk delete-objects calls of 1,000 keys; `aws s3 rm --recursive` deleted one file at a
// time (8-16 minutes a folder) and the first run hit the deploy step's 45-minute limit 3 folders
// into 18. A time budget (default 600 s) stops it starting a new folder; the rest waits for the
// next deploy, which plans again from the bucket.
//
// Which build was live before is read from a record in the bucket (`_deploys/live-build.txt`),
// written here before anything is deleted, so a deletion that fails half way still leaves the
// right record for the next deploy. With no record yet (the first run), the newest other build by
// upload time is kept instead. A build that failed to deploy is never recorded, so it goes too.
//
// The DynamoDB tag rows of old builds are deliberately LEFT: deleting a row is billed like writing
// it (~$0.08 a build), and the rows are small, well inside DynamoDB's 25 GB of free storage. The
// deploy prints the table's size so a change there is seen.
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

export const RECORD_KEY = "_deploys/live-build.txt";
const ID_RE = /^[A-Za-z0-9_-]+$/;
const isBuildId = (id) => typeof id === "string" && ID_RE.test(id) && id !== "__fetch";

/**
 * @param {{ current: string, previous: string | null, builds: { id: string, lastModified: string }[], fetchBuilds: string[] }} input
 * @returns {{ keep: string[], delete: string[], skipped: string[] }}
 */
export function planPrune({ current, previous, builds, fetchBuilds }) {
  if (!isBuildId(current)) throw new Error(`not a build id: ${JSON.stringify(current)}`);
  if (previous != null && !isBuildId(previous)) throw new Error(`recorded build is not a build id: ${JSON.stringify(previous)}`);
  if (!builds.some((b) => b.id === current)) throw new Error(`this build's pages (${current}) are not in the bucket; deleting nothing`);

  const skipped = [];
  const valid = builds.filter((b) => (isBuildId(b.id) ? true : (skipped.push(b.id), false)));
  const fetchValid = fetchBuilds.filter((id) => (isBuildId(id) ? true : (skipped.push(id), false)));

  let before = previous && previous !== current ? previous : null;
  if (!before) {
    const others = valid.filter((b) => b.id !== current).sort((a, b) => b.lastModified.localeCompare(a.lastModified));
    before = others[0]?.id ?? null;
  }
  const keep = before ? [current, before] : [current];

  const del = [
    ...valid.filter((b) => !keep.includes(b.id)).map((b) => `_cache/${b.id}/`),
    ...fetchValid.filter((id) => !keep.includes(id)).map((id) => `_cache/__fetch/${id}/`),
  ];
  return { keep, delete: del, skipped };
}

/**
 * execFileSync keeps 1 MB of output by default; one build's key listing (~20,700 stored pages) is
 * more, and the first bulk prune died on it with ENOBUFS (2026-12-12).
 * @type {import("node:child_process").ExecFileSyncOptionsWithStringEncoding}
 */
export const AWS_EXEC_OPTIONS = { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 512 * 1024 * 1024 };

const aws = (args) => execFileSync("aws", args, AWS_EXEC_OPTIONS);

/** S3 deletes at most 1,000 keys a request. */
export function batches(keys, size = 1000) {
  const out = [];
  for (let i = 0; i < keys.length; i += size) out.push(keys.slice(i, i + size));
  return out;
}

/** The `--delete` body for one delete-objects request. */
export function deleteRequest(keys) {
  return JSON.stringify({ Objects: keys.map((Key) => ({ Key })), Quiet: true });
}

/**
 * Delete folders in order until the budget is spent: a folder already started finishes, no new one
 * starts past the budget.
 * @param {string[]} folders
 * @param {{ deleteFolder: (p: string) => void, now: () => number, budgetMs: number }} io
 * @returns {{ deleted: string[], left: string[] }}
 */
export function runPrune(folders, { deleteFolder, now, budgetMs }) {
  const start = now();
  const deleted = [];
  for (const [i, p] of folders.entries()) {
    if (now() - start >= budgetMs) return { deleted, left: folders.slice(i) };
    deleteFolder(p);
    deleted.push(p);
  }
  return { deleted, left: [] };
}

function deleteFolder(bucket, prefix) {
  const keys = JSON.parse(aws(["s3api", "list-objects-v2", "--bucket", bucket, "--prefix", prefix, "--query", "Contents[].Key", "--output", "json"]) || "null") ?? [];
  const dir = mkdtempSync(join(tmpdir(), "prune-"));
  const body = join(dir, "delete.json");
  try {
    for (const b of batches(keys)) {
      writeFileSync(body, deleteRequest(b));
      const errors = JSON.parse(aws(["s3api", "delete-objects", "--bucket", bucket, "--delete", `file://${body}`, "--query", "Errors", "--output", "json"]) || "null");
      if (errors && errors.length) throw new Error(`${prefix}: ${errors.length} keys not deleted, first: ${JSON.stringify(errors[0])}`);
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
  return keys.length;
}

function folders(bucket, prefix) {
  const out = aws(["s3api", "list-objects-v2", "--bucket", bucket, "--prefix", prefix, "--delimiter", "/", "--query", "CommonPrefixes[].Prefix", "--output", "json"]);
  return (JSON.parse(out || "null") ?? []).map((p) => p.slice(prefix.length).replace(/\/$/, ""));
}

function firstUpload(bucket, id) {
  const out = aws(["s3api", "list-objects-v2", "--bucket", bucket, "--prefix", `_cache/${id}/`, "--max-items", "1", "--query", "Contents[0].LastModified", "--output", "text"]);
  return out.trim() === "None" ? "" : out.trim();
}

function readRecord(bucket) {
  try {
    return aws(["s3", "cp", `s3://${bucket}/${RECORD_KEY}`, "-"]).trim() || null;
  } catch {
    return null;
  }
}

function main() {
  const [bucket, current, ...flags] = process.argv.slice(2);
  if (!bucket || !current) throw new Error("usage: prune-cache.mjs <bucket> <current build id> [--dry] [--budget-seconds=N]");
  const dry = flags.includes("--dry");
  const budgetFlag = flags.find((f) => f.startsWith("--budget-seconds="));
  const budgetMs = 1000 * (budgetFlag ? Number(budgetFlag.split("=")[1]) : 600);
  if (!(budgetMs > 0)) throw new Error(`bad --budget-seconds: ${budgetFlag}`);
  const previous = readRecord(bucket);
  const ids = folders(bucket, "_cache/").filter((id) => id !== "__fetch");
  const builds = ids.map((id) => ({ id, lastModified: firstUpload(bucket, id) }));
  const fetchBuilds = folders(bucket, "_cache/__fetch/");
  const plan = planPrune({ current, previous, builds, fetchBuilds });
  console.log(`stored pages: ${builds.length} builds in the bucket; record said ${previous ?? "nothing"}; keeping ${plan.keep.join(" + ")}; deleting ${plan.delete.length} folders${dry ? " (dry run)" : ""}`);
  if (plan.skipped.length) console.log(`left alone (not build ids): ${plan.skipped.map((s) => JSON.stringify(s)).join(" ")}`);
  if (dry) {
    for (const p of plan.delete) console.log(`  would delete ${p}`);
    return;
  }
  execFileSync("aws", ["s3", "cp", "-", `s3://${bucket}/${RECORD_KEY}`, "--only-show-errors"], { input: current, stdio: ["pipe", "inherit", "inherit"] });
  const r = runPrune(plan.delete, {
    deleteFolder: (p) => {
      const t = Date.now();
      const n = deleteFolder(bucket, p);
      console.log(`  deleted ${p} (${n} files, ${Math.round((Date.now() - t) / 1000)} s)`);
    },
    now: () => Date.now(),
    budgetMs,
  });
  if (r.left.length) console.log(`time budget spent: ${r.left.length} folders left for the next deploy`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) main();
