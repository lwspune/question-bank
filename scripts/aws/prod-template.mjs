// AWS PRODUCTION: the CloudFront + Lambda stack (Mumbai), as a CloudFormation template built from
// what OpenNext wrote (.open-next/open-next.output.json). AWS plan Step 2 (owner 2026-12-03).
//
//   node scripts/aws/prod-template.mjs <open-next.output.json> <zip|image> <settings.json> <out.json>
//
// <settings.json> is the build's settings file; only its NAMES are read here (each becomes a hidden
// stack parameter and a server setting). The values go to CloudFormation at deploy time.
//
// Beyond the lab (lab-template.mjs):
// - the tag table (DynamoDB) and rebuild queue (SQS FIFO + its function), so `revalidateTag` and
//   `revalidate` work as on Vercel; the deploy seeds the table through the init function.
// - the origin guard: CloudFront sends x-origin-verify, the server refuses anything without it
//   (scripts/aws/originGuard.ts).
// - noindex on any host but ours (a viewer-response function on the page paths), so the stack can be proved on its
//   cloudfront.net address and keeps working unchanged once the domains point at it.
// - the domains, only when a certificate (us-east-1) is given.
// - the payment-check cron every 30 minutes, OFF until the switch (Vercel's runs until then): a small
//   function that calls the URL (CRON_CODE), never an EventBridge connection (see CRON_CODE).
// - alarm emails on server errors and throttling.
// - the firewall: Vercel's rules as blocks in the viewer-request function (firewallRules.mjs), plus
//   the blocks made on /dashboard/bots (0366): a key-value store the function reads, kept in step
//   with edge_blocks by the edge-blocks function every 2 minutes.
import { readFileSync, writeFileSync } from "node:fs";
import { SERVER_CACHE_HEADERS } from "./lab-template.mjs";
import { FIREWALL_BLOCKS, QUIET_PREFETCH } from "./firewallRules.mjs";

const RUNTIME = "nodejs24.x";
const PREFIX = "pyqvault-prod";
// Each code type has its own name (bundle plan Part 3, 2026-12-12): zip to image REPLACES the function,
// and CloudFormation refuses to replace a custom-named one (2026-12-08), so a switch either way is a
// new function, made and wired to CloudFront before the old one is deleted. Both log groups are kept.
const SERVER_NAME = `${PREFIX}-server`;
const SERVER_IMAGE_NAME = `${PREFIX}-server-image`;
const PDF_NAME = `${PREFIX}-pdf`;
/** Function origins OpenNext may add beside `default` (open-next.aws.prod.config.ts `functions`). */
const KNOWN_FUNCTIONS = ["pdf"];

const CACHING_OPTIMIZED = "658327ea-f89d-4fab-a63d-7e88639e58f6";
const ALL_VIEWER_EXCEPT_HOST = "b689b0a8-53d0-40ab-baf2-68738e2966ac";
// On the static files only (cost, 2026-12-11): Origin Shield bills every request that passes it, and
// most server requests cannot be cached, so on the function origins it was a charge with nothing back.
const ORIGIN_SHIELD = { Enabled: true, OriginShieldRegion: "ap-south-1" };
// Off is written out, never left out (2026-12-22): dropping the property on 2026-12-11 left the live
// server origin shielded (every uncacheable request billed, ~$0.21 a day) while the pdf origin, created
// in that same deploy, came up off. Read the live setting: check_only's "Origin Shield, live" step.
const NO_ORIGIN_SHIELD = { Enabled: false };
// data.pyqvault.com is left OFF on purpose (2026-12-12): the partner API and portal are for no search
// engine, so CloudFront marks every answer there noindex, the API's JSON included.
const OUR_DOMAINS = ["www.pyqvault.com", "pyqvault.com", "intl.pyqvault.com", "createquestionpaper.pyqvault.com"];

// Viewer request: copy the Host into x-forwarded-host (the server's host), and for the two pages
// whose middleware picks between cached copies (/ by sign-in and chosen exam, bare /browse by those
// and the country: routeHome, browseLandingRewrite) put the middleware's INPUTS into x-pv-variant.
// Both headers are in the cache key. On Vercel the middleware ran before the CDN; here CloudFront
// answers first, so without this one visitor's copy would be served to the rest.
// First of all, the firewall (firewallRules.mjs): a 403 to a blocked country, network, TLS fingerprint
// or user agent. A header CloudFront did not give blocks nothing; x-pv-fw records which it gave, the
// test address shows it and the deploy's Page check warns on a missing one.
const FW_CODE = JSON.stringify({ ...FIREWALL_BLOCKS, userAgents: FIREWALL_BLOCKS.userAgents.map((u) => u.toLowerCase()) });
// Then a bot's link preload (QUIET_PREFETCH in firewallRules.mjs) gets an empty 204: never the server.
const QP_CODE = JSON.stringify({ userAgents: QUIET_PREFETCH.userAgents.map((u) => u.toLowerCase()), except: QUIET_PREFETCH.except });
// The blocks made on /dashboard/bots (migration 0366): a network or TLS fingerprint in the edge
// key-value store (key a:<asn> or j:<ja4>, value its expiry in epoch seconds, written by the
// edge-blocks function from edge_blocks) gets the same 403. Read before anything else, and only
// when CloudFront gave the header; any store error, a missing key included, blocks nothing.
// The store's id is put in by the template (EDGE_BLOCKS_KVS_ID).
export const EDGE_BLOCKS_KVS_ID = "__EDGE_BLOCKS_KVS_ID__";
export const VIEWER_REQUEST_IMPORT = "import cf from 'cloudfront';";
export const VIEWER_REQUEST_CODE = `${VIEWER_REQUEST_IMPORT}
async function edgeBlocked(headers) {
  var keys = [];
  if (headers["cloudfront-viewer-asn"]) keys.push("a:" + headers["cloudfront-viewer-asn"].value);
  if (headers["cloudfront-viewer-ja4-fingerprint"]) keys.push("j:" + headers["cloudfront-viewer-ja4-fingerprint"].value);
  if (keys.length === 0) return false;
  try {
    var store = cf.kvs("${EDGE_BLOCKS_KVS_ID}");
    var now = Date.now() / 1000;
    for (var k = 0; k < keys.length; k++) {
      var until = 0;
      try { var raw = await store.get(keys[k]); until = Number(raw); } catch (e) { until = 0; }
      if (until > now) return true;
    }
  } catch (e) {
    return false;
  }
  return false;
}
async function handler(event) {
  var edgeHit = await edgeBlocked(event.request.headers);
  return route(event, edgeHit);
}
function route(event, edgeHit) {
  var request = event.request;
  var headers = request.headers;
  var fw = ${FW_CODE};
  var fwCountry = headers["cloudfront-viewer-country"] ? headers["cloudfront-viewer-country"].value : "";
  var fwAsn = headers["cloudfront-viewer-asn"] ? headers["cloudfront-viewer-asn"].value : "";
  var fwJa4 = headers["cloudfront-viewer-ja4-fingerprint"] ? headers["cloudfront-viewer-ja4-fingerprint"].value : "";
  var fwUa = headers["user-agent"] ? headers["user-agent"].value.toLowerCase() : "";
  var fwHit = edgeHit === true || (fwCountry !== "" && fw.countries.indexOf(fwCountry) !== -1) ||
    (fwAsn !== "" && fw.asn.indexOf(fwAsn) !== -1) ||
    (fwJa4 !== "" && fw.ja4.indexOf(fwJa4) !== -1);
  for (var u = 0; !fwHit && u < fw.userAgents.length; u++) {
    if (fwUa.indexOf(fw.userAgents[u]) !== -1) fwHit = true;
  }
  if (fwHit) return { statusCode: 403, statusDescription: "Forbidden" };
  headers["x-pv-fw"] = { value: "c" + (fwCountry ? 1 : 0) + ";a" + (fwAsn ? 1 : 0) + ";j" + (fwJa4 ? 1 : 0) };
  if (headers["next-router-prefetch"]) {
    var qp = ${QP_CODE};
    var qpHit = false;
    for (var q = 0; !qpHit && q < qp.userAgents.length; q++) {
      if (fwUa.indexOf(qp.userAgents[q]) !== -1) qpHit = true;
    }
    for (var x = 0; qpHit && x < qp.except.length; x++) {
      if (fwUa.indexOf(qp.except[x]) !== -1) qpHit = false;
    }
    if (qpHit) return { statusCode: 204, statusDescription: "No Content", headers: { "cache-control": { value: "no-store" } } };
  }
  // Vercel sent the apex to www with a 308 (a domain setting); without it every page has two copies.
  if (headers.host && headers.host.value.toLowerCase() === "pyqvault.com") {
    var parts = [];
    var qs = request.querystring || {};
    for (var key in qs) {
      var values = qs[key].multiValue || [qs[key]];
      for (var i = 0; i < values.length; i++) parts.push(values[i].value === "" ? key : key + "=" + values[i].value);
    }
    var location = "https://www.pyqvault.com" + request.uri + (parts.length ? "?" + parts.join("&") : "");
    return { statusCode: 308, statusDescription: "Permanent Redirect", headers: { location: { value: location } } };
  }
  headers["x-forwarded-host"] = { value: headers.host ? headers.host.value : "" };
  delete headers["x-pv-variant"];
  if (request.uri === "/" || request.uri === "/browse") {
    var cookies = request.cookies || {};
    var signedIn = "0";
    for (var name in cookies) {
      if (name.indexOf("sb-") === 0 && name.indexOf("auth-token") !== -1) signedIn = "1";
    }
    var exam = cookies.qb_exam ? cookies.qb_exam.value : "";
    if (!/^[a-z0-9-]{1,40}$/.test(exam)) exam = exam ? "?" : "-";
    var country = "-";
    if (request.uri === "/browse" && headers["cloudfront-viewer-country"]) {
      country = headers["cloudfront-viewer-country"].value;
    }
    headers["x-pv-variant"] = { value: "s" + signedIn + ";e" + exam + ";c" + country };
  }
  return request;
}`;

/** Added to Next's own cache-key headers: the host, the variant above and authorization. Ten at most (AWS). */
// authorization: CloudFront DROPS it from GET and HEAD to a function URL unless it is in the cache
// key, which broke every GET with a bearer (payment check, GoPost leads, nda-tracker by-ids) on
// 2026-12-04. In the key it is also never served across tokens.
const KEY_HEADERS = [...SERVER_CACHE_HEADERS, "x-forwarded-host", "x-pv-variant", "authorization"];

/** robots and sitemaps: Next sends max-age=0, which Vercel's CDN overrides and CloudFront obeys. */
const FEED_PATTERNS = ["/robots.txt", "/sitemap*", "/questions-sitemap*"];

/**
 * The payment-check caller: the schedule runs it every 30 minutes. It replaced an EventBridge
 * connection (2026-12-04), which a single 401 switched off for good, and which kept getting 401
 * while the same token sent by hand got 200. A failed call is logged and thrown (the alarm counts
 * it), and the next slot simply tries again. CommonJS, inline: no build, no package.
 */
export const CRON_CODE = `exports.handler = async () => {
  const res = await fetch(process.env.CRON_URL, {
    headers: { authorization: "Bearer " + process.env.CRON_SECRET },
    signal: AbortSignal.timeout(50000),
  });
  const body = (await res.text()).slice(0, 500);
  console.log("payment check: HTTP " + res.status + " " + body);
  if (!res.ok) throw new Error("payment check failed: HTTP " + res.status);
};
`;

/**
 * The data API's nightly snapshot caller (2026-12-11, migration 0345): at 00:30 IST it GETs the
 * snapshot route, which builds one exam per call and says how many remain, and calls again until
 * none do. Stops a call short of its own time limit; a failed call is logged and thrown (the next
 * night tries again, and the partner keeps yesterday's file). CommonJS, inline, like CRON_CODE.
 */
export const SNAPSHOT_CRON_CODE = `exports.handler = async (event, context) => {
  for (let call = 1; call <= 200; call++) {
    if (context.getRemainingTimeInMillis() < 70000) throw new Error("data snapshots: out of time after " + (call - 1) + " calls");
    const res = await fetch(process.env.CRON_URL, {
      headers: { authorization: "Bearer " + process.env.CRON_SECRET },
      signal: AbortSignal.timeout(65000),
    });
    const body = (await res.text()).slice(0, 500);
    console.log("data snapshots: HTTP " + res.status + " " + body);
    if (!res.ok) throw new Error("data snapshots failed: HTTP " + res.status);
    if (JSON.parse(body).remaining === 0) return;
  }
  throw new Error("data snapshots: still exams left after 200 calls");
};
`;

export const NOINDEX_CODE = `function handler(event) {
  var ours = ${JSON.stringify(OUR_DOMAINS)};
  var h = event.request.headers.host;
  var host = h && h.value ? h.value.toLowerCase() : "";
  var response = event.response;
  if (ours.indexOf(host) === -1) {
    response.headers["x-robots-tag"] = { value: "noindex, nofollow" };
    // Test address only: what CloudFront saw, so the country, cache variant and firewall inputs can be checked.
    var req = event.request.headers;
    if (req["cloudfront-viewer-country"]) response.headers["x-pv-country"] = { value: req["cloudfront-viewer-country"].value };
    if (req["x-pv-variant"]) response.headers["x-pv-variant"] = { value: req["x-pv-variant"].value };
    if (req["x-pv-fw"]) response.headers["x-pv-fw"] = { value: req["x-pv-fw"].value };
  }
  return response;
}`;

/** Names the stack sets itself, or that belong to AWS or Vercel: never taken from the settings file. */
export const RESERVED = /^(AWS_|LAMBDA_|_HANDLER$|VERCEL|HOST_PLATFORM$|ORIGIN_VERIFY_SECRET$|CACHE_|REVALIDATION_|BUCKET_|OPEN_NEXT_|NODE_ENV$)/;

export function settingParamName(name) {
  return `Set${name.replace(/[^A-Za-z0-9]/g, "")}`;
}

/**
 * @param {{ output: any, codeMode: "zip" | "image", settingNames: string[], serverArch?: "arm64" | "x86_64" }} input
 *   serverArch: the server function's chip, picked by the deploy from the built bundle
 *   (server-arch.mjs). ARM is 20% cheaper per second (cost, owner 2026-12-11); x86 by default. An
 *   image runs on either chip: the deploy builds it for the one it picks.
 */
export function buildProdTemplate({ output, codeMode, settingNames, serverArch = "x86_64" }) {
  if (!["arm64", "x86_64"].includes(serverArch)) throw new Error(`server chip not allowed: ${serverArch}`);
  const origins = output?.origins ?? {};
  if (!origins.s3) throw new Error("OpenNext output has no s3 origin");
  if (!origins.default) throw new Error("OpenNext output has no default server origin");
  for (const n of settingNames) {
    if (!/^[A-Z][A-Z0-9_]*$/.test(n) || RESERVED.test(n)) throw new Error(`setting name not allowed: ${n}`);
  }
  const streaming = origins.default.streaming === true;
  const ordered = (output.behaviors ?? []).filter((b) => b.pattern !== "*" && b.origin !== "imageOptimizer");
  // A split function (2026-12-10: headless Chrome's PDF routes) gets its own Lambda + address. An origin
  // this template does not know would otherwise have its paths sent to the main server, which does
  // not carry those routes: refuse it instead.
  for (const [name, o] of Object.entries(origins)) {
    if (o?.type === "function" && name !== "default" && name !== "imageOptimizer" && !KNOWN_FUNCTIONS.includes(name)) {
      throw new Error(`OpenNext output has a function origin this template does not know: ${name}`);
    }
  }
  const pdf = origins.pdf;
  const pdfStreaming = pdf?.streaming === true;

  const fnAssociations = [
    { EventType: "viewer-response", FunctionARN: { "Fn::GetAtt": ["NoIndex", "FunctionARN"] } },
  ];
  const serverBehavior = (pattern, policy = "ServerCachePolicy", target = "server") => ({
    ...(pattern ? { PathPattern: pattern } : {}),
    TargetOriginId: target,
    ViewerProtocolPolicy: "redirect-to-https",
    AllowedMethods: ["GET", "HEAD", "OPTIONS", "PUT", "PATCH", "POST", "DELETE"],
    CachedMethods: ["GET", "HEAD"],
    Compress: true,
    CachePolicyId: { Ref: policy },
    OriginRequestPolicyId: ALL_VIEWER_EXCEPT_HOST,
    FunctionAssociations: [
      { EventType: "viewer-request", FunctionARN: { "Fn::GetAtt": ["ForwardHost", "FunctionARN"] } },
      ...fnAssociations,
    ],
  });
  const s3Behavior = (pattern) => ({
    PathPattern: pattern,
    TargetOriginId: "s3",
    ViewerProtocolPolicy: "redirect-to-https",
    AllowedMethods: ["GET", "HEAD", "OPTIONS"],
    CachedMethods: ["GET", "HEAD"],
    Compress: true,
    CachePolicyId: CACHING_OPTIMIZED,
    // No noindex function here (cost, 2026-12-11): scripts, styles and images are not pages a search
    // engine lists (public/ holds no HTML or PDF), and every function run is billed.
  });

  const serverCode =
    codeMode === "image"
      ? { PackageType: "Image", Code: { ImageUri: { Ref: "CodeRef" } } }
      : { Runtime: RUNTIME, Handler: "index.handler", Code: { S3Bucket: { Ref: "BucketName" }, S3Key: { Ref: "CodeRef" } } };
  const zipCode = (key) => ({ Runtime: RUNTIME, Handler: "index.handler", Code: { S3Bucket: { Ref: "BucketName" }, S3Key: { Ref: key } } });

  const cacheEnv = {
    CACHE_BUCKET_NAME: { Ref: "BucketName" },
    CACHE_BUCKET_KEY_PREFIX: "_cache",
    CACHE_BUCKET_REGION: { Ref: "AWS::Region" },
    CACHE_DYNAMO_TABLE: { Ref: "TagTable" },
  };
  const settingParams = Object.fromEntries(settingNames.map((n) => [settingParamName(n), { Type: "String", NoEcho: true }]));
  const settingEnv = Object.fromEntries(settingNames.map((n) => [n, { Ref: settingParamName(n) }]));
  // The PDF function runs the same app (its own routes only), so it reads the same settings.
  const serverEnv = {
    ...settingEnv,
    HOST_PLATFORM: "aws",
    ORIGIN_VERIFY_SECRET: { Ref: "OriginSecret" },
    ...cacheEnv,
    BUCKET_NAME: { Ref: "BucketName" },
    BUCKET_KEY_PREFIX: "_assets",
    REVALIDATION_QUEUE_URL: { Ref: "RevalidationQueue" },
    REVALIDATION_QUEUE_REGION: { Ref: "AWS::Region" },
  };
  const functionOrigin = (id, urlResource) => ({
    Id: id,
    DomainName: { "Fn::Select": [2, { "Fn::Split": ["/", { "Fn::GetAtt": [urlResource, "FunctionUrl"] }] }] },
    CustomOriginConfig: { OriginProtocolPolicy: "https-only", OriginSSLProtocols: ["TLSv1.2"], OriginReadTimeout: 60 },
    OriginCustomHeaders: [{ HeaderName: "x-origin-verify", HeaderValue: { Ref: "OriginSecret" } }],
    OriginShield: NO_ORIGIN_SHIELD,
  });

  const role = (name, statements) => ({
    Type: "AWS::IAM::Role",
    Properties: {
      AssumeRolePolicyDocument: {
        Version: "2012-10-17",
        Statement: [{ Effect: "Allow", Principal: { Service: "lambda.amazonaws.com" }, Action: "sts:AssumeRole" }],
      },
      ManagedPolicyArns: ["arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"],
      Policies: [{ PolicyName: name, PolicyDocument: { Version: "2012-10-17", Statement: statements } }],
    },
  });
  const bucketRw = [
    { Effect: "Allow", Action: ["s3:GetObject", "s3:PutObject", "s3:DeleteObject"], Resource: { "Fn::Sub": "arn:aws:s3:::${BucketName}/*" } },
    { Effect: "Allow", Action: ["s3:ListBucket"], Resource: { "Fn::Sub": "arn:aws:s3:::${BucketName}" } },
  ];
  const tableRw = {
    Effect: "Allow",
    Action: ["dynamodb:GetItem", "dynamodb:Query", "dynamodb:PutItem", "dynamodb:BatchWriteItem", "dynamodb:BatchGetItem"],
    Resource: [{ "Fn::GetAtt": ["TagTable", "Arn"] }, { "Fn::Sub": "${TagTable.Arn}/index/*" }],
  };
  const logGroup = (name) => ({ Type: "AWS::Logs::LogGroup", Properties: { LogGroupName: `/aws/lambda/${name}`, RetentionInDays: 14 } });
  const alarm = (metric, threshold, description, fn = "ServerFunction") => ({
    Type: "AWS::CloudWatch::Alarm",
    Properties: {
      AlarmDescription: description,
      Namespace: "AWS/Lambda",
      MetricName: metric,
      Dimensions: [{ Name: "FunctionName", Value: { Ref: fn } }],
      Statistic: "Sum",
      Period: 300,
      EvaluationPeriods: 1,
      Threshold: threshold,
      ComparisonOperator: "GreaterThanOrEqualToThreshold",
      TreatMissingData: "notBreaching",
      AlarmActions: [{ Ref: "AlertTopic" }],
    },
  });

  const pdfResources = pdf
    ? {
        PdfLogs: logGroup(PDF_NAME),
        PdfFunction: {
          Type: "AWS::Lambda::Function",
          DependsOn: ["PdfLogs"],
          Properties: {
            FunctionName: PDF_NAME,
            Role: { "Fn::GetAtt": ["ServerRole", "Arn"] },
            ...zipCode("PdfCodeKey"),
            Architectures: ["x86_64"],
            MemorySize: 2048,
            Timeout: 60,
            Environment: { Variables: serverEnv },
          },
        },
        PdfUrl: {
          Type: "AWS::Lambda::Url",
          Properties: {
            TargetFunctionArn: { "Fn::GetAtt": ["PdfFunction", "Arn"] },
            AuthType: "NONE",
            InvokeMode: pdfStreaming ? "RESPONSE_STREAM" : "BUFFERED",
          },
        },
        PdfUrlPermission: {
          Type: "AWS::Lambda::Permission",
          Properties: { FunctionName: { Ref: "PdfFunction" }, Action: "lambda:InvokeFunctionUrl", Principal: "*", FunctionUrlAuthType: "NONE" },
        },
        PdfInvokePermission: {
          Type: "AWS::Lambda::Permission",
          Properties: { FunctionName: { Ref: "PdfFunction" }, Action: "lambda:InvokeFunction", Principal: "*", InvokedViaFunctionUrl: true },
        },
        PdfErrorsAlarm: alarm("Errors", 5, "PDF downloads: 5+ errors in 5 minutes", "PdfFunction"),
      }
    : {};

  return {
    AWSTemplateFormatVersion: "2010-09-09",
    Description: "PYQ Vault production: CloudFront + Lambda (Mumbai). AWS plan Step 2.",
    Parameters: {
      BucketName: { Type: "String" },
      CodeRef: { Type: "String", Description: "S3 key of the server zip, or the image URI" },
      RevalidationCodeKey: { Type: "String" },
      InitCodeKey: { Type: "String" },
      EdgeBlocksCodeKey: { Type: "String", Description: "S3 key of the edge-blocks sync's zip (edgeBlocksLambda.mjs, bundled)" },
      ...(pdf ? { PdfCodeKey: { Type: "String" } } : {}),
      OriginSecret: { Type: "String", NoEcho: true, MinLength: 32 },
      CronSecret: { Type: "String", NoEcho: true },
      CronEnabled: { Type: "String", AllowedValues: ["true", "false"], Default: "false" },
      AlertEmail: { Type: "String", Default: "", Description: "Alarm emails go here (AWS sends a confirm link first)" },
      Domains: { Type: "String", Default: "", Description: "Comma-separated, e.g. www.pyqvault.com,pyqvault.com" },
      CertificateArn: { Type: "String", Default: "", Description: "ACM certificate in us-east-1 covering Domains" },
      RequestLogBucket: { Type: "String", Default: "", Description: "Bucket for CloudFront's request log (prod-storage.json); empty = no log" },
      ...settingParams,
    },
    Conditions: {
      HasDomains: { "Fn::Not": [{ "Fn::Equals": [{ Ref: "CertificateArn" }, ""] }] },
      CronOn: { "Fn::Equals": [{ Ref: "CronEnabled" }, "true"] },
      HasAlertEmail: { "Fn::Not": [{ "Fn::Equals": [{ Ref: "AlertEmail" }, ""] }] },
      HasRequestLogs: { "Fn::Not": [{ "Fn::Equals": [{ Ref: "RequestLogBucket" }, ""] }] },
    },
    Resources: {
      ServerLogs: logGroup(SERVER_NAME),
      ServerImageLogs: logGroup(SERVER_IMAGE_NAME),
      RevalidationLogs: logGroup(`${PREFIX}-revalidation`),
      InitLogs: logGroup(`${PREFIX}-init`),

      TagTable: {
        Type: "AWS::DynamoDB::Table",
        Properties: {
          TableName: `${PREFIX}-tags`,
          BillingMode: "PAY_PER_REQUEST",
          AttributeDefinitions: [
            { AttributeName: "tag", AttributeType: "S" },
            { AttributeName: "path", AttributeType: "S" },
            { AttributeName: "revalidatedAt", AttributeType: "N" },
          ],
          KeySchema: [
            { AttributeName: "tag", KeyType: "HASH" },
            { AttributeName: "path", KeyType: "RANGE" },
          ],
          GlobalSecondaryIndexes: [
            {
              IndexName: "revalidate",
              KeySchema: [
                { AttributeName: "path", KeyType: "HASH" },
                { AttributeName: "revalidatedAt", KeyType: "RANGE" },
              ],
              Projection: { ProjectionType: "ALL" },
            },
          ],
        },
      },
      RevalidationQueue: {
        Type: "AWS::SQS::Queue",
        Properties: {
          QueueName: `${PREFIX}-revalidation.fifo`,
          FifoQueue: true,
          ReceiveMessageWaitTimeSeconds: 20,
          VisibilityTimeout: 60,
        },
      },

      ServerRole: role("server", [
        ...bucketRw,
        tableRw,
        { Effect: "Allow", Action: ["sqs:SendMessage"], Resource: { "Fn::GetAtt": ["RevalidationQueue", "Arn"] } },
      ]),
      ServerFunction: {
        Type: "AWS::Lambda::Function",
        DependsOn: [codeMode === "image" ? "ServerImageLogs" : "ServerLogs"],
        Properties: {
          FunctionName: codeMode === "image" ? SERVER_IMAGE_NAME : SERVER_NAME,
          Role: { "Fn::GetAtt": ["ServerRole", "Arn"] },
          ...serverCode,
          ...(codeMode === "image" ? {} : { Runtime: RUNTIME }),
          Architectures: [serverArch],
          // 1536 (cost, owner 2026-12-11; was 2048): the measured peak, 1,535 MB on 2026-12-11, was
          // with headless Chrome still in the server. Chrome now runs in the PDF function.
          MemorySize: 1536,
          Timeout: 60,
          Environment: { Variables: serverEnv },
        },
      },
      ServerUrl: {
        Type: "AWS::Lambda::Url",
        Properties: {
          TargetFunctionArn: { "Fn::GetAtt": ["ServerFunction", "Arn"] },
          AuthType: "NONE",
          InvokeMode: streaming ? "RESPONSE_STREAM" : "BUFFERED",
        },
      },
      ...pdfResources,
      ServerUrlPermission: {
        Type: "AWS::Lambda::Permission",
        Properties: { FunctionName: { Ref: "ServerFunction" }, Action: "lambda:InvokeFunctionUrl", Principal: "*", FunctionUrlAuthType: "NONE" },
      },
      ServerInvokePermission: {
        Type: "AWS::Lambda::Permission",
        Properties: { FunctionName: { Ref: "ServerFunction" }, Action: "lambda:InvokeFunction", Principal: "*", InvokedViaFunctionUrl: true },
      },

      RevalidationRole: role("revalidation", [
        {
          Effect: "Allow",
          Action: ["sqs:ReceiveMessage", "sqs:DeleteMessage", "sqs:GetQueueAttributes", "sqs:ChangeMessageVisibility"],
          Resource: { "Fn::GetAtt": ["RevalidationQueue", "Arn"] },
        },
      ]),
      RevalidationFunction: {
        Type: "AWS::Lambda::Function",
        DependsOn: ["RevalidationLogs"],
        Properties: {
          FunctionName: `${PREFIX}-revalidation`,
          Role: { "Fn::GetAtt": ["RevalidationRole", "Arn"] },
          ...zipCode("RevalidationCodeKey"),
          Architectures: ["x86_64"],
          MemorySize: 256,
          Timeout: 30,
        },
      },
      RevalidationMapping: {
        Type: "AWS::Lambda::EventSourceMapping",
        Properties: {
          EventSourceArn: { "Fn::GetAtt": ["RevalidationQueue", "Arn"] },
          FunctionName: { Ref: "RevalidationFunction" },
          BatchSize: 5,
        },
      },

      InitRole: role("init", [tableRw]),
      InitFunction: {
        Type: "AWS::Lambda::Function",
        DependsOn: ["InitLogs"],
        Properties: {
          FunctionName: `${PREFIX}-init`,
          Role: { "Fn::GetAtt": ["InitRole", "Arn"] },
          ...zipCode("InitCodeKey"),
          Architectures: ["x86_64"],
          MemorySize: 1024,
          Timeout: 300,
          Environment: { Variables: { ...cacheEnv } },
        },
      },

      ServerCachePolicy: {
        Type: "AWS::CloudFront::CachePolicy",
        Properties: {
          CachePolicyConfig: {
            Name: `${PREFIX}-server`,
            MinTTL: 0,
            DefaultTTL: 0,
            MaxTTL: 31536000,
            ParametersInCacheKeyAndForwardedToOrigin: {
              EnableAcceptEncodingGzip: true,
              EnableAcceptEncodingBrotli: true,
              HeadersConfig: { HeaderBehavior: "whitelist", Headers: KEY_HEADERS },
              CookiesConfig: { CookieBehavior: "none" },
              QueryStringsConfig: { QueryStringBehavior: "all" },
            },
          },
        },
      },
      FeedCachePolicy: {
        Type: "AWS::CloudFront::CachePolicy",
        Properties: {
          CachePolicyConfig: {
            Name: `${PREFIX}-feeds`,
            MinTTL: 3600,
            DefaultTTL: 3600,
            MaxTTL: 86400,
            ParametersInCacheKeyAndForwardedToOrigin: {
              EnableAcceptEncodingGzip: true,
              EnableAcceptEncodingBrotli: true,
              HeadersConfig: { HeaderBehavior: "whitelist", Headers: ["x-forwarded-host"] },
              CookiesConfig: { CookieBehavior: "none" },
              QueryStringsConfig: { QueryStringBehavior: "none" },
            },
          },
        },
      },
      ForwardHost: {
        Type: "AWS::CloudFront::Function",
        Properties: {
          Name: `${PREFIX}-forward-host`,
          AutoPublish: true,
          FunctionConfig: {
            Comment: "Host into x-forwarded-host; cache variant for / and /browse; firewall and edge blocks",
            Runtime: "cloudfront-js-2.0",
            KeyValueStoreAssociations: [{ KeyValueStoreARN: { "Fn::GetAtt": ["EdgeBlocksStore", "Arn"] } }],
          },
          FunctionCode: { "Fn::Join": ["", VIEWER_REQUEST_CODE.split(EDGE_BLOCKS_KVS_ID).flatMap((part, i) => (i === 0 ? [part] : [{ "Fn::GetAtt": ["EdgeBlocksStore", "Id"] }, part]))] },
        },
      },
      // The blocks made on /dashboard/bots (0366), read by the function above, written by EdgeBlocksFunction.
      EdgeBlocksStore: {
        Type: "AWS::CloudFront::KeyValueStore",
        Properties: { Name: `${PREFIX}-edge-blocks`, Comment: "Networks and TLS fingerprints blocked from /dashboard/bots: key a:<asn> or j:<ja4>, value the expiry (epoch s)" },
      },
      NoIndex: {
        Type: "AWS::CloudFront::Function",
        Properties: {
          Name: `${PREFIX}-noindex`,
          AutoPublish: true,
          FunctionConfig: { Comment: "noindex on any host but ours", Runtime: "cloudfront-js-2.0" },
          FunctionCode: NOINDEX_CODE,
        },
      },
      AssetsAccess: {
        Type: "AWS::CloudFront::OriginAccessControl",
        Properties: {
          OriginAccessControlConfig: { Name: `${PREFIX}-assets`, OriginAccessControlOriginType: "s3", SigningBehavior: "always", SigningProtocol: "sigv4" },
        },
      },
      Distribution: {
        Type: "AWS::CloudFront::Distribution",
        Properties: {
          DistributionConfig: {
            Enabled: true,
            Comment: "PYQ Vault production",
            HttpVersion: "http2and3",
            IPV6Enabled: true,
            PriceClass: "PriceClass_All",
            // One line per request (path, user agent, cache hit or miss), owner 2026-12-13: server calls
            // rose 355k -> 577k a day while page views stayed flat, and only this log can split them.
            // The classic log: free to write, only S3 storage is paid. Never cookies (sign-in tokens).
            Logging: {
              "Fn::If": [
                "HasRequestLogs",
                { Bucket: { "Fn::Sub": "${RequestLogBucket}.s3.amazonaws.com" }, Prefix: "cloudfront/", IncludeCookies: false },
                { Ref: "AWS::NoValue" },
              ],
            },
            Aliases: { "Fn::If": ["HasDomains", { "Fn::Split": [",", { Ref: "Domains" }] }, { Ref: "AWS::NoValue" }] },
            ViewerCertificate: {
              "Fn::If": [
                "HasDomains",
                { AcmCertificateArn: { Ref: "CertificateArn" }, SslSupportMethod: "sni-only", MinimumProtocolVersion: "TLSv1.2_2021" },
                { CloudFrontDefaultCertificate: true },
              ],
            },
            Origins: [
              {
                Id: "s3",
                DomainName: { "Fn::Sub": "${BucketName}.s3.${AWS::Region}.amazonaws.com" },
                OriginPath: "/_assets",
                S3OriginConfig: { OriginAccessIdentity: "" },
                OriginAccessControlId: { "Fn::GetAtt": ["AssetsAccess", "Id"] },
                OriginShield: ORIGIN_SHIELD,
              },
              functionOrigin("server", "ServerUrl"),
              ...(pdf ? [functionOrigin("pdf", "PdfUrl")] : []),
            ],
            DefaultCacheBehavior: serverBehavior(null),
            CacheBehaviors: [
              ...FEED_PATTERNS.map((p) => serverBehavior(p, "FeedCachePolicy")),
              ...ordered.map((b) =>
                b.origin === "s3"
                  ? s3Behavior(b.pattern)
                  : b.origin === "pdf"
                    ? serverBehavior(b.pattern, "ServerCachePolicy", "pdf")
                    : serverBehavior(b.pattern),
              ),
            ],
          },
        },
      },
      AssetsBucketPolicy: {
        Type: "AWS::S3::BucketPolicy",
        Properties: {
          Bucket: { Ref: "BucketName" },
          PolicyDocument: {
            Version: "2012-10-17",
            Statement: [
              {
                Effect: "Allow",
                Principal: { Service: "cloudfront.amazonaws.com" },
                Action: "s3:GetObject",
                Resource: { "Fn::Sub": "arn:aws:s3:::${BucketName}/_assets/*" },
                Condition: { StringEquals: { "AWS:SourceArn": { "Fn::Sub": "arn:aws:cloudfront::${AWS::AccountId}:distribution/${Distribution}" } } },
              },
            ],
          },
        },
      },

      // The payment check (Vercel Cron until the switch, 2026-12-04): every 30 minutes, its function GETs with the bearer.
      CronLogs: logGroup(`${PREFIX}-payment-check`),
      // Logs only: the function needs nothing in AWS, just the internet.
      CronFunctionRole: {
        Type: "AWS::IAM::Role",
        Properties: {
          AssumeRolePolicyDocument: {
            Version: "2012-10-17",
            Statement: [{ Effect: "Allow", Principal: { Service: "lambda.amazonaws.com" }, Action: "sts:AssumeRole" }],
          },
          ManagedPolicyArns: ["arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"],
        },
      },
      CronFunction: {
        Type: "AWS::Lambda::Function",
        DependsOn: ["CronLogs"],
        Properties: {
          FunctionName: `${PREFIX}-payment-check`,
          Role: { "Fn::GetAtt": ["CronFunctionRole", "Arn"] },
          Runtime: RUNTIME,
          Handler: "index.handler",
          Code: { ZipFile: CRON_CODE },
          Architectures: ["arm64"],
          MemorySize: 128,
          Timeout: 60,
          Environment: {
            Variables: {
              CRON_SECRET: { Ref: "CronSecret" },
              CRON_URL: {
                "Fn::If": [
                  "HasDomains",
                  { "Fn::Sub": ["https://${D}/api/cron/payment-check", { D: { "Fn::Select": [0, { "Fn::Split": [",", { Ref: "Domains" }] }] } }] },
                  { "Fn::Sub": "https://${Distribution.DomainName}/api/cron/payment-check" },
                ],
              },
            },
          },
        },
      },
      CronRetries: {
        Type: "AWS::Lambda::EventInvokeConfig",
        Properties: { FunctionName: { Ref: "CronFunction" }, Qualifier: "$LATEST", MaximumRetryAttempts: 0 },
      },
      PaymentCheckRule: {
        Type: "AWS::Events::Rule",
        Properties: {
          ScheduleExpression: "rate(30 minutes)",
          State: { "Fn::If": ["CronOn", "ENABLED", "DISABLED"] },
          Targets: [{ Id: "payment-check", Arn: { "Fn::GetAtt": ["CronFunction", "Arn"] } }],
        },
      },
      CronPermission: {
        Type: "AWS::Lambda::Permission",
        Properties: {
          FunctionName: { Ref: "CronFunction" },
          Action: "lambda:InvokeFunction",
          Principal: "events.amazonaws.com",
          SourceArn: { "Fn::GetAtt": ["PaymentCheckRule", "Arn"] },
        },
      },

      // The data API's nightly snapshot build (0345): 00:30 IST, before the 01:00 sync window.
      DataSnapshotLogs: logGroup(`${PREFIX}-data-snapshots`),
      DataSnapshotFunction: {
        Type: "AWS::Lambda::Function",
        DependsOn: ["DataSnapshotLogs"],
        Properties: {
          FunctionName: `${PREFIX}-data-snapshots`,
          Role: { "Fn::GetAtt": ["CronFunctionRole", "Arn"] },
          Runtime: RUNTIME,
          Handler: "index.handler",
          Code: { ZipFile: SNAPSHOT_CRON_CODE },
          Architectures: ["arm64"],
          MemorySize: 128,
          Timeout: 900,
          Environment: {
            Variables: {
              CRON_SECRET: { Ref: "CronSecret" },
              CRON_URL: {
                "Fn::If": [
                  "HasDomains",
                  { "Fn::Sub": ["https://${D}/api/cron/data-snapshots", { D: { "Fn::Select": [0, { "Fn::Split": [",", { Ref: "Domains" }] }] } }] },
                  { "Fn::Sub": "https://${Distribution.DomainName}/api/cron/data-snapshots" },
                ],
              },
            },
          },
        },
      },
      DataSnapshotRetries: {
        Type: "AWS::Lambda::EventInvokeConfig",
        Properties: { FunctionName: { Ref: "DataSnapshotFunction" }, Qualifier: "$LATEST", MaximumRetryAttempts: 0 },
      },
      DataSnapshotRule: {
        Type: "AWS::Events::Rule",
        Properties: {
          ScheduleExpression: "cron(0 19 * * ? *)",
          State: { "Fn::If": ["CronOn", "ENABLED", "DISABLED"] },
          Targets: [{ Id: "data-snapshots", Arn: { "Fn::GetAtt": ["DataSnapshotFunction", "Arn"] } }],
        },
      },
      DataSnapshotPermission: {
        Type: "AWS::Lambda::Permission",
        Properties: {
          FunctionName: { Ref: "DataSnapshotFunction" },
          Action: "lambda:InvokeFunction",
          Principal: "events.amazonaws.com",
          SourceArn: { "Fn::GetAtt": ["DataSnapshotRule", "Arn"] },
        },
      },

      // The edge-blocks sync (0366): every 2 minutes it asks the server what changed on /dashboard/bots
      // and writes that into EdgeBlocksStore. Nothing pending = no store call (billed per call).
      EdgeBlocksLogs: logGroup(`${PREFIX}-edge-blocks`),
      EdgeBlocksRole: {
        Type: "AWS::IAM::Role",
        Properties: {
          AssumeRolePolicyDocument: {
            Version: "2012-10-17",
            Statement: [{ Effect: "Allow", Principal: { Service: "lambda.amazonaws.com" }, Action: "sts:AssumeRole" }],
          },
          ManagedPolicyArns: ["arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"],
          Policies: [
            {
              PolicyName: "edge-blocks-store",
              PolicyDocument: {
                Version: "2012-10-17",
                Statement: [
                  {
                    Effect: "Allow",
                    Action: ["cloudfront-keyvaluestore:DescribeKeyValueStore", "cloudfront-keyvaluestore:ListKeys", "cloudfront-keyvaluestore:UpdateKeys"],
                    Resource: { "Fn::GetAtt": ["EdgeBlocksStore", "Arn"] },
                  },
                ],
              },
            },
          ],
        },
      },
      EdgeBlocksFunction: {
        Type: "AWS::Lambda::Function",
        DependsOn: ["EdgeBlocksLogs"],
        Properties: {
          FunctionName: `${PREFIX}-edge-blocks`,
          Role: { "Fn::GetAtt": ["EdgeBlocksRole", "Arn"] },
          ...zipCode("EdgeBlocksCodeKey"),
          Architectures: ["arm64"],
          MemorySize: 256,
          Timeout: 60,
          Environment: {
            Variables: {
              CRON_SECRET: { Ref: "CronSecret" },
              KVS_ARN: { "Fn::GetAtt": ["EdgeBlocksStore", "Arn"] },
              SYNC_URL: {
                "Fn::If": [
                  "HasDomains",
                  { "Fn::Sub": ["https://${D}/api/cron/edge-blocks", { D: { "Fn::Select": [0, { "Fn::Split": [",", { Ref: "Domains" }] }] } }] },
                  { "Fn::Sub": "https://${Distribution.DomainName}/api/cron/edge-blocks" },
                ],
              },
            },
          },
        },
      },
      EdgeBlocksRetries: {
        Type: "AWS::Lambda::EventInvokeConfig",
        Properties: { FunctionName: { Ref: "EdgeBlocksFunction" }, Qualifier: "$LATEST", MaximumRetryAttempts: 0 },
      },
      EdgeBlocksRule: {
        Type: "AWS::Events::Rule",
        Properties: {
          ScheduleExpression: "rate(2 minutes)",
          State: { "Fn::If": ["CronOn", "ENABLED", "DISABLED"] },
          Targets: [{ Id: "edge-blocks", Arn: { "Fn::GetAtt": ["EdgeBlocksFunction", "Arn"] } }],
        },
      },
      EdgeBlocksPermission: {
        Type: "AWS::Lambda::Permission",
        Properties: {
          FunctionName: { Ref: "EdgeBlocksFunction" },
          Action: "lambda:InvokeFunction",
          Principal: "events.amazonaws.com",
          SourceArn: { "Fn::GetAtt": ["EdgeBlocksRule", "Arn"] },
        },
      },

      AlertTopic: {
        Type: "AWS::SNS::Topic",
        Properties: {
          TopicName: `${PREFIX}-alerts`,
          Subscription: { "Fn::If": ["HasAlertEmail", [{ Protocol: "email", Endpoint: { Ref: "AlertEmail" } }], { Ref: "AWS::NoValue" }] },
        },
      },
      ServerErrorsAlarm: alarm("Errors", 10, "Server: 10+ errors in 5 minutes"),
      ServerThrottlesAlarm: alarm("Throttles", 1, "Server throttled: concurrency limit reached"),
      RevalidationErrorsAlarm: alarm("Errors", 10, "Page rebuilds: 10+ errors in 5 minutes", "RevalidationFunction"),
      PaymentCheckErrorsAlarm: alarm("Errors", 1, "Payment check failed (next try in 30 minutes)", "CronFunction"),
      EdgeBlocksErrorsAlarm: alarm("Errors", 3, "Edge blocks sync: 3 failed runs in 5 minutes (blocks made on /dashboard/bots are not reaching CloudFront)", "EdgeBlocksFunction"),
      DataSnapshotErrorsAlarm: alarm("Errors", 1, "Data API snapshot build failed (partners keep the last file; next try 00:30 IST)", "DataSnapshotFunction"),
    },
    Outputs: {
      SiteUrl: { Value: { "Fn::Sub": "https://${Distribution.DomainName}" } },
      DistributionId: { Value: { Ref: "Distribution" } },
      DistributionDomain: { Value: { "Fn::GetAtt": ["Distribution", "DomainName"] } },
      FunctionUrl: { Value: { "Fn::GetAtt": ["ServerUrl", "FunctionUrl"] } },
      InitFunctionName: { Value: { Ref: "InitFunction" } },
      ServerFunctionName: { Value: { Ref: "ServerFunction" } },
      EdgeBlocksFunctionName: { Value: { Ref: "EdgeBlocksFunction" } },
      ...(pdf ? { PdfFunctionUrl: { Value: { "Fn::GetAtt": ["PdfUrl", "FunctionUrl"] } } } : {}),
    },
  };
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop())) {
  const [file, codeMode, settingsFile, out, serverArch = "x86_64"] = process.argv.slice(2);
  if (!file || !["zip", "image"].includes(codeMode) || !settingsFile || !out) {
    console.error("usage: prod-template.mjs <open-next.output.json> <zip|image> <settings.json> <out.json> [arm64|x86_64]");
    process.exit(2);
  }
  const settingNames = Object.keys(JSON.parse(readFileSync(settingsFile, "utf8"))).filter((n) => !RESERVED.test(n)).sort();
  const t = buildProdTemplate({ output: JSON.parse(readFileSync(file, "utf8")), codeMode, settingNames, serverArch });
  writeFileSync(out, JSON.stringify(t, null, 1));
  console.log(`template: ${codeMode}, server on ${serverArch}, ${settingNames.length} settings (names only): ${settingNames.join(" ")}`);
}
