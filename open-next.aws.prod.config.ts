// How the site is packed for AWS PRODUCTION (CloudFront + Lambda in Mumbai), read only by
// `npx open-next build --config-path open-next.aws.prod.config.ts` (scripts/aws/README.md,
// AWS plan Step 2, owner 2026-12-03). The lab keeps open-next.aws.config.ts.
//
// - wrapper: OpenNext's streaming wrapper behind the origin guard (scripts/aws/originGuard.ts), so
//   a request that skipped CloudFront gets 403 before Next runs.
// - incrementalCache s3-lite: stored pages in the bucket under _cache/ (the pre-built ones are
//   uploaded with each deploy), as in the lab.
// - tagCache dynamodb-lite: when each cache tag was last invalidated, so `revalidateTag` from a
//   superadmin edit refreshes every page carrying the tag. Seeded from the build by the
//   initialization function.
// - queue sqs-lite: a page past its `revalidate` time is rebuilt once, by the revalidation
//   function reading a FIFO queue, not by every visitor at once.
// - buildCommand: the same build as Vercel's, with webpack (as the lab).
// - functions.pdf (owner 2026-12-10): the routes that print with headless Chrome get their own
//   function, so Chrome (67 MB) leaves the main server, which Lambda caps at 250 MB unzipped. OpenNext
//   packs each function with only its own routes' traced files. Routes and paths: scripts/aws/pdfFunction.mjs.
import { PDF_PATTERNS, PDF_ROUTES } from "./scripts/aws/pdfFunction.mjs";

const override = {
  wrapper: () => import("./scripts/aws/guardedStreamingWrapper").then((m) => m.default),
  converter: "aws-apigw-v2",
  incrementalCache: "s3-lite",
  tagCache: "dynamodb-lite",
  queue: "sqs-lite",
};

const config = {
  default: { override },
  functions: {
    pdf: { routes: PDF_ROUTES, patterns: PDF_PATTERNS, override },
  },
  buildCommand: "npm run build -- --webpack",
};

export default config;
