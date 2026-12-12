#!/usr/bin/env bash
# Bundle plan Part 3 (2026-12-12): the LAB server's cold starts, measured. Each round changes the
# function's description, which makes Lambda start new copies for the next requests, then sends N
# requests at once straight to the function URL, so N copies start cold. Prints each round's request
# times and every start's Init Duration from the function's own REPORT lines.
#   bash scripts/aws/cold-starts.sh <stack> [rounds] [requests per round]
# Lab only: it edits the function's description (the next deploy puts it back).
set -euo pipefail
stack=$1
rounds=${2:-3}
n=${3:-5}
export AWS_REGION=${AWS_REGION:-ap-south-1}
out() { aws cloudformation describe-stacks --stack-name "$stack" --query "Stacks[0].Outputs[?OutputKey=='$1'].OutputValue" --output text; }
fn=$(out ServerFunctionName)
url=$(out FunctionUrl)
case "$fn" in
  pyqvault-lab-*) ;;
  *) echo "::error::cold-starts.sh is for the lab only (got '$fn')"; exit 1 ;;
esac
echo "function $fn: $(aws lambda get-function --function-name "$fn" --query 'Configuration.[PackageType,Architectures[0],MemorySize]' --output text | tr '\t' ' ')"
for r in $(seq 1 "$rounds"); do
  aws lambda update-function-configuration --function-name "$fn" --description "cold-start round $r $(date +%s)" --query LastUpdateStatus --output text >/dev/null
  aws lambda wait function-updated --function-name "$fn"
  start=$(( $(date +%s) * 1000 ))
  times=$(for i in $(seq 1 "$n"); do curl -s -o /dev/null -w '%{http_code}:%{time_total}s ' --max-time 60 "${url%/}/robots.txt?cold=$r-$i" & done; wait)
  sleep 30
  inits=$(aws logs filter-log-events --log-group-name "/aws/lambda/$fn" --start-time "$start" --filter-pattern '"Init Duration"' \
    --query 'events[].message' --output text 2>/dev/null | grep -oE 'Init Duration: [0-9.]+' | awk '{ printf "%d ", $3 }' || true)
  echo "round $r: requests $times| init ms: ${inits:-none logged}"
done
