// Origin Shield, as it is LIVE (owner 2026-12-18). The cost email counts ~267k Origin Shield requests a
// day, more than every static-file request in the request log (~236k), yet prod-template.mjs turns Shield
// on for the S3 origin only. So either the live setting differs from the template, or another
// distribution (the lab) adds requests. This lists every distribution in the account: each origin's
// Shield setting and the distribution's CloudFront requests over the last 24 h. Read-only.
//
// The repo is PUBLIC and this prints to the run page: origins are named by id only, never by host (a
// function URL host would invite requests that skip CloudFront; the origin guard 403s them anyway).
//
//   node scripts/aws/origin-shield.mjs   -> markdown
import { execFileSync } from "node:child_process";

const shieldText = (o) =>
  o.OriginShield?.Enabled ? `on (${o.OriginShield.OriginShieldRegion ?? "region not set"})` : "off";

/** @param list `aws cloudfront list-distributions` JSON; @param requestsById 24 h Requests sum per id. */
export function describeDistributions(list, requestsById) {
  const items = list?.DistributionList?.Items ?? [];
  if (items.length === 0) return "No CloudFront distributions in this account.";
  let origins = 0;
  let shielded = 0;
  const rows = [];
  for (const d of items) {
    const names = d.Aliases?.Items?.length ? d.Aliases.Items.join(", ") : d.DomainName;
    const req = requestsById[d.Id];
    const reqText = typeof req === "number" ? req.toLocaleString("en-US") : "not read";
    const os = d.Origins?.Items ?? [];
    if (os.length === 0) rows.push(`| ${d.Id} | ${d.Comment ?? ""} | ${names} | ${d.Enabled ? "yes" : "no"} | ${reqText} | (none) | |`);
    os.forEach((o, i) => {
      origins++;
      if (o.OriginShield?.Enabled) shielded++;
      const lead = i === 0 ? `| ${d.Id} | ${d.Comment ?? ""} | ${names} | ${d.Enabled ? "yes" : "no"} | ${reqText} ` : "|  |  |  |  |  ";
      rows.push(`${lead}| ${o.Id} | ${shieldText(o)} |`);
    });
  }
  return [
    `**Live:** Origin Shield on for ${shielded} of ${origins} origins across ${items.length} distributions.`,
    "",
    "| distribution | comment | names | enabled | requests, last 24 h | origin | Origin Shield |",
    "|---|---|---|---|---:|---|---|",
    ...rows,
  ].join("\n");
}

function aws(args) {
  return JSON.parse(execFileSync("aws", [...args, "--output", "json"], { encoding: "utf8" }));
}

const isCli = process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop());
if (isCli) {
  // CloudFront is global; its API and metrics answer in us-east-1.
  const list = aws(["cloudfront", "list-distributions", "--region", "us-east-1"]);
  const end = new Date();
  const start = new Date(end.getTime() - 86400_000);
  const requestsById = {};
  for (const d of list?.DistributionList?.Items ?? []) {
    try {
      const r = aws([
        "cloudwatch", "get-metric-statistics", "--region", "us-east-1",
        "--namespace", "AWS/CloudFront", "--metric-name", "Requests",
        "--dimensions", `Name=DistributionId,Value=${d.Id}`, "Name=Region,Value=Global",
        "--start-time", start.toISOString(), "--end-time", end.toISOString(),
        "--period", "86400", "--statistics", "Sum",
      ]);
      requestsById[d.Id] = (r.Datapoints ?? []).reduce((t, p) => t + (p.Sum ?? 0), 0);
    } catch {
      // left out: the table says "not read"
    }
  }
  console.log(describeDistributions(list, requestsById));
}
