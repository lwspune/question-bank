#!/usr/bin/env bash
# Deploy the built .open-next output to the AWS lab (CloudFront + Lambda in ap-south-1).
# Run by .github/workflows/aws-lab.yml after the build, with AWS credentials from the GitHub
# deploy role (no keys) and these in the environment:
#   SB_URL, SB_ANON, SB_SERVICE   the three database settings, the only ones the lab gets
# Writes the site address to $RUNNER_TEMP/site-url.txt. Prints as it goes; secrets never echoed.
set -euo pipefail

REGION=ap-south-1
STORAGE=pyqvault-lab-storage
STACK=pyqvault-lab
SERVER=.open-next/server-functions/default
export AWS_REGION=$REGION AWS_DEFAULT_REGION=$REGION

out() { aws cloudformation describe-stacks --stack-name "$1" --query "Stacks[0].Outputs[?OutputKey=='$2'].OutputValue" --output text; }

# A stack whose first create failed sits in ROLLBACK_COMPLETE and refuses every update: remove it.
clear_failed() {
  local s
  s=$(aws cloudformation describe-stacks --stack-name "$1" --query 'Stacks[0].StackStatus' --output text 2>/dev/null || echo NONE)
  if [ "$s" = "ROLLBACK_COMPLETE" ] || [ "$s" = "CREATE_FAILED" ] || [ "$s" = "ROLLBACK_FAILED" ]; then
    echo "stack $1 is $s from an earlier failed create; deleting it"
    aws cloudformation delete-stack --stack-name "$1"
    aws cloudformation wait stack-delete-complete --stack-name "$1"
  fi
  # An update made with rollback switched off (the lab's old deploy, until 2026-12-12) that failed stays
  # in UPDATE_FAILED and refuses a normal update: roll it back to its last good state first.
  if [ "$s" = "UPDATE_FAILED" ]; then
    echo "stack $1 is UPDATE_FAILED from an earlier update; rolling it back"
    aws cloudformation rollback-stack --stack-name "$1"
    aws cloudformation wait stack-rollback-complete --stack-name "$1"
  fi
}

# Why a create failed: every FAILED event with its reason, one per line. (Run 46641461483 printed
# only resource names and "None" with --output text + --max-items.)
events() {
  aws cloudformation describe-stack-events --stack-name "$1" --output json \
    | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{for(const e of JSON.parse(s).StackEvents.filter(e=>/FAILED/.test(e.ResourceStatus)))console.log(e.LogicalResourceId+" "+e.ResourceStatus+": "+e.ResourceStatusReason)})' || true
}

echo "== storage stack"
clear_failed "$STORAGE"
aws cloudformation deploy --stack-name "$STORAGE" --template-file scripts/aws/lab-storage.json --no-fail-on-empty-changeset || { events "$STORAGE"; exit 1; }
BUCKET=$(out "$STORAGE" BucketName)
REPO=$(out "$STORAGE" RepositoryUri)
echo "bucket $BUCKET"

echo "== server code"
# Lambda takes a zip up to 250 MB unzipped (code and layers together); a container image up to 10 GB.
# The lab rehearses production's move (bundle plan Part 3, 2026-12-12): the server is always an image,
# on the chip scripts/aws/server-arch.mjs picks, built the same way as in prod-deploy.sh.
size_mb=$(du -sm "$SERVER" | cut -f1)
tag="r${GITHUB_RUN_ID:-local}-${GITHUB_RUN_ATTEMPT:-1}"
MODE=image
ARCH=$(node scripts/aws/server-arch.mjs "$SERVER" "$MODE")
echo "server chip: $ARCH"
PLATFORM=amd64; [ "$ARCH" = "arm64" ] && PLATFORM=arm64
printf 'FROM public.ecr.aws/lambda/nodejs:24\nCOPY . ${LAMBDA_TASK_ROOT}/\nCMD ["index.handler"]\n' > "$RUNNER_TEMP/Dockerfile"
aws ecr get-login-password | docker login --username AWS --password-stdin "${REPO%%/*}" >/dev/null
t0=$(date +%s)
docker build -q --platform "linux/$PLATFORM" --provenance=false --sbom=false -f "$RUNNER_TEMP/Dockerfile" -t "$REPO:$tag" "$SERVER"
built=$(docker image inspect --format '{{.Architecture}}' "$REPO:$tag")
[ "$built" = "$PLATFORM" ] || { echo "::error::the server image was built for $built, not $PLATFORM"; exit 1; }
t1=$(date +%s)
docker push -q "$REPO:$tag" >/dev/null
t2=$(date +%s)
echo "image built in $((t1 - t0)) s, pushed in $((t2 - t1)) s"
aws ecr describe-images --repository-name pyqvault-lab-server --image-ids imageTag="$tag" \
  --query 'imageDetails[0].[imageManifestMediaType,imageSizeInBytes]' --output text \
  | awk '{ printf "image manifest %s, %.0f MB compressed\n", $1, $2 / 1048576 }'
CODE=$(aws ecr describe-images --repository-name pyqvault-lab-server --image-ids imageTag="$tag" --query 'imageDetails[0].imageDigest' --output text)
CODE="$REPO@$CODE"
echo "server bundle ${size_mb} MB unzipped -> $MODE on $ARCH ($CODE)"
echo "$MODE ${size_mb}" > "$RUNNER_TEMP/code-mode.txt"

echo "== static files and stored pages"
# _next/static has hashed names: kept for a year. Everything else must be re-checked.
aws s3 sync .open-next/assets "s3://$BUCKET/_assets/" --only-show-errors --delete --exclude "_next/*" \
  --cache-control "public,max-age=0,s-maxage=31536000,must-revalidate"
aws s3 sync .open-next/assets/_next "s3://$BUCKET/_assets/_next/" --only-show-errors \
  --cache-control "public,max-age=31536000,immutable"
# A production build tried in the lab (SKIP_STORED_PAGES=1) answers 403 here, so its 4.9 GB of pages stay out.
if [ -d .open-next/cache ] && [ "${SKIP_STORED_PAGES:-}" != "1" ]; then
  aws s3 sync .open-next/cache "s3://$BUCKET/_cache/" --only-show-errors
  echo "stored pages: $(find .open-next/cache -type f | wc -l) files"
fi

echo "== Lambda limits in this account (crawler bursts need concurrency)"
# (--output text printed only one of three fields on run 46645797152, so print the JSON's numbers.)
aws lambda get-account-settings --output json \
  | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const l=JSON.parse(s).AccountLimit;console.log("concurrent executions "+l.ConcurrentExecutions+", unreserved "+l.UnreservedConcurrentExecutions+", code storage "+Math.round(l.TotalCodeSize/1e9)+" GB")})' || true

echo "== server stack"
node scripts/aws/lab-template.mjs .open-next/open-next.output.json "$MODE" "$RUNNER_TEMP/lab-template.json" "$ARCH"
clear_failed "$STACK"
aws cloudformation deploy --stack-name "$STACK" --template-file "$RUNNER_TEMP/lab-template.json" \
  --capabilities CAPABILITY_IAM --no-fail-on-empty-changeset \
  --parameter-overrides "BucketName=$BUCKET" "CodeRef=$CODE" "SupabaseUrl=$SB_URL" "SupabaseAnonKey=$SB_ANON" "SupabaseServiceKey=$SB_SERVICE" \
  || { events "$STACK"; exit 1; }

SITE=$(out "$STACK" SiteUrl)
DIST=$(out "$STACK" DistributionId)
echo "$SITE" > "$RUNNER_TEMP/site-url.txt"
# A redeploy must not serve pages the previous build stored at the edge.
aws cloudfront create-invalidation --distribution-id "$DIST" --paths "/*" --query 'Invalidation.Id' --output text
echo "site: $SITE"
