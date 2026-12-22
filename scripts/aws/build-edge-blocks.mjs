// Bundle the edge-blocks sync function (edgeBlocksLambda.mjs + the AWS SDK's key-value store client
// and its JavaScript SigV4a signer) into <out dir>/index.js for prod-deploy.sh to zip. Migration 0366.
//
//   node scripts/aws/build-edge-blocks.mjs <out dir>
//
// The SDK packages are devDependencies: they are in the deploy job's node_modules (npm ci) and in
// no app code. The bundle is refused when the SigV4a signer is not in it: without it every store
// call fails, and only at run time.
import { build } from "esbuild";
import { mkdirSync, readFileSync, statSync } from "node:fs";
import { delimiter, join } from "node:path";

export const SIGV4A_MARK = "AWS4-ECDSA-P256-SHA256";

const out = process.argv[2];
if (!out) {
  console.error("usage: build-edge-blocks.mjs <out dir>");
  process.exit(2);
}
mkdirSync(out, { recursive: true });
const file = join(out, "index.js");
await build({
  entryPoints: ["scripts/aws/edgeBlocksLambda.mjs"],
  bundle: true,
  platform: "node",
  target: "node22",
  format: "cjs",
  minify: true,
  legalComments: "none",
  outfile: file,
  logLevel: "warning",
  // CI resolves from node_modules; NODE_PATH lets a local check point at packages installed elsewhere.
  nodePaths: process.env.NODE_PATH ? process.env.NODE_PATH.split(delimiter) : [],
});
if (!readFileSync(file, "utf8").includes(SIGV4A_MARK)) {
  console.error(`::error::the edge-blocks bundle has no SigV4a signer (${SIGV4A_MARK} not found)`);
  process.exit(1);
}
console.log(`edge-blocks bundle: ${Math.round(statSync(file).size / 1024)} KB`);
