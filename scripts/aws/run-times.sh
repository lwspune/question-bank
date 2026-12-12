#!/usr/bin/env bash
# AWS plan Step 3 (owner 2026-12-04): the production functions' own timing lines (REPORT) over the
# last 24 hours, from CloudWatch Logs Insights: calls, durations, billed time, memory, cold starts.
# Billed time x memory is what Lambda charges for, so this is the number the cost estimate needs.
# Memory (owner 2026-12-12): the server peaked at 1,535 of its 1,536 MB, so each function also gets
# how many calls came within 3% of its limit and how many copies died for memory (a killed copy fails
# its request and the next one starts cold).
set -euo pipefail
export AWS_REGION=${AWS_REGION:-ap-south-1}
query='filter @type = "REPORT" | stats count(*) as calls, avg(@duration) as avg_ms, pct(@duration, 50) as p50_ms, pct(@duration, 90) as p90_ms, pct(@duration, 99) as p99_ms, sum(@billedDuration) as billed_ms, max(@maxMemoryUsed) / 1048576 as max_mem_mb, pct(@maxMemoryUsed, 99) / 1048576 as p99_mem_mb, count(@initDuration) as cold_starts, avg(@initDuration) as init_ms'
heaviest='filter @type = "REPORT" | sort @maxMemoryUsed desc | limit 3 | fields toMillis(@timestamp) / 1000 as unix_s, @maxMemoryUsed / 1048576 as mem_mb, @duration as ms'
killed='filter @message like /signal: killed|Runtime.OutOfMemory|heap out of memory|Out of memory/ | stats count(*) as memory_kills'

# Prints one line of name=value pairs for an Insights query over the last 24 hours (nothing when no
# line matched). Fails when the query was refused or did not finish, so a count is never a silent 0.
run_query() {
  local id r s=""
  id=$(aws logs start-query --log-group-name "/aws/lambda/$1" --start-time $(( $(date +%s) - 86400 )) --end-time "$(date +%s)" \
    --query-string "$2" --query queryId --output text) || return 1
  r='{}'
  for _ in $(seq 1 30); do
    r=$(aws logs get-query-results --query-id "$id" --output json) || return 1
    s=$(node -e 'console.log(JSON.parse(process.argv[1]).status)' "$r")
    [ "$s" = "Complete" ] && break
    case "$s" in Failed|Cancelled|Timeout) break ;; esac
    sleep 2
  done
  [ "$s" = "Complete" ] || { echo "query $s on $1" >&2; return 1; }
  node -e 'for (const row of JSON.parse(process.argv[1]).results || []) console.log(row.filter((f) => f.field !== "@ptr").map((f) => f.field + "=" + Math.round(+f.value)).join("  "))' "$r"
}

# pyqvault-prod-server = the zip function before the image move (2026-12-12); its log group is kept.
for g in pyqvault-prod-server-image pyqvault-prod-server pyqvault-prod-pdf pyqvault-prod-revalidation; do
  aws logs describe-log-groups --log-group-name-prefix "/aws/lambda/$g" --query "logGroups[?logGroupName=='/aws/lambda/$g'] | length(@)" --output text | grep -q '^1$' || continue
  echo "**$g**"
  run_query "$g" "$query" || echo "times: ?"
  # A count with no matching line returns no row at all: 0. A query that failed prints "?".
  # Within 3% of the function's own limit, in bytes: Insights would not divide one field by another.
  mem=$(aws lambda get-function-configuration --function-name "$g" --query MemorySize --output text 2>/dev/null || echo "")
  if [ -n "$mem" ] && [ "$mem" != "None" ]; then
    near="filter @type = \"REPORT\" and @maxMemoryUsed >= $(( mem * 1048576 * 97 / 100 )) | stats count(*) as calls_near_limit"
    n=$(run_query "$g" "$near") || n="calls_near_limit=?"
  else
    n="calls_near_limit=? (function not found)"
  fi
  k=$(run_query "$g" "$killed") || k="memory_kills=?"
  echo "${n:-calls_near_limit=0}  ${k:-memory_kills=0}"
  # The three heaviest calls: when they happened shows whether the peak is one copy creeping up.
  run_query "$g" "$heaviest" | sed 's/^/heaviest: /' || echo "heaviest: ?"
  echo
done
