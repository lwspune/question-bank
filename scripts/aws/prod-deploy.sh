#!/usr/bin/env bash
# Deploy the built .open-next output to AWS PRODUCTION (CloudFront + Lambda in ap-south-1).
# AWS plan Step 2 (owner 2026-12-03). Run by .github/workflows/aws-prod.yml with AWS credentials
# from the GitHub deploy role (no keys) and these in the environment:
#   SETTINGS       path of the build's settings file (every app setting, JSON); values never echoed
#   CRON_ENABLED   "true"/"false"; empty keeps the live stack's value (on since the switch, 2026-12-04)
#   DOMAINS, CERT_ARN   the domains and their us-east-1 certificate; empty keeps the live stack's,
#                  "none" clears them (liveSettings in prod-params.mjs)
#   ALERT_EMAIL    where alarm emails go (may be empty)
# Writes the site address to $RUNNER_TEMP/site-url.txt and the function URL to function-url.txt.
set -euo pipefail

REGION=ap-south-1
STORAGE=pyqvault-prod-storage
STACK=pyqvault-prod
SERVER=.open-next/server-functions/default
# The PDF routes' own function (open-next.aws.prod.config.ts functions.pdf, 2026-12-10): headless
# Chrome lives there, not in the server. Absent from a build made without the split.
PDF=.open-next/server-functions/pdf
export AWS_REGION=$REGION AWS_DEFAULT_REGION=$REGION

out() { aws cloudformation describe-stacks --stack-name "$1" --query "Stacks[0].Outputs[?OutputKey=='$2'].OutputValue" --output text; }

clear_failed() {
  local s
  s=$(aws cloudformation describe-stacks --stack-name "$1" --query 'Stacks[0].StackStatus' --output text 2>/dev/null || echo NONE)
  if [ "$s" = "ROLLBACK_COMPLETE" ] || [ "$s" = "CREATE_FAILED" ] || [ "$s" = "ROLLBACK_FAILED" ]; then
    echo "stack $1 is $s from an earlier failed create; deleting it"
    aws cloudformation delete-stack --stack-name "$1"
    aws cloudformation wait stack-delete-complete --stack-name "$1"
  fi
}

events() {
  aws cloudformation describe-stack-events --stack-name "$1" --output json \
    | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{for(const e of JSON.parse(s).StackEvents.filter(e=>/FAILED/.test(e.ResourceStatus)).slice(0,20))console.log(e.LogicalResourceId+" "+e.ResourceStatus+": "+e.ResourceStatusReason)})' || true
}

for d in .open-next/revalidation-function .open-next/dynamodb-provider; do
  [ -d "$d" ] || { echo "::error::$d is missing: was the build made with open-next.aws.prod.config.ts?"; exit 1; }
done

echo "== storage stack"
clear_failed "$STORAGE"
aws cloudformation deploy --stack-name "$STORAGE" --template-file scripts/aws/prod-storage.json --no-fail-on-empty-changeset || { events "$STORAGE"; exit 1; }
BUCKET=$(out "$STORAGE" BucketName)
REPO=$(out "$STORAGE" RepositoryUri)
REQUEST_LOGS=$(out "$STORAGE" RequestLogBucket)
echo "bucket $BUCKET"

echo "== origin secret (made once, kept in Parameter Store; changing it on every deploy would 403 the site while CloudFront and Lambda update at different moments)"
if ! ORIGIN_SECRET=$(aws ssm get-parameter --name /pyqvault-prod/origin-secret --with-decryption --query Parameter.Value --output text 2>/dev/null); then
  ORIGIN_SECRET=$(openssl rand -hex 24)
  aws ssm put-parameter --name /pyqvault-prod/origin-secret --type SecureString --value "$ORIGIN_SECRET" >/dev/null
  echo "made a new one"
fi
echo "::add-mask::$ORIGIN_SECRET"

echo "== code"
tag="r${GITHUB_RUN_ID:-local}-${GITHUB_RUN_ATTEMPT:-1}"
zip_up() { (cd "$1" && zip -qr -X "$RUNNER_TEMP/$2.zip" .) && aws s3 cp "$RUNNER_TEMP/$2.zip" "s3://$BUCKET/_code/$tag-$2.zip" --only-show-errors; echo "_code/$tag-$2.zip"; }
size_mb=$(du -sm "$SERVER" | cut -f1)
# The server ships as a container image, always (bundle plan Part 3, owner 2026-12-10): Lambda caps a
# zip at 250 MB unzipped and the bundle reached 245 MB; an image may be 10 GB. The image's function
# has its own name (prod-template.mjs), so the move from the zip made a new function.
MODE=image
# The server's chip FIRST (cost, owner 2026-12-11): ARM when the bundle is plain JavaScript, else x86
# with a warning, so a compiled add-on never lands on the wrong chip (scripts/aws/server-arch.mjs).
ARCH=$(node scripts/aws/server-arch.mjs "$SERVER" "$MODE")
if [ "$ARCH" != "arm64" ]; then echo "::warning::server stays on x86 (the reason is printed above): it costs 20% more per second than ARM"; fi
echo "server chip: $ARCH"
PLATFORM=amd64; [ "$ARCH" = "arm64" ] && PLATFORM=arm64
# FROM + COPY only, so building for the other chip runs nothing and needs no emulator. Lambda refuses
# an image index carrying a provenance or SBOM entry, so the build leaves both out.
printf 'FROM public.ecr.aws/lambda/nodejs:24\nCOPY . ${LAMBDA_TASK_ROOT}/\nCMD ["index.handler"]\n' > "$RUNNER_TEMP/Dockerfile"
aws ecr get-login-password | docker login --username AWS --password-stdin "${REPO%%/*}" >/dev/null
docker build -q --platform "linux/$PLATFORM" --provenance=false --sbom=false -f "$RUNNER_TEMP/Dockerfile" -t "$REPO:$tag" "$SERVER"
built=$(docker image inspect --format '{{.Architecture}}' "$REPO:$tag")
[ "$built" = "$PLATFORM" ] || { echo "::error::the server image was built for $built, not $PLATFORM"; exit 1; }
docker push -q "$REPO:$tag" >/dev/null
CODE="$REPO@$(aws ecr describe-images --repository-name pyqvault-prod-server --image-ids imageTag="$tag" --query 'imageDetails[0].imageDigest' --output text)"
REVAL=$(zip_up .open-next/revalidation-function revalidation | tail -n 1)
INIT=$(zip_up .open-next/dynamodb-provider init | tail -n 1)
# The edge-blocks sync (0366): bundled here with esbuild, from devDependencies the app never imports.
node scripts/aws/build-edge-blocks.mjs "$RUNNER_TEMP/edge-blocks"
EDGE_BLOCKS=$(zip_up "$RUNNER_TEMP/edge-blocks" edge-blocks | tail -n 1)
echo "server ${size_mb} MB unzipped -> $MODE ($CODE); rebuild $REVAL; init $INIT; edge blocks $EDGE_BLOCKS"
PDF_CODE=""
if [ -d "$PDF" ]; then
  pdf_mb=$(du -sm "$PDF" | cut -f1)
  [ "$pdf_mb" -le 249 ] || { echo "::error::the PDF function is ${pdf_mb} MB unzipped, past Lambda's 250 MB zip limit"; exit 1; }
  PDF_CODE=$(zip_up "$PDF" pdf | tail -n 1)
  echo "pdf ${pdf_mb} MB unzipped -> zip ($PDF_CODE)"
fi
echo "$MODE ${size_mb}" > "$RUNNER_TEMP/code-mode.txt"

echo "== static files and stored pages"
aws s3 sync .open-next/assets "s3://$BUCKET/_assets/" --only-show-errors --delete --exclude "_next/*" \
  --cache-control "public,max-age=0,s-maxage=31536000,must-revalidate"
aws s3 sync .open-next/assets/_next "s3://$BUCKET/_assets/_next/" --only-show-errors \
  --cache-control "public,max-age=31536000,immutable"
if [ -d .open-next/cache ]; then
  aws s3 sync .open-next/cache "s3://$BUCKET/_cache/" --only-show-errors
  echo "stored pages: $(find .open-next/cache -type f | wc -l) files"
fi

echo "== server stack"
# The cron's bearer: AWS's schedule and AWS's server only have to agree with each other (Vercel Cron
# keeps its own until the switch), so it is made once and kept, like the origin secret.
if ! CRON_SECRET=$(aws ssm get-parameter --name /pyqvault-prod/cron-secret --with-decryption --query Parameter.Value --output text 2>/dev/null); then
  CRON_SECRET=$(openssl rand -hex 32)
  aws ssm put-parameter --name /pyqvault-prod/cron-secret --type SecureString --value "$CRON_SECRET" >/dev/null
  echo "made a new cron secret"
fi
echo "::add-mask::$CRON_SECRET"
CS="$CRON_SECRET" node -e 'const fs=require("fs");const s=JSON.parse(fs.readFileSync(process.argv[1],"utf8"));s.CRON_SECRET=process.env.CS;fs.writeFileSync(process.argv[1],JSON.stringify(s),{mode:0o600})' "$SETTINGS"
export BUCKET CODE REVAL INIT EDGE_BLOCKS PDF_CODE ORIGIN_SECRET CRON_SECRET REQUEST_LOGS
# After CRON_SECRET joins the settings: the template takes its parameter names from that file.
node scripts/aws/prod-template.mjs .open-next/open-next.output.json "$MODE" "$SETTINGS" "$RUNNER_TEMP/prod-template.json" "$ARCH"
# Domains, certificate, cron: an empty input KEEPS the live stack's value (prod-params.mjs liveSettings).
# Since the switch (2026-12-04) an empty Domains would take pyqvault.com off CloudFront.
aws cloudformation describe-stacks --stack-name "$STACK" --query "Stacks[0].Parameters" --output json > "$RUNNER_TEMP/live.json" 2>/dev/null || echo "[]" > "$RUNNER_TEMP/live.json"
LIVE=$(node scripts/aws/prod-params.mjs live "$RUNNER_TEMP/live.json") || exit 1
DOMAINS=$(node -e 'console.log(JSON.parse(process.argv[1]).Domains)' "$LIVE")
CERT_ARN=$(node -e 'console.log(JSON.parse(process.argv[1]).CertificateArn)' "$LIVE")
CRON_ENABLED=$(node -e 'console.log(JSON.parse(process.argv[1]).CronEnabled)' "$LIVE")
echo "domains: ${DOMAINS:-none} · cron: $CRON_ENABLED"
export DOMAINS CERT_ARN CRON_ENABLED
node -e '
  const fs = require("fs");
  fs.writeFileSync(process.argv[1], JSON.stringify({
    BucketName: process.env.BUCKET, CodeRef: process.env.CODE, RevalidationCodeKey: process.env.REVAL,
    InitCodeKey: process.env.INIT, EdgeBlocksCodeKey: process.env.EDGE_BLOCKS, OriginSecret: process.env.ORIGIN_SECRET, CronSecret: process.env.CRON_SECRET,
    CronEnabled: process.env.CRON_ENABLED || "false", AlertEmail: process.env.ALERT_EMAIL || "",
    Domains: process.env.DOMAINS || "", CertificateArn: process.env.CERT_ARN || "",
    RequestLogBucket: process.env.REQUEST_LOGS || "",
    ...(process.env.PDF_CODE ? { PdfCodeKey: process.env.PDF_CODE } : {}),
  }), { mode: 0o600 });' "$RUNNER_TEMP/fixed.json"
node scripts/aws/prod-params.mjs "$SETTINGS" "$RUNNER_TEMP/fixed.json" "$RUNNER_TEMP/params.args"
mapfile -d '' PARAMS < "$RUNNER_TEMP/params.args"
clear_failed "$STACK"
aws cloudformation deploy --stack-name "$STACK" --template-file "$RUNNER_TEMP/prod-template.json" \
  --s3-bucket "$BUCKET" --s3-prefix _templates \
  --capabilities CAPABILITY_IAM --no-fail-on-empty-changeset \
  --parameter-overrides "${PARAMS[@]}" \
  || { events "$STACK"; exit 1; }
rm -f "$RUNNER_TEMP/fixed.json" "$RUNNER_TEMP/params.args"

echo "== seed the tag table from this build"
aws lambda invoke --function-name "$(out "$STACK" InitFunctionName)" --cli-binary-format raw-in-base64-out \
  --payload '{"requestType":"update"}' "$RUNNER_TEMP/init.json" --query 'FunctionError' --output text
cat "$RUNNER_TEMP/init.json"; echo
grep -q '"resourceId":"dynamodb-cache"' "$RUNNER_TEMP/init.json" || { echo "::error::tag table seed failed"; exit 1; }

SITE=$(out "$STACK" SiteUrl)
DIST=$(out "$STACK" DistributionId)
echo "$SITE" > "$RUNNER_TEMP/site-url.txt"
out "$STACK" FunctionUrl > "$RUNNER_TEMP/function-url.txt"
if [ -n "$PDF_CODE" ]; then out "$STACK" PdfFunctionUrl > "$RUNNER_TEMP/pdf-function-url.txt"; fi
aws cloudfront create-invalidation --distribution-id "$DIST" --paths "/*" --query 'Invalidation.Id' --output text

# Cost (2026-12-11): the stored pages of all builds but this one and the one live before it are
# deleted by the workflow's "Delete old stored pages" step, AFTER the Page check
# (scripts/aws/prune-cache.mjs). Here, with this build live, only record what that step needs.
if [ -d .open-next/cache ]; then
  BUILD_IDS=$(find .open-next/cache -mindepth 1 -maxdepth 1 -type d ! -name __fetch -printf '%f\n')
  if [ "$(printf '%s\n' "$BUILD_IDS" | grep -c .)" = "1" ]; then
    echo "$BUCKET" > "$RUNNER_TEMP/prune-bucket.txt"
    echo "$BUILD_IDS" > "$RUNNER_TEMP/prune-build-id.txt"
  else
    echo "::warning::expected one build folder in .open-next/cache, found: $BUILD_IDS; old stored pages left"
  fi
fi
# The tag rows of old builds stay (deleting is billed like writing; prune-cache.mjs says why): watch
# the table's size here. AWS refreshes these two numbers about every 6 hours.
aws dynamodb describe-table --table-name "$(aws cloudformation describe-stack-resource --stack-name "$STACK" --logical-resource-id TagTable --query StackResourceDetail.PhysicalResourceId --output text)" \
  --query '[Table.ItemCount, Table.TableSizeBytes]' --output text \
  | awk '{ printf "tag table: %d rows, %.2f GB (25 GB of storage is free)\n", $1, $2 / 1e9 }' || echo "tag table size: not read"

# The payment check is a small function on a 30-minute schedule (an EventBridge connection before
# 2026-12-04, which one 401 switched off for good). With the schedule on, call it once now, so a
# deploy proves it at once instead of half an hour later. Only the HTTP status is printed: the
# answer names payments and this log is public.
if [ "$CRON_ENABLED" = "true" ]; then
  CRON_FN=$(aws cloudformation describe-stack-resource --stack-name "$STACK" --logical-resource-id CronFunction --query StackResourceDetail.PhysicalResourceId --output text)
  aws lambda invoke --function-name "$CRON_FN" --log-type Tail --query LogResult --output text "$RUNNER_TEMP/cron-out.json"     | base64 -d | grep -oE 'payment check: HTTP [0-9]+|payment check failed: HTTP [0-9]+' | head -1 || echo "payment check: no answer logged"
  rm -f "$RUNNER_TEMP/cron-out.json"
fi
# The request function now reads the edge-blocks store (0366): run the LIVE one once in CloudFront's
# own runtime, with a network no visitor has (private-use AS4294967294), so a store lookup happens.
# It must hand the request on. A failure here means every page is failing: fix it at once.
FH_ETAG=$(aws cloudfront describe-function --name pyqvault-prod-forward-host --stage LIVE --query ETag --output text 2>/dev/null || true)
if [ -n "$FH_ETAG" ] && [ "$FH_ETAG" != "None" ]; then
  printf '%s' '{"version":"1.0","context":{"eventType":"viewer-request"},"viewer":{"ip":"192.0.2.1"},"request":{"method":"GET","uri":"/notes","querystring":{},"headers":{"host":{"value":"www.pyqvault.com"},"cloudfront-viewer-asn":{"value":"4294967294"}},"cookies":{}}}' > "$RUNNER_TEMP/fn-event.json"
  if aws cloudfront test-function --name pyqvault-prod-forward-host --if-match "$FH_ETAG" --stage LIVE \
      --event-object "fileb://$RUNNER_TEMP/fn-event.json" --output json > "$RUNNER_TEMP/fn-test.json" 2>"$RUNNER_TEMP/fn-test.err"; then
    node -e '
      const t = JSON.parse(require("fs").readFileSync(process.argv[1], "utf8")).TestResult;
      const out = t.FunctionOutput || "";
      console.log("request function, live, in CloudFront: compute " + t.ComputeUtilization + "%, error: " + (t.FunctionErrorMessage || "none"));
      if (t.FunctionErrorMessage || !out.includes("x-forwarded-host")) { console.log("::error::the live request function did not hand the request on: " + (t.FunctionErrorMessage || out.slice(0, 300))); process.exit(1); }' "$RUNNER_TEMP/fn-test.json"
  else
    echo "::warning::could not test the live request function: $(head -c 300 "$RUNNER_TEMP/fn-test.err")"
  fi
fi

# One edge-blocks sync now, so a deploy proves it at once (counts only are logged: no network or fingerprint).
if [ "$CRON_ENABLED" = "true" ]; then
  aws lambda invoke --function-name "$(out "$STACK" EdgeBlocksFunctionName)" --log-type Tail --query LogResult --output text "$RUNNER_TEMP/edge-out.json" \
    | base64 -d | grep -oE 'edge blocks: [^"]*|edge blocks route: HTTP [0-9]+' | head -1 || echo "edge blocks: no answer logged"
  rm -f "$RUNNER_TEMP/edge-out.json"
fi
echo "site: $SITE"
