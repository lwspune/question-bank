// The AWS lab's CloudFront + Lambda stack, as a CloudFormation template built from what OpenNext
// wrote (.open-next/open-next.output.json). AWS plan phase 2 (2026-12-01): the site on a
// cloudfront.net address, noindex, to measure India routing, speed and SEO parity against Vercel.
//
//   node scripts/aws/lab-template.mjs <open-next.output.json> <zip|image> <out.json>
//
// The S3 bucket lives in its own stack (scripts/aws/lab-storage.json) because the server's code
// must be uploaded to it before this stack can create the function.
//
// What the stack holds:
// - the server: ONE Lambda in ap-south-1 (Mumbai, beside the database) with a public function URL.
//   Its code is a zip in S3 or, when the unzipped bundle is past Lambda's 250 MB, a container image.
//   Only the three database settings go to it, as on the Cloudflare trial: no payment, email or
//   push keys reach the lab.
// - CloudFront in front: static files from S3 (`_assets/`), everything else from the server.
//   Every answer carries `X-Robots-Tag: noindex, nofollow` (a response headers policy), so the
//   lab address is never indexed as a copy of the site.
// - no image optimiser (the site uses no next/image), no tag table and no revalidation queue:
//   the lab's open-next.aws.config.ts uses the dummy tag cache and the direct queue.
import { readFileSync, writeFileSync } from "node:fs";

/** In the server's cache key: Next answers the same URL with HTML or an RSC payload by these. */
export const SERVER_CACHE_HEADERS = ["rsc", "next-router-prefetch", "next-router-state-tree", "next-url", "x-prerender-revalidate"];

// AWS managed policies (fixed ids, the same in every account).
const CACHING_OPTIMIZED = "658327ea-f89d-4fab-a63d-7e88639e58f6";
const ALL_VIEWER_EXCEPT_HOST = "b689b0a8-53d0-40ab-baf2-68738e2966ac";

// The function URL needs its own host in Host; the server needs the public one. CloudFront
// replaces Host with the origin's, so the viewer's host is copied first (as SST does).
const FORWARD_HOST_CODE = `function handler(event) {
  var request = event.request;
  request.headers["x-forwarded-host"] = request.headers.host;
  return request;
}`;

// Each code type has its own name, as in production (bundle plan Part 3, 2026-12-12): zip to image
// replaces the function, and CloudFormation refuses to replace a custom-named one.
const FUNCTION_NAME = "pyqvault-lab-server";
const IMAGE_FUNCTION_NAME = "pyqvault-lab-server-image";

// One shared cache beside the server (Mumbai). Without it a page's first visit at each US edge
// went to the server itself over a fresh connection: 716-847 ms (lab 12-03).
const ORIGIN_SHIELD = { Enabled: true, OriginShieldRegion: "ap-south-1" };

/**
 * @param {{ output: any, codeMode: "zip" | "image", serverArch?: "arm64" | "x86_64" }} input
 */
export function buildTemplate({ output, codeMode, serverArch = "x86_64" }) {
  if (!["arm64", "x86_64"].includes(serverArch)) throw new Error(`server chip not allowed: ${serverArch}`);
  const fnName = codeMode === "image" ? IMAGE_FUNCTION_NAME : FUNCTION_NAME;
  const logsId = codeMode === "image" ? "ServerImageLogs" : "ServerLogs";
  const origins = output?.origins ?? {};
  if (!origins.s3) throw new Error("OpenNext output has no s3 origin");
  if (!origins.default) throw new Error("OpenNext output has no default server origin");
  const streaming = origins.default.streaming === true;

  // OpenNext's own order, kept: CloudFront takes the FIRST matching pattern, and OpenNext lists the
  // server's patterns (`_next/data/*`) before the static folders (`_next/*`), which would swallow them.
  const ordered = (output.behaviors ?? []).filter((b) => b.pattern !== "*" && b.origin !== "imageOptimizer");

  const serverBehavior = (pattern) => ({
    ...(pattern ? { PathPattern: pattern } : {}),
    TargetOriginId: "server",
    ViewerProtocolPolicy: "redirect-to-https",
    AllowedMethods: ["GET", "HEAD", "OPTIONS", "PUT", "PATCH", "POST", "DELETE"],
    CachedMethods: ["GET", "HEAD"],
    Compress: true,
    CachePolicyId: { Ref: "ServerCachePolicy" },
    OriginRequestPolicyId: ALL_VIEWER_EXCEPT_HOST,
    ResponseHeadersPolicyId: { Ref: "NoIndexHeaders" },
    FunctionAssociations: [{ EventType: "viewer-request", FunctionARN: { "Fn::GetAtt": ["ForwardHost", "FunctionARN"] } }],
  });
  const s3Behavior = (pattern) => ({
    PathPattern: pattern,
    TargetOriginId: "s3",
    ViewerProtocolPolicy: "redirect-to-https",
    AllowedMethods: ["GET", "HEAD", "OPTIONS"],
    CachedMethods: ["GET", "HEAD"],
    Compress: true,
    CachePolicyId: CACHING_OPTIMIZED,
    ResponseHeadersPolicyId: { Ref: "NoIndexHeaders" },
  });

  const code =
    codeMode === "image"
      ? { PackageType: "Image", Code: { ImageUri: { Ref: "CodeRef" } } }
      : { Runtime: "nodejs22.x", Handler: "index.handler", Code: { S3Bucket: { Ref: "BucketName" }, S3Key: { Ref: "CodeRef" } } };

  return {
    AWSTemplateFormatVersion: "2010-09-09",
    Description: "PYQ Vault AWS lab: CloudFront + Lambda (Mumbai), noindex. AWS plan phase 2.",
    Parameters: {
      BucketName: { Type: "String" },
      CodeRef: { Type: "String", Description: "S3 key of the server zip, or the image URI" },
      SupabaseUrl: { Type: "String" },
      SupabaseAnonKey: { Type: "String", NoEcho: true },
      SupabaseServiceKey: { Type: "String", NoEcho: true },
    },
    Resources: {
      ServerLogs: {
        Type: "AWS::Logs::LogGroup",
        Properties: { LogGroupName: `/aws/lambda/${FUNCTION_NAME}`, RetentionInDays: 7 },
      },
      ServerImageLogs: {
        Type: "AWS::Logs::LogGroup",
        Properties: { LogGroupName: `/aws/lambda/${IMAGE_FUNCTION_NAME}`, RetentionInDays: 7 },
      },
      ServerRole: {
        Type: "AWS::IAM::Role",
        Properties: {
          AssumeRolePolicyDocument: {
            Version: "2012-10-17",
            Statement: [{ Effect: "Allow", Principal: { Service: "lambda.amazonaws.com" }, Action: "sts:AssumeRole" }],
          },
          ManagedPolicyArns: ["arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"],
          Policies: [
            {
              PolicyName: "cache-bucket",
              PolicyDocument: {
                Version: "2012-10-17",
                Statement: [
                  { Effect: "Allow", Action: ["s3:GetObject", "s3:PutObject", "s3:DeleteObject"], Resource: { "Fn::Sub": "arn:aws:s3:::${BucketName}/*" } },
                  { Effect: "Allow", Action: ["s3:ListBucket"], Resource: { "Fn::Sub": "arn:aws:s3:::${BucketName}" } },
                ],
              },
            },
          ],
        },
      },
      ServerFunction: {
        Type: "AWS::Lambda::Function",
        DependsOn: [logsId],
        Properties: {
          FunctionName: fnName,
          Role: { "Fn::GetAtt": ["ServerRole", "Arn"] },
          ...code,
          Architectures: [serverArch],
          MemorySize: 1536,
          Timeout: 30,
          Environment: {
            Variables: {
              NEXT_PUBLIC_SUPABASE_URL: { Ref: "SupabaseUrl" },
              NEXT_PUBLIC_SUPABASE_ANON_KEY: { Ref: "SupabaseAnonKey" },
              SUPABASE_SERVICE_ROLE_KEY: { Ref: "SupabaseServiceKey" },
              CACHE_BUCKET_NAME: { Ref: "BucketName" },
              CACHE_BUCKET_KEY_PREFIX: "_cache",
              CACHE_BUCKET_REGION: { Ref: "AWS::Region" },
              BUCKET_NAME: { Ref: "BucketName" },
              BUCKET_KEY_PREFIX: "_assets",
            },
          },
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
      // Since October 2025 a public function URL needs both permissions; the condition keeps the
      // second one from allowing any other way of calling the function.
      ServerUrlPermission: {
        Type: "AWS::Lambda::Permission",
        Properties: {
          FunctionName: { Ref: "ServerFunction" },
          Action: "lambda:InvokeFunctionUrl",
          Principal: "*",
          FunctionUrlAuthType: "NONE",
        },
      },
      ServerInvokePermission: {
        Type: "AWS::Lambda::Permission",
        Properties: {
          FunctionName: { Ref: "ServerFunction" },
          Action: "lambda:InvokeFunction",
          Principal: "*",
          InvokedViaFunctionUrl: true,
        },
      },
      ServerCachePolicy: {
        Type: "AWS::CloudFront::CachePolicy",
        Properties: {
          CachePolicyConfig: {
            Name: "pyqvault-lab-server",
            MinTTL: 0,
            DefaultTTL: 0,
            MaxTTL: 31536000,
            ParametersInCacheKeyAndForwardedToOrigin: {
              EnableAcceptEncodingGzip: true,
              EnableAcceptEncodingBrotli: true,
              HeadersConfig: { HeaderBehavior: "whitelist", Headers: SERVER_CACHE_HEADERS },
              CookiesConfig: { CookieBehavior: "none" },
              QueryStringsConfig: { QueryStringBehavior: "all" },
            },
          },
        },
      },
      NoIndexHeaders: {
        Type: "AWS::CloudFront::ResponseHeadersPolicy",
        Properties: {
          ResponseHeadersPolicyConfig: {
            Name: "pyqvault-lab-noindex",
            CustomHeadersConfig: { Items: [{ Header: "X-Robots-Tag", Value: "noindex, nofollow", Override: true }] },
          },
        },
      },
      ForwardHost: {
        Type: "AWS::CloudFront::Function",
        Properties: {
          Name: "pyqvault-lab-forward-host",
          AutoPublish: true,
          FunctionConfig: { Comment: "Copy the viewer's Host into x-forwarded-host", Runtime: "cloudfront-js-2.0" },
          FunctionCode: FORWARD_HOST_CODE,
        },
      },
      AssetsAccess: {
        Type: "AWS::CloudFront::OriginAccessControl",
        Properties: {
          OriginAccessControlConfig: {
            Name: "pyqvault-lab-assets",
            OriginAccessControlOriginType: "s3",
            SigningBehavior: "always",
            SigningProtocol: "sigv4",
          },
        },
      },
      Distribution: {
        Type: "AWS::CloudFront::Distribution",
        Properties: {
          DistributionConfig: {
            Enabled: true,
            Comment: "PYQ Vault AWS lab (noindex)",
            HttpVersion: "http2and3",
            IPV6Enabled: true,
            PriceClass: "PriceClass_All",
            Origins: [
              {
                Id: "s3",
                DomainName: { "Fn::Sub": "${BucketName}.s3.${AWS::Region}.amazonaws.com" },
                OriginPath: "/_assets",
                S3OriginConfig: { OriginAccessIdentity: "" },
                OriginAccessControlId: { "Fn::GetAtt": ["AssetsAccess", "Id"] },
                OriginShield: ORIGIN_SHIELD,
              },
              {
                Id: "server",
                // https://<id>.lambda-url.<region>.on.aws/ -> <id>.lambda-url.<region>.on.aws
                DomainName: { "Fn::Select": [2, { "Fn::Split": ["/", { "Fn::GetAtt": ["ServerUrl", "FunctionUrl"] }] }] },
                CustomOriginConfig: { OriginProtocolPolicy: "https-only", OriginSSLProtocols: ["TLSv1.2"], OriginReadTimeout: 30 },
                OriginShield: ORIGIN_SHIELD,
              },
            ],
            DefaultCacheBehavior: serverBehavior(null),
            CacheBehaviors: ordered.map((b) => (b.origin === "s3" ? s3Behavior(b.pattern) : serverBehavior(b.pattern))),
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
    },
    Outputs: {
      SiteUrl: { Value: { "Fn::Sub": "https://${Distribution.DomainName}" } },
      DistributionId: { Value: { Ref: "Distribution" } },
      FunctionUrl: { Value: { "Fn::GetAtt": ["ServerUrl", "FunctionUrl"] } },
      ServerFunctionName: { Value: { Ref: "ServerFunction" } },
    },
  };
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop())) {
  const [file, codeMode, out, serverArch = "x86_64"] = process.argv.slice(2);
  if (!file || !["zip", "image"].includes(codeMode) || !out) {
    console.error("usage: lab-template.mjs <open-next.output.json> <zip|image> <out.json> [arm64|x86_64]");
    process.exit(2);
  }
  const t = buildTemplate({ output: JSON.parse(readFileSync(file, "utf8")), codeMode, serverArch });
  writeFileSync(out, JSON.stringify(t, null, 1));
  const d = t.Resources.Distribution.Properties.DistributionConfig;
  console.log(`template: ${codeMode} on ${serverArch}, ${d.CacheBehaviors.length} routing rules + default, streaming ${t.Resources.ServerUrl.Properties.InvokeMode}`);
}
