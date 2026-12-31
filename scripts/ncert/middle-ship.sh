#!/bin/sh
# Load accepted Class 6-9 chapters, PRIVATE: rows, book sections, figures, provenance.
#   sh scripts/ncert/middle-ship.sh [--apply] <ids...>      (dry run without --apply)
#   sh scripts/ncert/middle-ship.sh --flip [--apply] <ids...>   make them PUBLIC
# Run from the worktree root. Stops at the first failing chapter.
ENVF="--env-file=${NCERT_ENV:-../Question_Bank/.env.local}"
A=""; F=""
while :; do case "$1" in --apply) A=--apply; shift;; --flip) F=1; shift;; *) break;; esac; done
run() { npx tsx $ENVF scripts/ncert/"$@" > /tmp/ship.$$ 2>&1 || { echo "FAIL $*"; tail -15 /tmp/ship.$$; rm -f /tmp/ship.$$; exit 1; }; grep -E "$KEEP" /tmp/ship.$$ | sed "s/^/  /"; rm -f /tmp/ship.$$; }
for id in "$@"; do
  echo "== $id"
  if [ -n "$F" ]; then KEEP='flip|PUBLIC|refus'; run flip-public.ts $id --with-mcq $A; continue; fi
  KEEP='^commit:|err row|format:|flags|imbalances|^  .*: '; run commit.ts $id $A
  if [ -n "$A" ]; then
    KEEP='unmatched|mismatch|updated|wrote|done'; run backfill-sections.ts $id $A
    if [ -f scripts/ncert/data/$id.fig.json ]; then KEEP='^done|NO committed'; run attach-images.ts $id $A; fi
    KEEP='stamp|remaining'; run stamp-provenance.ts $id $A
  fi
done
