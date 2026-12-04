import { describe, it, expect } from "vitest";
import { trustPolicy, TRUSTED_BRANCHES } from "../scripts/aws/trust-policy.mjs";

/**
 * The deploy role (github-deploy-pyqvault) is assumed by GitHub Actions through OIDC. Since the
 * switch (2026-12-04) a push to main deploys AWS, so main must be trusted; nothing else is (no
 * pull requests, no other branch, no other repository).
 */
describe("deploy role trust", () => {
  const p = trustPolicy("094813111570");
  const s = p.Statement[0];

  it("trusts GitHub's OIDC provider in this account, web identity only", () => {
    expect(s.Effect).toBe("Allow");
    expect(s.Principal.Federated).toBe("arn:aws:iam::094813111570:oidc-provider/token.actions.githubusercontent.com");
    expect(s.Action).toBe("sts:AssumeRoleWithWebIdentity");
    expect(s.Condition.StringEquals["token.actions.githubusercontent.com:aud"]).toBe("sts.amazonaws.com");
  });

  it("names main and lab/aws of this repository exactly, with no wildcard", () => {
    expect(TRUSTED_BRANCHES).toEqual(["main", "lab/aws"]);
    expect(s.Condition.StringEquals["token.actions.githubusercontent.com:sub"]).toEqual([
      "repo:lwspune/question-bank:ref:refs/heads/main",
      "repo:lwspune/question-bank:ref:refs/heads/lab/aws",
    ]);
    expect(JSON.stringify(p)).not.toContain("*");
    expect(Object.keys(s.Condition)).toEqual(["StringEquals"]);
  });
});
