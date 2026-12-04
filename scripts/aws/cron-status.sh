#!/usr/bin/env bash
# Is the payment-check schedule firing, and does the server get the call? (2026-12-04: no AWS run
# showed in the database's logs.) Read-only: the rule, its connection, EventBridge's own counters
# for the last 4 hours (half-hour buckets), and the server's payment-check log lines.
set -euo pipefail
export AWS_REGION=${AWS_REGION:-ap-south-1}
res() { aws cloudformation describe-stack-resource --stack-name pyqvault-prod --logical-resource-id "$1" --query StackResourceDetail.PhysicalResourceId --output text; }
rule=$(res PaymentCheckRule)
echo "**rule** $rule: $(aws events describe-rule --name "$rule" --query '[State,ScheduleExpression]' --output text)"
dest=$(aws events list-api-destinations --query "ApiDestinations[?contains(ApiDestinationArn, 'pyqvault-prod') || contains(Name, 'CronDestination')].Name | [0]" --output text)
[ "$dest" = "None" ] && dest=$(aws events list-api-destinations --query 'ApiDestinations[0].Name' --output text)
echo "**destination** $dest: $(aws events describe-api-destination --name "$dest" --query '[HttpMethod,InvocationEndpoint,ApiDestinationState]' --output text)"
conn=$(aws events describe-api-destination --name "$dest" --query ConnectionArn --output text | awk -F/ '{print $2}')
echo "**connection** $conn: $(aws events describe-connection --name "$conn" --query '[ConnectionState,StateReason]' --output text)"
echo
start=$(date -u -d '-4 hours' +%Y-%m-%dT%H:%M:%SZ); end=$(date -u +%Y-%m-%dT%H:%M:%SZ)
for m in TriggeredRules Invocations FailedInvocations; do
  v=$(aws cloudwatch get-metric-statistics --namespace AWS/Events --metric-name "$m" --dimensions Name=RuleName,Value="$rule" \
    --start-time "$start" --end-time "$end" --period 1800 --statistics Sum \
    --query 'sort_by(Datapoints,&Timestamp)[].[Timestamp,Sum]' --output text | awk '{printf "%s=%d  ", substr($1,12,5), $2}')
  echo "- $m: ${v:-none}"
done
echo
id=$(aws logs start-query --log-group-name /aws/lambda/pyqvault-prod-server --start-time $(( $(date +%s) - 14400 )) --end-time "$(date +%s)" \
  --query-string 'filter @message like /payment check|payment-check|unauthorized|CRON_SECRET/ | fields @timestamp, @message | sort @timestamp desc | limit 15' --query queryId --output text)
r='{}'
for _ in $(seq 1 30); do
  r=$(aws logs get-query-results --query-id "$id" --output json)
  [ "$(node -e 'console.log(JSON.parse(process.argv[1]).status)' "$r")" = "Complete" ] && break
  sleep 2
done
echo "**server log lines (4 h)**"
node -e 'for (const row of JSON.parse(process.argv[1]).results || []) { const f = Object.fromEntries(row.map((x) => [x.field, x.value])); console.log("- " + f["@timestamp"] + " " + String(f["@message"]).replace(/\s+/g, " ").slice(0, 160)); }' "$r"
