#!/usr/bin/env bash
# Memory watchdog for a build step on a GitHub runner (aws-prod.yml, aws-lab.yml).
#
# Why: on 2026-11-29 the Cloudflare trial's build used up the runner's memory and the
# runner died ("lost communication with the server"). A dead runner keeps NO log of the
# step it was on, so nothing said which part of the build ran out. This prints the free
# memory once a minute, and when it falls under the floor it prints the biggest processes
# and stops the build (WATCH_PATTERN), so the step fails with a readable log instead.
#
# Usage (in a step):  WATCH_PATTERN='node_modules/next' bash scripts/deploy/mem-watchdog.sh & wd=$!
#                     ...build...; kill $wd
# The pattern comes in an environment variable, not an argument: as an argument it would be
# on the watchdog's own command line, and pkill -f would stop the watchdog first.
set -u
pattern="${WATCH_PATTERN:?set WATCH_PATTERN to the build processes to stop}"
floor_mb="${MEM_FLOOR_MB:-1200}"
tick=0
low=999999
while sleep "${MEM_TICK_S:-15}"; do
  # MemAvailable is on every Linux runner; MemFree is the fallback where it is missing.
  avail=$(awk '/^MemAvailable:/ {a=$2} /^MemFree:/ {f=$2} END {print int((a != "" ? a : f)/1024)}' /proc/meminfo)
  swap_used=$(awk '/^SwapTotal:/ {t=$2} /^SwapFree:/ {f=$2} END {print int((t-f)/1024)}' /proc/meminfo)
  # MEM_COUNT_SWAP=1: count free swap as room too (a step that adds swap on purpose).
  if [ "${MEM_COUNT_SWAP:-0}" = "1" ]; then
    avail=$((avail + $(awk '/^SwapFree:/ {print int($2/1024)}' /proc/meminfo)))
  fi
  [ "$avail" -lt "$low" ] && low=$avail
  tick=$((tick + 1))
  if [ $((tick % 4)) -eq 0 ]; then
    echo "[mem] $(date -u +%H:%M:%S) available ${avail} MB, swap used ${swap_used} MB, lowest so far ${low} MB"
  fi
  if [ "$avail" -lt "$floor_mb" ]; then
    echo "::error::Memory nearly gone (${avail} MB available, swap used ${swap_used} MB). Biggest processes:"
    ps -eo pid,rss,etime,args --sort=-rss | head -n 10 | cut -c1-220
    echo "Stopping the build so this log survives."
    pkill -TERM -f "$pattern" || true
    sleep 10
    pkill -KILL -f "$pattern" || true
    exit 0
  fi
done
