// The read-only role the daily cost email uses (github-costs-pyqvault, .github/workflows/aws-costs.yml).
// Kept apart from the deploy role on purpose: the cost job never holds deploy rights, and the deploy
// role is not widened to read billing. It can read costs and the forecast, nothing else, and only
// GitHub runs of this repository on main may use it (scheduled runs always run on main).
//   node scripts/aws/costs-role.mjs <account id> <outdir>   -> trust.json + permissions.json
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const COSTS_ROLE_NAME = "github-costs-pyqvault";
const REPO = "lwspune/question-bank";
const OIDC = "token.actions.githubusercontent.com";

export function costsTrustPolicy(account) {
  return {
    Version: "2012-10-17",
    Statement: [
      {
        Effect: "Allow",
        Principal: { Federated: `arn:aws:iam::${account}:oidc-provider/${OIDC}` },
        Action: "sts:AssumeRoleWithWebIdentity",
        Condition: {
          StringEquals: {
            [`${OIDC}:aud`]: "sts.amazonaws.com",
            [`${OIDC}:sub`]: [`repo:${REPO}:ref:refs/heads/main`],
          },
        },
      },
    ],
  };
}

// Cost Explorer has no resource-level permissions, so Resource must be "*".
export function costsPermissionPolicy() {
  return {
    Version: "2012-10-17",
    Statement: [
      {
        Sid: "ReadCostsOnly",
        Effect: "Allow",
        Action: ["ce:GetCostAndUsage", "ce:GetCostForecast"],
        Resource: "*",
      },
    ],
  };
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop())) {
  const [account, outdir] = process.argv.slice(2);
  if (!/^\d{12}$/.test(account ?? "") || !outdir) {
    console.error("usage: costs-role.mjs <12-digit account id> <outdir>");
    process.exit(2);
  }
  mkdirSync(outdir, { recursive: true });
  writeFileSync(join(outdir, "trust.json"), JSON.stringify(costsTrustPolicy(account), null, 2));
  writeFileSync(join(outdir, "permissions.json"), JSON.stringify(costsPermissionPolicy(), null, 2));
  console.log(`wrote trust.json + permissions.json for ${COSTS_ROLE_NAME}`);
}
