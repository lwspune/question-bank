import { describe, it, expect } from "vitest";
import { buildParamArgs, maskLines } from "../scripts/aws/prod-params.mjs";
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
