#!/usr/bin/env bash
# AWS plan Step 3 (owner 2026-12-04): fetch a spread of sitemap pages once from the AWS stack and
# once from the live site, and print a markdown table of times by host and cache result.
#   bash scripts/aws/speed-sample.sh <aws site url>
set -euo pipefail
site=$1
live=https://www.pyqvault.com
work=$(mktemp -d)
curl -s "$site/sitemap.xml" | grep -o '<loc>[^<]*' | sed "s|<loc>$live||" | grep '^/' > "$work/all.txt"
curl -s "$site/questions-sitemap.xml" | grep -o '<loc>[^<]*' | sed "s|<loc>$live||" | grep '^/' > "$work/q.txt" || true
total=$(wc -l < "$work/all.txt")
step=$(( total / 40 + 1 ))
{ awk -v s="$step" 'NR % s == 1' "$work/all.txt"; awk 'NR % 1000 == 7' "$work/q.txt" | head -n 10; } > "$work/sample.txt"
echo "sitemap pages: $total; question pages: $(wc -l < "$work/q.txt"); sampled: $(wc -l < "$work/sample.txt")"
echo
: > "$work/times.tsv"
while read -r p; do
  for h in "$site" "$live"; do
    line=$(curl -s -o /dev/null -D "$work/head.txt" -w '%{http_code} %{time_total}' --max-time 60 "$h$p" || echo "000 60")
    c=$(grep -iE '^(x-cache|x-vercel-cache):' "$work/head.txt" 2>/dev/null | head -n 1 | tr -d '\r' | sed 's/^[^:]*: //; s/ from cloudfront//' || true)
    printf '%s %s %s %s\n' "${h#https://}" "$line" "${c:-none}" "$p" >> "$work/times.tsv"
  done
done < "$work/sample.txt"
node - "$work/times.tsv" <<'EOF'
const rows = require("fs").readFileSync(process.argv[2], "utf8").trim().split("\n").map((l) => l.split(" "));
const q = (a, f) => { a = [...a].sort((x, y) => x - y); return a[Math.min(a.length - 1, Math.floor(f * a.length))].toFixed(2); };
console.log("| host | cache | pages | p50 s | p90 s | max s | not 200 |");
console.log("|---|---|---|---|---|---|---|");
for (const host of [...new Set(rows.map((r) => r[0]))]) {
  const caches = [...new Set(rows.filter((r) => r[0] === host).map((r) => r[3]))];
  for (const cache of caches) {
    const g = rows.filter((r) => r[0] === host && r[3] === cache);
    const t = g.map((r) => +r[2]);
    const bad = g.filter((r) => r[1] !== "200").map((r) => `${r[1]} ${r[4]}`);
    console.log(`| ${host} | ${cache} | ${g.length} | ${q(t, 0.5)} | ${q(t, 0.9)} | ${Math.max(...t).toFixed(2)} | ${bad.join(", ") || 0} |`);
  }
}
EOF

# The country price: each host should show THIS runner's country price (dollars from the US).
# On AWS this proves the country reaches CloudFront's request function (the /browse cache key).
echo
echo "| price check | host | prices shown |"
echo "|---|---|---|"
for p in /browse /pricing; do
  for h in "$site" "$live"; do
    # The pass prices in the page's data ("price":"₹499"); `|| true` so a page with none prints "none".
    shown=$( { curl -s "$h$p" | grep -oE 'price\\?":\\?"[^"\\]{1,14}' | sed -E 's/.*"//' | sort -u | head -n 8 | tr '\n' ' '; } || true)
    echo "| $p | ${h#https://} | ${shown:-none} |"
  done
done
rm -rf "$work"
