// Who may assume the deploy role github-deploy-pyqvault: GitHub Actions runs of THIS repository on
// the branches below, through GitHub's OIDC provider. main joined on 2026-12-04, when the switch made
// a push to main deploy AWS. Exact branch names, no wildcard: a pull request or any other branch
// cannot deploy.
//   node scripts/aws/trust-policy.mjs <account id> <out.json>
import { writeFileSync } from "node:fs";

export const TRUSTED_BRANCHES = ["main", "lab/aws"];
const REPO = "lwspune/question-bank";
const OIDC = "token.actions.githubusercontent.com";

export function trustPolicy(account) {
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
            [`${OIDC}:sub`]: TRUSTED_BRANCHES.map((b) => `repo:${REPO}:ref:refs/heads/${b}`),
          },
        },
      },
    ],
  };
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop())) {
  const [account, out] = process.argv.slice(2);
  if (!/^\d{12}$/.test(account ?? "") || !out) {
    console.error("usage: trust-policy.mjs <12-digit account id> <out.json>");
    process.exit(2);
  }
  writeFileSync(out, JSON.stringify(trustPolicy(account), null, 2));
  console.log(`trusted: ${TRUSTED_BRANCHES.join(", ")}`);
}
