import { describe, it, expect } from "vitest";
import { describeDistributions } from "../scripts/aws/origin-shield.mjs";

/**
 * Origin Shield readout (owner, 2026-12-18). The cost email counts ~267k Origin Shield requests a day,
 * more than every static-file request in the request log, while prod-template.mjs turns Shield on for
 * the S3 origin only. So the LIVE setting is in doubt, for production and the lab alike. This lists
 * every distribution in the account, each origin's Shield setting and the distribution's requests in
 * the last 24 h. The repo is public: origins are named by their id only, never by host (a function URL
 * host would invite requests that skip CloudFront).
 */
const dist = (over: Record<string, unknown>) => ({
  Id: "E1",
  DomainName: "d1.cloudfront.net",
  Comment: "",
  Enabled: true,
  Aliases: { Quantity: 0 },
  Origins: { Quantity: 0, Items: [] },
  ...over,
});
const origin = (Id: string, shield?: { Enabled: boolean; OriginShieldRegion?: string }) => ({
  Id,
  DomainName: `${Id}.secret-host.example`,
  ...(shield ? { OriginShield: shield } : {}),
});

describe("describeDistributions", () => {
  const list = {
    DistributionList: {
      Items: [
        dist({
          Id: "EPROD",
          Comment: "pyqvault-prod",
          Aliases: { Quantity: 2, Items: ["www.pyqvault.com", "pyqvault.com"] },
          Origins: {
            Quantity: 2,
            Items: [origin("s3", { Enabled: true, OriginShieldRegion: "ap-south-1" }), origin("server", { Enabled: false })],
          },
        }),
        dist({ Id: "ELAB", DomainName: "dlab.cloudfront.net", Enabled: false, Origins: { Quantity: 1, Items: [origin("server")] } }),
      ],
    },
  };

  it("prints one row per origin with its Shield setting, and the distribution's requests once", () => {
    const md = describeDistributions(list, { EPROD: 760_758, ELAB: 12 });
    expect(md).toContain("| EPROD | pyqvault-prod | www.pyqvault.com, pyqvault.com | yes | 760,758 | s3 | on (ap-south-1) |");
    expect(md).toContain("|  |  |  |  |  | server | off |");
    expect(md).toContain("| ELAB |  | dlab.cloudfront.net | no | 12 | server | off |");
  });

  it("never prints an origin's host", () => {
    expect(describeDistributions(list, {})).not.toContain("secret-host");
  });

  it("says when a request count could not be read", () => {
    expect(describeDistributions(list, {})).toContain("| EPROD | pyqvault-prod | www.pyqvault.com, pyqvault.com | yes | not read | s3 |");
  });

  it("counts how many origins have Shield on, so the summary line answers the question by itself", () => {
    expect(describeDistributions(list, {})).toMatch(/Origin Shield on for 1 of 3 origins across 2 distributions/);
  });

  it("handles an account with no distributions", () => {
    expect(describeDistributions({ DistributionList: { Quantity: 0 } }, {})).toMatch(/No CloudFront distributions/);
  });
});
