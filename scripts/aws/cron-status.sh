#!/usr/bin/env bash
# Is the payment-check schedule firing, and what does the site answer? Read-only: the rule, the
# function's own counters for the last 4 hours (half-hour buckets), the HTTP status of each call,
# and fingerprints of the cron secret on each side. Never prints a secret or an answer's body (the
# body names payments and this log is public).
set -euo pipefail
export AWS_REGION=${AWS_REGION:-ap-south-1}
res() { aws cloudformation describe-stack-resource --stack-name pyqvault-prod --logical-resource-id "$1" --query StackResourceDetail.PhysicalResourceId --output text; }
rule=$(res PaymentCheckRule)
fn=$(res CronFunction)
echo "**rule** $rule: $(aws events describe-rule --name "$rule" --query '[State,ScheduleExpression]' --output text)"
echo "**function** $fn"
echo
start=$(date -u -d '-4 hours' +%Y-%m-%dT%H:%M:%SZ); end=$(date -u +%Y-%m-%dT%H:%M:%SZ)
for m in Invocations Errors; do
  v=$(aws cloudwatch get-metric-statistics --namespace AWS/Lambda --metric-name "$m" --dimensions Name=FunctionName,Value="$fn" \
    --start-time "$start" --end-time "$end" --period 1800 --statistics Sum \
    --query 'sort_by(Datapoints,&Timestamp)[].[Timestamp,Sum]' --output text | awk '{printf "%s=%d  ", substr($1,12,5), $2}')
  echo "- $m (UTC): ${v:-none}"
done
echo
id=$(aws logs start-query --log-group-name "/aws/lambda/$fn" --start-time $(( $(date +%s) - 14400 )) --end-time "$(date +%s)" \
  --query-string 'filter @message like /payment check/ | fields @timestamp, @message | sort @timestamp desc | limit 10' --query queryId --output text)
r='{}'
for _ in $(seq 1 30); do
  r=$(aws logs get-query-results --query-id "$id" --output json)
  [ "$(node -e 'console.log(JSON.parse(process.argv[1]).status)' "$r")" = "Complete" ] && break
  sleep 2
done
echo "**calls (4 h, UTC)**"
node -e 'for (const row of JSON.parse(process.argv[1]).results || []) { const f = Object.fromEntries(row.map((x) => [x.field, x.value])); const m = String(f["@message"]).match(/payment check(?: failed)?: HTTP \d+/); console.log("- " + f["@timestamp"] + " " + (m ? m[0] : "(other line)")); }' "$r"
echo
# The secret on each side, as fingerprints (first 8 hex of sha256).
fp() { printf '%s' "$1" | sha256sum | cut -c1-8; }
ssm=$(aws ssm get-parameter --name /pyqvault-prod/cron-secret --with-decryption --query Parameter.Value --output text)
echo "::add-mask::$ssm"
server=$(aws lambda get-function-configuration --function-name "$(res ServerFunction)" --query 'Environment.Variables.CRON_SECRET' --output text)
caller=$(aws lambda get-function-configuration --function-name "$fn" --query 'Environment.Variables.CRON_SECRET' --output text)
echo "::add-mask::$server"; echo "::add-mask::$caller"
echo "**secret fingerprints** parameter store $(fp "$ssm") · server $(fp "$server") · caller $(fp "$caller")"
