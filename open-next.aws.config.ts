// How the site is packed for AWS (CloudFront + Lambda in Mumbai) by OpenNext AWS, for the AWS lab
// (scripts/aws/README.md; AWS plan phase 2, 2026-12-01). Read only by
// `npx open-next build --config-path open-next.aws.config.ts` in .github/workflows/aws-lab.yml.
// open-next.config.ts beside it is the Cloudflare adapter's and is untouched.
//
// - wrapper aws-lambda-streaming: pages stream through the function URL (RESPONSE_STREAM).
// - incrementalCache s3-lite: stored pages in the lab's bucket under _cache/ (the pre-built ones
//   are uploaded with each deploy).
// - tagCache dummy + queue direct: the lab has no tag table and no revalidation queue. A page
//   past its revalidate time is rebuilt by a HEAD request from the server itself; revalidateTag
//   does nothing. Phase 3 (equivalent to production) replaces both.
// - buildCommand: the same build as Vercel's (`npm run build` writes the notes content files
//   first), with webpack, as on the Cloudflare trial (OpenNext AWS has open issues with Turbopack
//   on Next 16).
const config = {
  default: {
    override: {
      wrapper: "aws-lambda-streaming",
      converter: "aws-apigw-v2",
      incrementalCache: "s3-lite",
      tagCache: "dummy",
      queue: "direct",
    },
  },
  buildCommand: "npm run build -- --webpack",
};

export default config;
