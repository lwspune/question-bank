/**
 * Run by .github/workflows/aws-prod.yml: write the build's settings as JSON, from GitHub secrets
 * passed in as environment variables. Prints setting NAMES only, never values. Pure core:
 * scripts/lib/buildEnv.ts.
 *
 *   npx tsx scripts/deploy/build-env.ts <out.json>
 *
 * The JSON must be written OUTSIDE the project folder ($RUNNER_TEMP): the server bundle must never
 * carry a `.env*` file, and the workflow refuses to build if one is in the project.
 */
import { writeFileSync } from "node:fs";
import { BUILD_SETTINGS, pickBuildSettings } from "../lib/buildEnv";

const [out] = process.argv.slice(2);
if (!out) {
  console.error("usage: build-env.ts <out.json>");
  process.exit(2);
}

const r = pickBuildSettings(process.env);
if (r.missing.length > 0) {
  console.error(
    `Missing GitHub secrets the build needs: ${r.missing.join(", ")}.\n` +
      "Add each one in GitHub -> Settings -> Secrets and variables -> Actions."
  );
  process.exit(1);
}
writeFileSync(out, JSON.stringify(r.env), { mode: 0o600 });

const off = BUILD_SETTINGS.optional.filter((n) => !(n in r.env));
console.log(`Build settings written: ${Object.keys(r.env).length} (${Object.keys(r.env).sort().join(", ")})`);
console.log(`Optional, not set: ${off.join(", ") || "none"}`);
