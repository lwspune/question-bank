#!/usr/bin/env bash
# Publish the notes to the production database and refresh the pages that changed
# (ARCHITECTURE_SPEC.md 1.4-1.5). Run by aws-prod.yml after a deploy goes live, and by
# notes-publish.yml for a push of notes data alone (which skips the build).
#
# Needs: NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SITE (the live site's URL), and AWS
# credentials for the deploy role (the internal secret is read from SSM, as prod-deploy.sh does).
# Steps: notes:publish writes the changed chapters (--prune: rows of removed chapters go; the
# history keeps them), POSTs them to /api/notes/revalidate, then CloudFront drops its copies.
set -euo pipefail
: "${SITE:?SITE is not set}"
STACK=pyqvault-prod

CRON_SECRET=$(aws ssm get-parameter --name /pyqvault-prod/cron-secret --with-decryption --query Parameter.Value --output text)
echo "::add-mask::$CRON_SECRET"
export CRON_SECRET

PATHS_FILE=$(mktemp)
npm run -s notes:publish -- --apply --prune --refresh="$SITE" --cloudfront-paths-out="$PATHS_FILE"

COUNT=$(node -e 'console.log(JSON.parse(require("fs").readFileSync(process.argv[1], "utf8")).length)' "$PATHS_FILE")
if [ "$COUNT" = "0" ]; then
  echo "no notes changed: nothing for CloudFront to drop"
  exit 0
fi
DIST=$(aws cloudformation describe-stacks --stack-name "$STACK" --query "Stacks[0].Outputs[?OutputKey=='DistributionId'].OutputValue" --output text)
# A JSON batch, never `--paths $LIST`: the shell would expand the `*` in /notes/<s>/<c>/*.
BATCH=$(mktemp)
node -e '
  const fs = require("fs");
  const paths = JSON.parse(fs.readFileSync(process.argv[1], "utf8"));
  fs.writeFileSync(process.argv[2], JSON.stringify({ Paths: { Quantity: paths.length, Items: paths }, CallerReference: "notes-" + Date.now() }));
' "$PATHS_FILE" "$BATCH"
aws cloudfront create-invalidation --distribution-id "$DIST" --invalidation-batch "file://$BATCH" --query 'Invalidation.Id' --output text
echo "CloudFront drops $COUNT path(s)"
rm -f "$PATHS_FILE" "$BATCH"
