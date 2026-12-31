#!/bin/sh
# Commit drafts the main session has read: sh scripts/ncert/middle-accept.sh c6Ma01 c6Ma04
# Re-runs the check first; drops the chapter's page pictures.
D=scripts/ncert/data
for id in "$@"; do
  npx tsx scripts/ncert/middle-check.ts "$id" | tail -1 | grep -q "CHECK OK" || { echo "$id does not pass"; exit 1; }
  git add "$D/middle/$id.json" "$D/$id.exercise.json" "$D/$id.questions.json"
  [ -f "$D/$id.fig.json" ] && git add "$D/$id.fig.json"
  [ -d "$D/figs/$id" ] && git add "$D/figs/$id"
  rm -f scripts/ncert/out/"$id"/p-*.jpg
done
printf 'feat(ncert): draft %s\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\n' "$*" > scripts/ncert/out/msg
git commit -qF scripts/ncert/out/msg && git log --oneline -1
