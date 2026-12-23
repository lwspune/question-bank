import { viewerRoute, viewerHandler } from "./helpers/viewerRequest";
import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { buildProdTemplate, settingParamName, NOINDEX_CODE, VIEWER_REQUEST_CODE, CRON_CODE } from "../scripts/aws/prod-template.mjs";

/**
 * AWS production stack (Step 2, owner 2026-12-03). Built from OpenNext's output like the lab's,
 * plus what the lab left out: the tag table and rebuild queue, the origin guard, real settings,
 * the domains, the payment-check cron and alarms. Node 24 (AWS ends Node 22 before 2027-05-30).
 */
const output = {
  origins: { s3: {}, default: { streaming: true } },
  behaviors: [
    { pattern: "_next/data/*", origin: "default" },
    { pattern: "_next/*", origin: "s3" },
    { pattern: "*", origin: "default" },
  ],
};
const base = { output, codeMode: "zip" as const, settingNames: ["NEXT_PUBLIC_SUPABASE_URL", "RAZORPAY_KEY_SECRET"] };
const R = (t: any) => t.Resources;
const dist = (t: any) => R(t).Distribution.Properties.DistributionConfig;
const env = (t: any) => R(t).ServerFunction.Properties.Environment.Variables;

describe("server size and chip (cost, owner 2026-12-11)", () => {
  const server = (t: any) => R(t).ServerFunction.Properties;
  it("runs the server at 1536 MB, on ARM when the deploy says so", () => {
    const p = server(buildProdTemplate({ ...base, serverArch: "arm64" }));
    expect(p.MemorySize).toBe(1536);
    expect(p.Architectures).toEqual(["arm64"]);
  });

  it("stays on x86 unless told otherwise", () => {
    expect(server(buildProdTemplate(base)).Architectures).toEqual(["x86_64"]);
    expect(server(buildProdTemplate({ ...base, serverArch: "x86_64" })).Architectures).toEqual(["x86_64"]);
  });

  it("runs a container image on ARM too (the deploy builds the image for the chip), and refuses any other chip name", () => {
    expect(server(buildProdTemplate({ ...base, codeMode: "image", serverArch: "arm64" })).Architectures).toEqual(["arm64"]);
    expect(() => buildProdTemplate({ ...base, serverArch: "arm" as any })).toThrow();
  });

  it("keeps the PDF function (headless Chrome, x86 only) on x86 at 2048 MB", () => {
    const t = buildProdTemplate({ ...base, serverArch: "arm64", output: { ...output, origins: { ...output.origins, pdf: {} } } });
    expect(R(t).PdfFunction.Properties.Architectures).toEqual(["x86_64"]);
    expect(R(t).PdfFunction.Properties.MemorySize).toBe(2048);
  });
});

/**
 * Bundle plan Part 3 (owner 2026-12-10): the server ships as a container image (10 GB limit) instead
 * of a zip (250 MB unzipped). Zip to image REPLACES the function, and CloudFormation refuses to
 * replace a custom-named one (2026-12-08), so each code type has its own name: a switch either way is
 * a new function, made before the old one is deleted.
 */
describe("server code: a container image under its own name", () => {
  const server = (t: any) => R(t).ServerFunction.Properties;
  const image = () => buildProdTemplate({ ...base, codeMode: "image", serverArch: "arm64" });

  it("names the function by its code type", () => {
    expect(server(buildProdTemplate(base)).FunctionName).toBe("pyqvault-prod-server");
    expect(server(image()).FunctionName).toBe("pyqvault-prod-server-image");
  });

  it("runs the image from the repository by digest, with no runtime or handler of its own", () => {
    const p = server(image());
    expect(p.PackageType).toBe("Image");
    expect(p.Code).toEqual({ ImageUri: { Ref: "CodeRef" } });
    expect(p.Runtime).toBeUndefined();
    expect(p.Handler).toBeUndefined();
  });

  it("keeps both log groups whichever code runs, so a switch never deletes the other's logs", () => {
    for (const t of [buildProdTemplate(base), image()]) {
      expect(R(t).ServerLogs.Properties).toEqual({ LogGroupName: "/aws/lambda/pyqvault-prod-server", RetentionInDays: 14 });
      expect(R(t).ServerImageLogs.Properties).toEqual({ LogGroupName: "/aws/lambda/pyqvault-prod-server-image", RetentionInDays: 14 });
    }
    expect(R(buildProdTemplate(base)).ServerFunction.DependsOn).toEqual(["ServerLogs"]);
    expect(R(image()).ServerFunction.DependsOn).toEqual(["ServerImageLogs"]);
  });

  it("names the live server function in the outputs, for the workflow's log steps", () => {
    expect(image().Outputs.ServerFunctionName).toEqual({ Value: { Ref: "ServerFunction" } });
  });

  // Lambda pulls the image with the REPOSITORY's permission. It adds one itself only when the caller
  // may edit the repository's policy, so both storage stacks grant it, to this stack's functions only.
  it.each([
    ["scripts/aws/prod-storage.json", "pyqvault-prod-*"],
    ["scripts/aws/lab-storage.json", "pyqvault-lab-*"],
  ])("%s lets this stack's functions pull the image, and nothing else", (file, fns) => {
    const repo = JSON.parse(readFileSync(file, "utf8")).Resources.Images.Properties;
    const [st] = repo.RepositoryPolicyText.Statement;
    expect(repo.RepositoryPolicyText.Statement).toHaveLength(1);
    expect(st.Effect).toBe("Allow");
    expect(st.Principal).toEqual({ Service: "lambda.amazonaws.com" });
    expect([...st.Action].sort()).toEqual(["ecr:BatchGetImage", "ecr:GetDownloadUrlForLayer"]);
    expect(st.Condition.StringLike["aws:sourceArn"]).toEqual({ "Fn::Sub": `arn:aws:lambda:\${AWS::Region}:\${AWS::AccountId}:function:${fns}` });
  });
});

describe("functions", () => {
  it("runs every function on Node 24", () => {
    const t = buildProdTemplate(base);
    const fns = Object.values(R(t)).filter((r: any) => r.Type === "AWS::Lambda::Function") as any[];
    expect(fns.length).toBeGreaterThanOrEqual(3);
    for (const f of fns) expect(f.Properties.Runtime).toBe("nodejs24.x");
  });

  it("tells the server it is on AWS and where its caches are", () => {
    const e = env(buildProdTemplate(base));
    expect(e.HOST_PLATFORM).toBe("aws");
    expect(e.CACHE_DYNAMO_TABLE).toEqual({ Ref: "TagTable" });
    expect(e.REVALIDATION_QUEUE_URL).toEqual({ Ref: "RevalidationQueue" });
    expect(e.REVALIDATION_QUEUE_REGION).toEqual({ Ref: "AWS::Region" });
    expect(e.CACHE_BUCKET_KEY_PREFIX).toBe("_cache");
  });

  it("gives each app setting its own hidden parameter, and refuses names AWS or Vercel own", () => {
    const t: any = buildProdTemplate(base);
    const p = settingParamName("RAZORPAY_KEY_SECRET");
    expect(p).toMatch(/^[A-Za-z0-9]+$/);
    expect(t.Parameters[p]).toEqual({ Type: "String", NoEcho: true });
    expect(env(t).RAZORPAY_KEY_SECRET).toEqual({ Ref: p });
    for (const bad of ["AWS_REGION", "VERCEL", "VERCEL_ENV", "HOST_PLATFORM", "ORIGIN_VERIFY_SECRET"]) {
      expect(() => buildProdTemplate({ ...base, settingNames: [bad] }), bad).toThrow();
    }
  });

  // CloudFront's JavaScript runtime (cloudfront-js-2.0) is not Node: it rejects
  // `await` inside a call's arguments ("SyntaxError: await in arguments not
  // supported"), so `f(await g())` makes the function fail on EVERY request.
  // Node runs it fine, so the viewerHandler tests here cannot see it: this did
  // take www down with a 503 on 2026-12-24. Await into a variable first.
  it("never awaits inside a call's arguments in a CloudFront function", () => {
    for (const [name, code] of [["viewer request", VIEWER_REQUEST_CODE], ["noindex", NOINDEX_CODE]] as const) {
      expect(code, name).not.toMatch(/[(,]\s*await\b/);
    }
  });
});

describe("caches", () => {
  it("has the tag table OpenNext's dynamodb-lite reads: tag + path, and the revalidate index", () => {
    const p = R(buildProdTemplate(base)).TagTable.Properties;
    expect(p.BillingMode).toBe("PAY_PER_REQUEST");
    expect(p.KeySchema).toEqual([
      { AttributeName: "tag", KeyType: "HASH" },
      { AttributeName: "path", KeyType: "RANGE" },
    ]);
    const gsi = p.GlobalSecondaryIndexes[0];
    expect(gsi.IndexName).toBe("revalidate");
    expect(gsi.KeySchema).toEqual([
      { AttributeName: "path", KeyType: "HASH" },
      { AttributeName: "revalidatedAt", KeyType: "RANGE" },
    ]);
  });

  it("feeds a FIFO queue (sqs-lite sends group + dedupe ids) to the rebuild function", () => {
    const t = buildProdTemplate(base);
    expect(R(t).RevalidationQueue.Properties.FifoQueue).toBe(true);
    const m = R(t).RevalidationMapping.Properties;
    expect(m.EventSourceArn).toEqual({ "Fn::GetAtt": ["RevalidationQueue", "Arn"] });
    expect(m.FunctionName).toEqual({ Ref: "RevalidationFunction" });
  });
});

describe("CloudFront", () => {
  // Cost (2026-12-11): Origin Shield charges for every request that passes it, and most server
  // requests cannot be cached, so on the function origins it was a toll with nothing back
  // ($1.59 of the first 10 days). The static files keep it: they are cached for a year.
  // Off IN SO MANY WORDS (2026-12-22): leaving the property out did not switch it off. The live
  // server origin still had Origin Shield on ten days later (~$0.21 a day) while the pdf origin, new
  // in that same deploy, was off. An explicit Enabled: false leaves CloudFormation nothing to keep.
  it("puts Origin Shield in Mumbai in front of the static files only, not the functions", () => {
    const origins = dist(buildProdTemplate({ ...base, output: { ...output, origins: { ...output.origins, pdf: {} } } })).Origins;
    const s3 = origins.find((o: any) => o.Id === "s3");
    expect(s3.OriginShield).toEqual({ Enabled: true, OriginShieldRegion: "ap-south-1" });
    const fns = origins.filter((o: any) => o.Id !== "s3");
    expect(fns.map((o: any) => o.Id).sort()).toEqual(["pdf", "server"]);
    for (const o of fns) expect(o.OriginShield, o.Id).toEqual({ Enabled: false });
  });

  it("sends the secret to the server, and the server holds the same secret", () => {
    const t = buildProdTemplate(base);
    const server = dist(t).Origins.find((o: any) => o.Id === "server");
    expect(server.OriginCustomHeaders).toEqual([{ HeaderName: "x-origin-verify", HeaderValue: { Ref: "OriginSecret" } }]);
    expect(t.Parameters.OriginSecret.NoEcho).toBe(true);
    expect(env(t).ORIGIN_VERIFY_SECRET).toEqual({ Ref: "OriginSecret" });
  });

  it("marks noindex on every host but ours, so the cloudfront.net address is never indexed", () => {
    const run = (host: string) => {
      const handler = new Function(`${NOINDEX_CODE}; return handler;`)();
      const res = handler({ request: { headers: { host: { value: host } } }, response: { headers: {} } });
      return res.headers["x-robots-tag"]?.value;
    };
    expect(run("d123.cloudfront.net")).toBe("noindex, nofollow");
    expect(run("www.pyqvault.com")).toBeUndefined();
    expect(run("pyqvault.com")).toBeUndefined();
    expect(run("intl.pyqvault.com")).toBeUndefined();
    expect(run("createquestionpaper.pyqvault.com")).toBeUndefined();
    // The data site (partner API + portal) is for no search engine: kept off the list on purpose,
    // so every answer there, the API's JSON included, carries noindex (2026-12-12).
    expect(run("data.pyqvault.com")).toBe("noindex, nofollow");
    expect(run("evil-pyqvault.com")).toBe("noindex, nofollow");
    // Pages only (cost, 2026-12-11): the static files (scripts, styles, images, no HTML or PDF)
    // are not pages a search engine lists, and each function run is billed.
    const assoc = (b: any) => (b.FunctionAssociations ?? []).map((f: any) => f.EventType);
    const d = dist(buildProdTemplate(base));
    const server = [d.DefaultCacheBehavior, ...d.CacheBehaviors.filter((b: any) => b.TargetOriginId !== "s3")];
    const s3 = d.CacheBehaviors.filter((b: any) => b.TargetOriginId === "s3");
    expect(server.length).toBeGreaterThan(1);
    expect(s3.length).toBeGreaterThan(0);
    for (const b of server) expect(assoc(b)).toContain("viewer-response");
    for (const b of s3) expect(assoc(b), b.PathPattern).toEqual([]);
  });

  it("shows the country and cache variant CloudFront saw, on the test address only", () => {
    const handler = new Function(`${NOINDEX_CODE}; return handler;`)();
    const run = (host: string) =>
      handler({
        request: { headers: { host: { value: host }, "cloudfront-viewer-country": { value: "IN" }, "x-pv-variant": { value: "s0;e-;cIN" } } },
        response: { headers: {} },
      }).headers;
    expect(run("d123.cloudfront.net")["x-pv-country"]?.value).toBe("IN");
    expect(run("d123.cloudfront.net")["x-pv-variant"]?.value).toBe("s0;e-;cIN");
    expect(run("www.pyqvault.com")["x-pv-country"]).toBeUndefined();
    expect(run("www.pyqvault.com")["x-pv-variant"]).toBeUndefined();
  });

  it("serves the domains only once a certificate is given", () => {
    expect(dist(buildProdTemplate(base)).Aliases).toEqual({
      "Fn::If": ["HasDomains", { "Fn::Split": [",", { Ref: "Domains" }] }, { Ref: "AWS::NoValue" }],
    });
    expect(buildProdTemplate(base).Conditions.HasDomains).toBeDefined();
  });
});

describe("cron and alarms", () => {
  it("calls the payment check every 30 minutes through its own function, OFF until the switch", () => {
    const t = buildProdTemplate(base);
    const rule = R(t).PaymentCheckRule.Properties;
    expect(rule.ScheduleExpression).toBe("rate(30 minutes)");
    expect(rule.State).toEqual({ "Fn::If": ["CronOn", "ENABLED", "DISABLED"] });
    expect(t.Parameters.CronEnabled.Default).toBe("false");
    expect(rule.Targets).toEqual([{ Id: "payment-check", Arn: { "Fn::GetAtt": ["CronFunction", "Arn"] } }]);
    const fn = R(t).CronFunction.Properties;
    expect(fn.Code.ZipFile).toBe(CRON_CODE);
    expect(fn.Environment.Variables.CRON_SECRET).toEqual({ Ref: "CronSecret" });
    expect(fn.Environment.Variables.CRON_URL["Fn::If"][0]).toBe("HasDomains");
    expect(R(t).CronPermission.Properties).toMatchObject({
      Action: "lambda:InvokeFunction",
      Principal: "events.amazonaws.com",
      SourceArn: { "Fn::GetAtt": ["PaymentCheckRule", "Arn"] },
    });
    // A failed call waits for the next slot rather than retrying at once.
    expect(R(t).CronRetries.Properties.MaximumRetryAttempts).toBe(0);
  });

  it("has no EventBridge connection: one 401 switched it off for good (2026-12-04)", () => {
    const types = Object.values(R(buildProdTemplate(base))).map((r: any) => r.Type);
    expect(types).not.toContain("AWS::Events::Connection");
    expect(types).not.toContain("AWS::Events::ApiDestination");
  });

  it("the function sends the bearer, logs the answer and fails on anything but 2xx", async () => {
    const run = async (status: number) => {
      const calls: any[] = [];
      const lines: string[] = [];
      const mod: any = { exports: {} };
      const env = { CRON_URL: "https://www.pyqvault.com/api/cron/payment-check", CRON_SECRET: "s3cret" };
      const fakeFetch = async (url: string, init: any) => {
        calls.push({ url, init });
        return { status, ok: status >= 200 && status < 300, text: async () => '{"ok":true}' };
      };
      new Function("exports", "module", "process", "fetch", "console", "AbortSignal", CRON_CODE)(
        mod.exports, mod, { env }, fakeFetch, { log: (l: string) => lines.push(l) }, AbortSignal,
      );
      const handler = mod.exports.handler;
      let error: unknown = null;
      try { await handler(); } catch (e) { error = e; }
      return { calls, lines, error };
    };
    const ok = await run(200);
    expect(ok.calls[0].url).toBe("https://www.pyqvault.com/api/cron/payment-check");
    expect(ok.calls[0].init.headers.authorization).toBe("Bearer s3cret");
    expect(ok.lines.join(" ")).toContain("HTTP 200");
    expect(ok.lines.join(" ")).not.toContain("s3cret");
    expect(ok.error).toBeNull();
    const bad = await run(401);
    expect(String(bad.error)).toContain("401");
  });

  it("emails when the payment check fails", () => {
    const a = R(buildProdTemplate(base)).PaymentCheckErrorsAlarm.Properties;
    expect(a.MetricName).toBe("Errors");
    expect(a.Dimensions).toEqual([{ Name: "FunctionName", Value: { Ref: "CronFunction" } }]);
    expect(a.AlarmActions).toEqual([{ Ref: "AlertTopic" }]);
  });

  it("emails on server errors and throttling", () => {
    const t = buildProdTemplate(base);
    const alarms = Object.values(R(t)).filter((r: any) => r.Type === "AWS::CloudWatch::Alarm") as any[];
    const metrics = alarms.map((a) => a.Properties.MetricName);
    expect(metrics).toEqual(expect.arrayContaining(["Errors", "Throttles"]));
    for (const a of alarms) expect(a.Properties.AlarmActions).toEqual([{ Ref: "AlertTopic" }]);
    expect(R(t).AlertTopic.Properties.Subscription).toEqual({
      "Fn::If": ["HasAlertEmail", [{ Protocol: "email", Endpoint: { Ref: "AlertEmail" } }], { Ref: "AWS::NoValue" }],
    });
    expect(t.Parameters.AlertEmail.Default).toBe("");
  });
});

/**
 * On Vercel the middleware runs BEFORE the CDN cache; here CloudFront answers from cache before the
 * middleware runs. So the cache key must carry every input the middleware reads where it picks
 * between cached copies: the host (www vs intl), and for / and /browse the sign-in cookie, the
 * qb_exam cookie and (for /browse) the country. Keyed on the INPUTS, never the decision, so a key
 * can only be too fine (an extra miss), never too coarse (someone else's copy).
 */
/**
 * Vercel answered pyqvault.com with a 308 to www (a domain setting, not the app). CloudFront has no
 * such setting, so the request function does it: without it every page has two indexable copies.
 */
describe("apex redirect", () => {
  const run = (host: string, uri: string, querystring: Record<string, any> = {}) => {
    const handler = viewerRoute();
    return handler({ request: { uri, headers: { host: { value: host } }, cookies: {}, querystring } });
  };

  it("sends pyqvault.com to www with a 308, keeping the path", () => {
    const r = run("pyqvault.com", "/notes/nda-maths");
    expect(r.statusCode).toBe(308);
    expect(r.headers.location.value).toBe("https://www.pyqvault.com/notes/nda-maths");
  });

  it("keeps the query string, repeated keys and bare keys included", () => {
    const r = run("PyqVault.com", "/browse", {
      exam: { value: "nda" },
      year: { value: "2024", multiValue: [{ value: "2024" }, { value: "2025" }] },
      q: { value: "a%20b" },
      flag: { value: "" },
    });
    expect(r.headers.location.value).toBe("https://www.pyqvault.com/browse?exam=nda&year=2024&year=2025&q=a%20b&flag");
  });

  it("leaves www and intl alone", () => {
    for (const host of ["www.pyqvault.com", "intl.pyqvault.com", "d3epy8z90bjp0g.cloudfront.net"])
      expect(run(host, "/").statusCode).toBeUndefined();
  });
});

describe("cache key", () => {
  const run = (uri: string, opts: { cookies?: Record<string, string>; country?: string; host?: string } = {}) => {
    const handler = viewerRoute();
    const headers: any = { host: { value: opts.host ?? "www.pyqvault.com" } };
    if (opts.country) headers["cloudfront-viewer-country"] = { value: opts.country };
    const cookies: any = {};
    for (const [k, v] of Object.entries(opts.cookies ?? {})) cookies[k] = { value: v };
    const req = handler({ request: { uri, headers, cookies } });
    return { host: req.headers["x-forwarded-host"]?.value, variant: req.headers["x-pv-variant"]?.value };
  };

  it("keys every server page on the host and the variant header", () => {
    const h = R(buildProdTemplate(base)).ServerCachePolicy.Properties.CachePolicyConfig.ParametersInCacheKeyAndForwardedToOrigin.HeadersConfig.Headers;
    expect(h).toContain("x-forwarded-host");
    expect(h).toContain("x-pv-variant");
    expect(h.length).toBeLessThanOrEqual(10);
    expect(run("/notes", { host: "intl.pyqvault.com" }).host).toBe("intl.pyqvault.com");
  });

  it("passes Authorization on GET, which CloudFront drops unless it is in the cache key", () => {
    // The payment-check schedule, GoPost's lead pull and nda-tracker's question fetch are GETs with
    // a bearer; without this each answered 401 on AWS (found 2026-12-04, no AWS run of the check).
    const h = R(buildProdTemplate(base)).ServerCachePolicy.Properties.CachePolicyConfig.ParametersInCacheKeyAndForwardedToOrigin.HeadersConfig.Headers;
    expect(h).toContain("authorization");
    expect(h.length).toBeLessThanOrEqual(10);
  });

  it("leaves other pages one shared copy, whatever the cookies or country", () => {
    expect(run("/notes", { cookies: { qb_exam: "nda", "sb-x-auth-token": "t" }, country: "US" }).variant).toBeUndefined();
  });

  it("splits / by sign-in cookie and chosen exam, not by country", () => {
    const anon = run("/").variant;
    expect(run("/", { cookies: { qb_exam: "nda" } }).variant).not.toBe(anon);
    expect(run("/", { cookies: { "sb-abc-auth-token.0": "t" } }).variant).not.toBe(anon);
    expect(run("/", { cookies: { other: "x" } }).variant).toBe(anon);
    expect(run("/", { country: "US" }).variant).toBe(run("/", { country: "IN" }).variant);
  });

  it("splits /browse by country as well", () => {
    expect(run("/browse", { country: "US" }).variant).not.toBe(run("/browse", { country: "IN" }).variant);
    expect(run("/browse", { country: "IN", cookies: { qb_exam: "cds" } }).variant).not.toBe(run("/browse", { country: "IN" }).variant);
  });

  it("bounds a strange exam cookie to one value, so it cannot make endless copies", () => {
    const a = run("/", { cookies: { qb_exam: "<script>" } }).variant;
    expect(a).toBe(run("/", { cookies: { qb_exam: "x".repeat(200) } }).variant);
    expect(a).not.toMatch(/script/);
  });

  it("caches robots and sitemaps at CloudFront for an hour, though Next sends max-age=0", () => {
    const t: any = buildProdTemplate(base);
    const d = dist(t);
    const pats = d.CacheBehaviors.map((b: any) => b.PathPattern);
    for (const p of ["/robots.txt", "/sitemap*", "/questions-sitemap*"]) {
      const b = d.CacheBehaviors.find((x: any) => x.PathPattern === p);
      expect(b, p).toBeDefined();
      expect(b.TargetOriginId).toBe("server");
      expect(b.CachePolicyId).toEqual({ Ref: "FeedCachePolicy" });
      expect(pats.indexOf(p)).toBeLessThan(pats.indexOf("_next/*"));
    }
    const c = R(t).FeedCachePolicy.Properties.CachePolicyConfig;
    expect(c.MinTTL).toBe(3600);
    expect(c.ParametersInCacheKeyAndForwardedToOrigin.HeadersConfig.Headers).toContain("x-forwarded-host");
  });
});

/**
 * Part 2 of the bundle-size plan (owner 2026-12-10): headless Chrome (67 MB of the 243 MB server)
 * moves to its own function with the routes that print PDFs, so the main function stays under
 * Lambda's 250 MB zip limit. OpenNext's `functions.pdf` gives an extra origin + behaviours.
 */
describe("PDF function", () => {
  const split = {
    origins: { s3: {}, default: { streaming: true }, pdf: { type: "function", streaming: true } },
    behaviors: [
      { pattern: "api/export", origin: "pdf" },
      { pattern: "api/score/rimc/report*", origin: "pdf" },
      { pattern: "_next/data/*", origin: "default" },
      { pattern: "_next/*", origin: "s3" },
      { pattern: "*", origin: "default" },
    ],
  };
  const t: any = buildProdTemplate({ ...base, output: split });

  it("is a zip on Node 24 with the server's memory, timeout and settings", () => {
    const p = R(t).PdfFunction.Properties;
    expect(p.FunctionName).toBe("pyqvault-prod-pdf");
    expect(p.Runtime).toBe("nodejs24.x");
    expect(p.Code).toEqual({ S3Bucket: { Ref: "BucketName" }, S3Key: { Ref: "PdfCodeKey" } });
    expect(p.MemorySize).toBe(2048);
    expect(p.Timeout).toBe(60);
    expect(p.Environment.Variables).toEqual(env(t));
    expect(t.Parameters.PdfCodeKey).toEqual({ Type: "String" });
    expect(R(t).PdfLogs.Properties.LogGroupName).toBe("/aws/lambda/pyqvault-prod-pdf");
  });

  it("gets its own address behind the same secret, and CloudFront sends its paths there", () => {
    const d = dist(t);
    const o = d.Origins.find((x: any) => x.Id === "pdf");
    expect(o.DomainName).toEqual({ "Fn::Select": [2, { "Fn::Split": ["/", { "Fn::GetAtt": ["PdfUrl", "FunctionUrl"] }] }] });
    expect(o.OriginCustomHeaders).toEqual([{ HeaderName: "x-origin-verify", HeaderValue: { Ref: "OriginSecret" } }]);
    expect(o.OriginShield).toEqual({ Enabled: false }); // functions: Origin Shield off, said explicitly (2026-12-11, 2026-12-22)
    const to =(p: string) => d.CacheBehaviors.find((b: any) => b.PathPattern === p)?.TargetOriginId;
    expect(to("api/export")).toBe("pdf");
    expect(to("api/score/rimc/report*")).toBe("pdf");
    expect(to("_next/data/*")).toBe("server");
    expect(d.DefaultCacheBehavior.TargetOriginId).toBe("server");
    expect(R(t).PdfUrl.Properties.InvokeMode).toBe("RESPONSE_STREAM");
    expect(R(t).PdfUrlPermission.Properties.FunctionName).toEqual({ Ref: "PdfFunction" });
    expect(R(t).PdfInvokePermission.Properties.FunctionName).toEqual({ Ref: "PdfFunction" });
    expect(t.Outputs.PdfFunctionUrl).toEqual({ Value: { "Fn::GetAtt": ["PdfUrl", "FunctionUrl"] } });
  });

  it("emails on its errors", () => {
    const a = R(t).PdfErrorsAlarm.Properties;
    expect(a.MetricName).toBe("Errors");
    expect(a.Dimensions).toEqual([{ Name: "FunctionName", Value: { Ref: "PdfFunction" } }]);
  });

  it("is left out when the build has no pdf origin (the stack is as before)", () => {
    const plain: any = buildProdTemplate(base);
    expect(R(plain).PdfFunction).toBeUndefined();
    expect(plain.Parameters.PdfCodeKey).toBeUndefined();
    expect(plain.Outputs.PdfFunctionUrl).toBeUndefined();
    expect(dist(plain).Origins.map((o: any) => o.Id)).toEqual(["s3", "server"]);
  });

  it("refuses a function origin it does not know, rather than sending its paths to the server", () => {
    const odd = { ...split, origins: { ...split.origins, other: { type: "function" } } };
    expect(() => buildProdTemplate({ ...base, output: odd })).toThrow(/other/);
  });
});

/**
 * CloudFront request log (owner 2026-12-13). Server calls went 355k -> 577k a day while page views
 * stayed flat, and no number said why. CloudFront's standard log has one line per request (path,
 * user agent, cache hit or miss), so the split comes from data. Its own bucket: the classic log needs
 * ACLs on, which the main bucket deliberately has off. Kept 14 days (it carries visitors' IPs).
 */
describe("request log (owner 2026-12-13)", () => {
  const storage = JSON.parse(readFileSync("scripts/aws/prod-storage.json", "utf8"));

  it("logs every request to the log bucket when the deploy names one, never cookies", () => {
    const t = buildProdTemplate(base);
    expect(t.Parameters.RequestLogBucket).toEqual({ Type: "String", Default: "", Description: expect.any(String) });
    expect(t.Conditions.HasRequestLogs).toEqual({ "Fn::Not": [{ "Fn::Equals": [{ Ref: "RequestLogBucket" }, ""] }] });
    expect(dist(t).Logging).toEqual({
      "Fn::If": [
        "HasRequestLogs",
        { Bucket: { "Fn::Sub": "${RequestLogBucket}.s3.amazonaws.com" }, Prefix: "cloudfront/", IncludeCookies: false },
        { Ref: "AWS::NoValue" },
      ],
    });
  });

  it("keeps the log in its own private bucket for 14 days", () => {
    const b = storage.Resources.RequestLogs;
    expect(b.Type).toBe("AWS::S3::Bucket");
    expect(b.Properties.OwnershipControls).toEqual({ Rules: [{ ObjectOwnership: "BucketOwnerPreferred" }] });
    expect(b.Properties.PublicAccessBlockConfiguration).toEqual({ BlockPublicAcls: true, BlockPublicPolicy: true, IgnorePublicAcls: true, RestrictPublicBuckets: true });
    expect(b.Properties.LifecycleConfiguration.Rules).toEqual([{ Id: "expire-request-logs", Status: "Enabled", ExpirationInDays: 14 }]);
    expect(storage.Outputs.RequestLogBucket).toEqual({ Value: { Ref: "RequestLogs" } });
  });

  it("leaves the main bucket with ACLs off", () => {
    expect(storage.Resources.Bucket.Properties.OwnershipControls).toEqual({ Rules: [{ ObjectOwnership: "BucketOwnerEnforced" }] });
  });

  it("the deploy passes the storage stack's log bucket to the server stack", () => {
    const sh = readFileSync("scripts/aws/prod-deploy.sh", "utf8");
    expect(sh).toMatch(/REQUEST_LOGS=\$\(out "\$STORAGE" RequestLogBucket\)/);
    expect(sh).toMatch(/RequestLogBucket: process\.env\.REQUEST_LOGS/);
  });
});

/**
 * The edge-blocks sync (migration 0366): a function on a 2-minute schedule copies the blocks made
 * on /dashboard/bots into the key-value store the request function reads. Its code is a bundle
 * the deploy builds (scripts/aws/build-edge-blocks.mjs) and uploads, like the rebuild function.
 */
describe("edge-blocks sync", () => {
  const t = buildProdTemplate(base) as any;
  const r = R(t);

  it("runs from the uploaded bundle, on ARM, calling the server's route", () => {
    const p = r.EdgeBlocksFunction.Properties;
    expect(p.Code).toEqual({ S3Bucket: { Ref: "BucketName" }, S3Key: { Ref: "EdgeBlocksCodeKey" } });
    expect(t.Parameters.EdgeBlocksCodeKey.Type).toBe("String");
    expect(p.Handler).toBe("index.handler");
    expect(p.Architectures).toEqual(["arm64"]);
    expect(p.Environment.Variables.CRON_SECRET).toEqual({ Ref: "CronSecret" });
    expect(p.Environment.Variables.KVS_ARN).toEqual({ "Fn::GetAtt": ["EdgeBlocksStore", "Arn"] });
    expect(JSON.stringify(p.Environment.Variables.SYNC_URL)).toContain("/api/cron/edge-blocks");
  });

  it("may only read and write its own store", () => {
    const stmts = r.EdgeBlocksRole.Properties.Policies.flatMap((x: any) => x.PolicyDocument.Statement);
    expect(stmts).toEqual([
      {
        Effect: "Allow",
        Action: ["cloudfront-keyvaluestore:DescribeKeyValueStore", "cloudfront-keyvaluestore:ListKeys", "cloudfront-keyvaluestore:UpdateKeys"],
        Resource: { "Fn::GetAtt": ["EdgeBlocksStore", "Arn"] },
      },
    ]);
  });

  it("runs every 2 minutes with the other schedules' switch, no retries, and an alarm", () => {
    expect(r.EdgeBlocksRule.Properties.ScheduleExpression).toBe("rate(2 minutes)");
    expect(r.EdgeBlocksRule.Properties.State).toEqual({ "Fn::If": ["CronOn", "ENABLED", "DISABLED"] });
    expect(r.EdgeBlocksRetries.Properties.MaximumRetryAttempts).toBe(0);
    expect(r.EdgeBlocksPermission.Properties.SourceArn).toEqual({ "Fn::GetAtt": ["EdgeBlocksRule", "Arn"] });
    expect(r.EdgeBlocksErrorsAlarm.Properties.Dimensions[0].Value).toEqual({ Ref: "EdgeBlocksFunction" });
    expect(t.Outputs.EdgeBlocksFunctionName).toEqual({ Value: { Ref: "EdgeBlocksFunction" } });
  });

  it("is built, uploaded and passed by the deploy, then run once and the live request function tested", () => {
    const sh = readFileSync("scripts/aws/prod-deploy.sh", "utf8");
    expect(sh).toMatch(/node scripts\/aws\/build-edge-blocks\.mjs/);
    expect(sh).toMatch(/EdgeBlocksCodeKey: process\.env\.EDGE_BLOCKS/);
    expect(sh).toMatch(/aws cloudfront test-function --name pyqvault-prod-forward-host/);
    expect(sh).toMatch(/EdgeBlocksFunctionName/);
  });

  it("keeps the AWS SDK out of the app: only the sync's own files import it", () => {
    const pkg = JSON.parse(readFileSync("package.json", "utf8"));
    expect(pkg.devDependencies["@aws-sdk/client-cloudfront-keyvaluestore"]).toBeTruthy();
    expect(pkg.devDependencies["@aws-sdk/signature-v4a"]).toBeTruthy();
    expect(pkg.dependencies?.["@aws-sdk/client-cloudfront-keyvaluestore"]).toBeUndefined();
    const hits = (readdirSync("src", { recursive: true }) as string[])
      .filter((f) => /\.(ts|tsx|js|mjs)$/.test(f))
      .filter((f) => /from ["']@aws-sdk\//.test(readFileSync(`src/${f}`, "utf8")));
    expect(hits).toEqual([]);
  });
});
