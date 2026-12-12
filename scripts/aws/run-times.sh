#!/usr/bin/env bash
# AWS plan Step 3 (owner 2026-12-04): the production functions' own timing lines (REPORT) over the
# last 24 hours, from CloudWatch Logs Insights: calls, durations, billed time, memory, cold starts.
# Billed time x memory is what Lambda charges for, so this is the number the cost estimate needs.
set -euo pipefail
export AWS_REGION=${AWS_REGION:-ap-south-1}
query='filter @type = "REPORT" | stats count(*) as calls, avg(@duration) as avg_ms, pct(@duration, 50) as p50_ms, pct(@duration, 90) as p90_ms, pct(@duration, 99) as p99_ms, sum(@billedDuration) as billed_ms, max(@maxMemoryUsed) / 1048576 as max_mem_mb, count(@initDuration) as cold_starts, avg(@initDuration) as init_ms'
# pyqvault-prod-server = the zip function before the image move (2026-12-12); its log group is kept.
for g in pyqvault-prod-server-image pyqvault-prod-server pyqvault-prod-pdf pyqvault-prod-revalidation; do
  id=$(aws logs start-query --log-group-name "/aws/lambda/$g" --start-time $(( $(date +%s) - 86400 )) --end-time "$(date +%s)" \
    --query-string "$query" --query queryId --output text)
  r='{}'
  for _ in $(seq 1 30); do
    r=$(aws logs get-query-results --query-id "$id" --output json)
    [ "$(node -e 'console.log(JSON.parse(process.argv[1]).status)' "$r")" = "Complete" ] && break
    sleep 2
  done
  echo "**$g**"
  node -e 'for (const row of JSON.parse(process.argv[1]).results || []) console.log(row.map((f) => f.field + "=" + Math.round(+f.value)).join("  "))' "$r"
  echo
done
