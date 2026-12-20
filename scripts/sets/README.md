# Shared contexts as sets

A passage, case study, data table or one-line direction that several questions of
one paper share is stored on each of them (`questions.context`). The site shows it
once only when the rows carry one `set_id`: /browse groups them under one banner,
the /board reader and Word downloads print it once. Rows that share the text with
no `set_id` show it above every question.

`npm run sets:shared-context` (read-only) lists such groups per exam: same exam,
paper (`source_file`, `pyq_year`, `pyq_note`), chapter and context (trimmed), two
or more rows, no set id. A group is held back, never guessed, when the same text
already sits on a set row there, or when it prints one question number twice
(an OR alternative, or two papers stored under one name).

- `-- --list`: every planned set.
- `-- --sql=<dir>`: also writes `apply.sql` (one transaction, refuses if any row
  gained a set id since the plan) and `revert.sql` (clears only the ids it wrote).
  Run with psql (`.claude/NOTES.md`), after `npm run db:backup`.

Set ids are `ctx:` + 24 hex of sha256 of the group key, so a re-run plans the same
ids. `set_id` is outside `content_hash`, so question ids do not change.

What a set changes: /browse, /board, Word export, books and ebooks show the text
once; V's "similar question" and lesson picks skip set rows; mock sections and
practice tests already treat any row with a context as part of a block, so they
do not change. CBSE past-paper pages take case studies from the transcriptions,
not from `set_id`; the Maharashtra paper builder reads `set_id` (`mhPattern.ts`).

First run 2026-12-20 (owner: passages and directions, whole bank): 1,151 sets,
4,923 public rows in 30 exams; 4 CBSE 12 groups held (OR parts). Files in the
gitignored `generated-papers/shared-context-sets/`.

Run after every ingest (PYQ_TOUCHPOINTS.md section 1, step 4).
