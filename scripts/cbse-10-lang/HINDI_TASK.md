# The Hindi agent's task (your message names the papers, in order)

Work only in the worktree (start every shell command with `cd /c/Users/vilas/Downloads/qb-cbse10-gaps && `).

1. Read `HINDI_BRIEF.md` in full, then two finished examples: `data/2025-3-1-1` and `-2` (Course A) or `data/2025-4-1-1` and `-2` (Course B), `.questions.json`.
2. Pages and marking schemes are already in `out/<id>/`. Do not re-render or delete them.
3. For each paper write `data/<id>.questions.json` and make `node_modules/.bin/tsx scripts/cbse-10-lang/check.ts <id>` clean before the next. Sets 2 and 3 carry a `copyOf` row for every question identical to an earlier paper's, and full rows only for their own. A question may copy one from another series when it is word for word the same.
4. After each set-1 paper, re-read its passages and poems once against the page images.

Rules: transcribe exactly as printed. Visarga is ः (दुःख, अतः), never a colon. No em dash or spaced dash in solutions. Work out each MCQ yourself, then compare with the scheme for the SAME set; where you doubt the board's key, keep it and add a `_flag`. If the scheme accepts two letters, or no option is right, report it. A question order that differs from set 1 is fine: the checker follows the printed marks.
Write only your own data files and one small scratch folder in the session scratchpad (under 20 MB, deleted at the end; the disk is nearly full). No git, no database, no sub-agents. Keep tool output small.

Final report, short: rows (copied) per paper, check result, figures needed, each `_flag` in one line, anything odd in the print.
