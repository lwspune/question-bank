import { describe, it, expect } from "vitest";
import { buildParamArgs, maskLines, liveSettings } from "../scripts/aws/prod-params.mjs";
import { settingParamName } from "../scripts/aws/prod-template.mjs";

/**
 * The production deploy passes every app setting to CloudFormation as a hidden parameter. The
 * names must match the template's (settingParamName), names the stack sets itself are never taken
 * from the file, and every value is masked in the GitHub log before anything can print it.
 */
const settings = {
  NEXT_PUBLIC_SUPABASE_URL: "https://x.supabase.co",
  RAZORPAY_KEY_SECRET: "rzp=secret=with=equals",
  VERCEL_ENV: "production",
  HOST_PLATFORM: "vercel",
};

describe("buildParamArgs", () => {
  it("maps each allowed setting to its template parameter, Key=Value, value kept whole", () => {
    const args = buildParamArgs(settings, { BucketName: "b" });
    expect(args).toContain("BucketName=b");
    expect(args).toContain(`${settingParamName("NEXT_PUBLIC_SUPABASE_URL")}=https://x.supabase.co`);
    expect(args).toContain(`${settingParamName("RAZORPAY_KEY_SECRET")}=rzp=secret=with=equals`);
  });

  it("leaves out names the stack or Vercel own", () => {
    const args = buildParamArgs(settings, {}).join("\n");
    expect(args).not.toMatch(/VERCEL/);
    expect(args).not.toMatch(/HOSTPLATFORM/);
  });

  it("refuses a value with a line break (CloudFormation would cut it)", () => {
    expect(() => buildParamArgs({ BAD_KEY: "a\nb" }, {})).toThrow(/BAD_KEY/);
  });
});

describe("maskLines", () => {
  it("masks every value long enough to be a secret, in GitHub's own syntax", () => {
    expect(maskLines({ A: "short", B: "a-long-secret-value" }, ["another-long-one"])).toEqual([
      "::add-mask::a-long-secret-value",
      "::add-mask::another-long-one",
    ]);
  });
});

/**
 * Since the switch (2026-12-04) the stack serves the real domains. A deploy that leaves the domain,
 * certificate or cron inputs empty (every push to main does) must KEEP what the live stack has:
 * treating empty as "none" would take pyqvault.com off CloudFront and break the site.
 */
describe("liveSettings", () => {
  const live = [
    { ParameterKey: "Domains", ParameterValue: "www.pyqvault.com,pyqvault.com,intl.pyqvault.com" },
    { ParameterKey: "CertificateArn", ParameterValue: "arn:cert" },
    { ParameterKey: "CronEnabled", ParameterValue: "true" },
    { ParameterKey: "BucketName", ParameterValue: "b" },
  ];

  it("keeps the live stack's domains, certificate and cron when the inputs are empty", () => {
    expect(liveSettings({ domains: "", certArn: "", cron: "" }, live)).toEqual({
      Domains: "www.pyqvault.com,pyqvault.com,intl.pyqvault.com", CertificateArn: "arn:cert", CronEnabled: "true",
    });
  });

  it("takes a given value over the live one", () => {
    expect(liveSettings({ domains: "www.pyqvault.com", certArn: "arn:new", cron: "false" }, live)).toEqual({
      Domains: "www.pyqvault.com", CertificateArn: "arn:new", CronEnabled: "false",
    });
  });

  it("clears domains and certificate only on an explicit none", () => {
    expect(liveSettings({ domains: "none", certArn: "none", cron: "" }, live)).toEqual({
      Domains: "", CertificateArn: "", CronEnabled: "true",
    });
  });

  it("starts empty and off for a stack that does not exist yet", () => {
    expect(liveSettings({ domains: "", certArn: "", cron: "" }, [])).toEqual({ Domains: "", CertificateArn: "", CronEnabled: "false" });
  });

  it("refuses domains without a certificate (CloudFront would reject them)", () => {
    expect(() => liveSettings({ domains: "", certArn: "none", cron: "" }, live)).toThrow(/certificate/);
  });
});
