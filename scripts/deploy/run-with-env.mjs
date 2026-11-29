// Run a command with the settings from a JSON file added to its environment, so the Cloudflare
// build sees the same values as the live Worker without any `.env` file in the project (the
// adapter would compile one into the Worker's code). CLOUDFLARE_MOVE_SPEC.md Phase 1.
//
//   node scripts/deploy/run-with-env.mjs <settings.json> <command> [args...]
//
// The current environment wins over the file, so a value set on the workflow step (HOSTED_BUILD,
// NODE_OPTIONS) is never replaced by one from Vercel.
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const [file, cmd, ...args] = process.argv.slice(2);
if (!file || !cmd) {
  console.error("usage: run-with-env.mjs <settings.json> <command> [args...]");
  process.exit(2);
}
const fromFile = JSON.parse(readFileSync(file, "utf8"));
const result = spawnSync(cmd, args, {
  stdio: "inherit",
  shell: process.platform === "win32",
  env: { ...fromFile, ...process.env },
});
process.exit(result.status ?? 1);
