import { describe, expect, it } from "vitest";
import { buildTemplate, SERVER_CACHE_HEADERS } from "../scripts/aws/lab-template.mjs";

// The shape OpenNext AWS writes to .open-next/open-next.output.json (generateOutput.js, v4.2.1).
const OUTPUT = {
  origins: {
    s3: { type: "s3", originPath: "_assets" },
    imageOptimizer: { type: "function", bundle: ".open-next/image-optimization-function" },
    default: { type: "function", bundle: ".open-next/server-functions/default", streaming: true },
  },
  behaviors: [
    { pattern: "_next/image*", origin: "imageOptimizer" },
    { pattern: "_next/data/*", origin: "default" },
    { pattern: "*", origin: "default" },
    { pattern: "_next/*", origin: "s3" },
    { pattern: "icons/*", origin: "s3" },
    { pattern: "sw.js", origin: "s3" },
  ],
};

const base = { output: OUTPUT, codeMode: "zip" as const };

function dist(t: any) {
  return t.Resources.Distribution.Properties.DistributionConfig;
}

describe("AWS lab CloudFormation template", () => {
  it("sends every static asset pattern to S3 and the rest to the server", () => {
    const d = dist(buildTemplate(base));
    const byPattern = Object.fromEntries(d.CacheBehaviors.map((b: any) => [b.PathPattern, b.TargetOriginId]));
    expect(byPattern["_next/*"]).toBe("s3");
    expect(byPattern["icons/*"]).toBe("s3");
    expect(byPattern["sw.js"]).toBe("s3");
    expect(byPattern["_next/data/*"]).toBe("server");
    expect(d.DefaultCacheBehavior.TargetOriginId).toBe("server");
  });

  it("drops the image optimiser (the site has no next/image) and the catch-all from the ordered list", () => {
    const d = dist(buildTemplate(base));
    const patterns = d.CacheBehaviors.map((b: any) => b.PathPattern);
    expect(patterns).not.toContain("_next/image*");
    expect(patterns).not.toContain("*");
    expect(Object.keys(buildTemplate(base).Resources)).not.toContain("ImageFunction");
  });

  it("keeps OpenNext's order: CloudFront takes the FIRST match, so _next/data/* must come before _next/*", () => {
    const patterns = dist(buildTemplate(base)).CacheBehaviors.map((b: any) => b.PathPattern);
    expect(patterns).toEqual(["_next/data/*", "_next/*", "icons/*", "sw.js"]);
  });

  it("marks every answer noindex: every behaviour carries the noindex response headers", () => {
    const t = buildTemplate(base);
    const d = dist(t);
    const all = [d.DefaultCacheBehavior, ...d.CacheBehaviors];
    for (const b of all) expect(b.ResponseHeadersPolicyId).toEqual({ Ref: "NoIndexHeaders" });
    const custom = t.Resources.NoIndexHeaders.Properties.ResponseHeadersPolicyConfig.CustomHeadersConfig.Items;
    expect(custom).toContainEqual({ Header: "X-Robots-Tag", Value: "noindex, nofollow", Override: true });
  });

  it("keys the server's cache on the RSC headers, so a page and its RSC payload never share a copy", () => {
    const cfg = buildTemplate(base).Resources.ServerCachePolicy.Properties.CachePolicyConfig;
    const headers = cfg.ParametersInCacheKeyAndForwardedToOrigin.HeadersConfig.Headers;
    for (const h of ["rsc", "next-router-prefetch", "next-router-state-tree", "next-url"]) expect(headers).toContain(h);
    expect(SERVER_CACHE_HEADERS.length).toBeLessThanOrEqual(10);
    expect(cfg.MinTTL).toBe(0);
    expect(cfg.DefaultTTL).toBe(0);
    expect(cfg.ParametersInCacheKeyAndForwardedToOrigin.CookiesConfig.CookieBehavior).toBe("none");
  });

  it("gives the server the public host (x-forwarded-host) before the Host header is replaced", () => {
    const t = buildTemplate(base);
    const d = dist(t);
    const server = [d.DefaultCacheBehavior, ...d.CacheBehaviors.filter((b: any) => b.TargetOriginId === "server")];
    for (const b of server) {
      expect(b.FunctionAssociations).toEqual([{ EventType: "viewer-request", FunctionARN: { "Fn::GetAtt": ["ForwardHost", "FunctionARN"] } }]);
    }
    expect(t.Resources.ForwardHost.Properties.FunctionCode).toContain("x-forwarded-host");
  });

  it("streams when OpenNext built a streaming server, buffers otherwise", () => {
    expect(buildTemplate(base).Resources.ServerUrl.Properties.InvokeMode).toBe("RESPONSE_STREAM");
    const buffered = { ...OUTPUT, origins: { ...OUTPUT.origins, default: { ...OUTPUT.origins.default, streaming: false } } };
    expect(buildTemplate({ ...base, output: buffered }).Resources.ServerUrl.Properties.InvokeMode).toBe("BUFFERED");
  });

  it("lets the public call the function only through its URL", () => {
    const r = buildTemplate(base).Resources;
    expect(r.ServerUrlPermission.Properties).toMatchObject({ Action: "lambda:InvokeFunctionUrl", Principal: "*", FunctionUrlAuthType: "NONE" });
    expect(r.ServerInvokePermission.Properties).toMatchObject({ Action: "lambda:InvokeFunction", Principal: "*", InvokedViaFunctionUrl: true });
  });

  it("uses a zip from S3 or a container image", () => {
    const zip = buildTemplate(base).Resources.ServerFunction.Properties;
    expect(zip.Code).toEqual({ S3Bucket: { Ref: "BucketName" }, S3Key: { Ref: "CodeRef" } });
    expect(zip.Runtime).toBe("nodejs22.x");
    expect(zip.Handler).toBe("index.handler");
    const img = buildTemplate({ ...base, codeMode: "image" }).Resources.ServerFunction.Properties;
    expect(img.Code).toEqual({ ImageUri: { Ref: "CodeRef" } });
    expect(img.PackageType).toBe("Image");
    expect(img.Runtime).toBeUndefined();
    expect(img.Handler).toBeUndefined();
  });

  // Part 3 rehearsal (2026-12-12): the lab makes the same zip-to-image move as production, so the
  // image gets its own name (CloudFormation refuses to replace a custom-named function) and its chip.
  it("names the server by its code type, keeps both log groups, and runs the chip it is given", () => {
    const zip = buildTemplate(base).Resources;
    const img = buildTemplate({ ...base, codeMode: "image", serverArch: "arm64" }).Resources;
    expect(zip.ServerFunction.Properties.FunctionName).toBe("pyqvault-lab-server");
    expect(img.ServerFunction.Properties.FunctionName).toBe("pyqvault-lab-server-image");
    for (const r of [zip, img]) {
      expect(r.ServerLogs.Properties.LogGroupName).toBe("/aws/lambda/pyqvault-lab-server");
      expect(r.ServerImageLogs.Properties.LogGroupName).toBe("/aws/lambda/pyqvault-lab-server-image");
    }
    expect(img.ServerFunction.DependsOn).toEqual(["ServerImageLogs"]);
    expect(zip.ServerFunction.Properties.Architectures).toEqual(["x86_64"]);
    expect(img.ServerFunction.Properties.Architectures).toEqual(["arm64"]);
    expect(() => buildTemplate({ ...base, serverArch: "arm" as any })).toThrow();
  });

  it("keeps the service key out of the template text (a NoEcho parameter)", () => {
    const t = buildTemplate(base);
    expect(t.Parameters.SupabaseServiceKey.NoEcho).toBe(true);
    const env = t.Resources.ServerFunction.Properties.Environment.Variables;
    expect(env.SUPABASE_SERVICE_ROLE_KEY).toEqual({ Ref: "SupabaseServiceKey" });
    expect(env.CACHE_BUCKET_KEY_PREFIX).toBe("_cache");
    expect(Object.keys(env)).not.toContain("HOST_PLATFORM");
  });

  // Lab 12-03: a page's first visit at a US edge took 716-847 ms (Vercel 49-334): every US edge
  // opened its own connection to the server in Mumbai. Origin Shield puts one shared cache beside
  // the server, so a US edge's miss is usually a hit there, over a kept-open connection.
  it("puts Origin Shield in Mumbai in front of the server and the static files", () => {
    const origins = dist(buildTemplate(base)).Origins;
    for (const o of origins) expect(o.OriginShield).toEqual({ Enabled: true, OriginShieldRegion: "ap-south-1" });
  });

  it("caps the server's logs at 7 days", () => {
    const r = buildTemplate(base).Resources;
    expect(r.ServerLogs.Properties.RetentionInDays).toBe(7);
    expect(r.ServerFunction.DependsOn).toContain("ServerLogs");
  });

  it("refuses an output with no S3 origin or no default server", () => {
    expect(() => buildTemplate({ ...base, output: { origins: { default: OUTPUT.origins.default }, behaviors: [] } })).toThrow(/s3/);
    expect(() => buildTemplate({ ...base, output: { origins: { s3: OUTPUT.origins.s3 }, behaviors: [] } })).toThrow(/default/);
  });
});
