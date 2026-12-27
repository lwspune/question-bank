# Written tests from nda-tracker (tracker-grade)

An institute's teacher uploads a written test in their nda-tracker: the question
paper (PDF, Word or photos) and each student's answer sheet, or a tick for
absent. We grade it with `grading:offline` (the one grader for both apps, owner
2026-12-27) and send a report. The teacher checks every question, accepts or
changes the marks (a change carries a comment to us), and approving it makes the
marks the students' result. What they changed comes back here as feedback.
Contract: nda-tracker `CROSS_APP_SYNC.md` section 4. Tables: migration 0389.

## The routine

1. `npm run tracker-grade:pull` (dry run), then `-- --apply`. Each waiting test
   becomes `grading-inbox/tracker/<testId>/`: `paper.pdf` at its top (a Word
   paper is turned into a PDF by Word itself, photos are joined), one folder per
   LWS ID with that student's pages, and `test.json`. A row goes into
   `tracker_written_tests` and the tracker is told the test was pulled. The run
   prints the command for step 2.
2. `npm run grading:offline -- "<folder>" --auto-approve --total=<max marks> --dry`
   prints the pages and the expected cost. **The first real run needs the
   owner's OK** (about 11 cents a sheet with Claude Opus 5.6, batch). Then the
   same command without `--dry`. The scheme is drafted from the paper and, with
   `--auto-approve`, approved in the same run when it passes its check and adds
   up to the teacher's max marks (owner: no person approves it). If it does
   not, the run stops as usual: read `scheme.md`, fix `scheme.json`, run again
   with `--approve`. Every rule of OFFLINE.md holds (providers, retries, "check
   these").
3. `npm run tracker-grade:send -- <testId>` (dry run), then `-- --apply`. Every
   handed-in sheet must be graded or "needs a person"; a sheet that needs a
   person goes as unreadable and the teacher types its total. Each graded
   sheet's pages are drawn again **without the score marks** (the tracker prints
   the final marks there, so a teacher's change shows on the page), uploaded
   through the tracker's signed upload links, and then the report is posted.
   The tracker checks all of it again and refuses a report with a page missing.
4. The teacher reviews it in the tracker. They may **send it back** with a
   reason: the next pull brings it again (round + 1), clears its folders and
   prints the reason; grade it afresh from step 2.
5. `npm run tracker-grade:feedback` (dry run: prints every approved test's
   changes), then `-- --apply`: one `tracker_grading_feedback` row per changed
   question, per unsure reading kept, per sheet marked by hand; the tracker is
   told, and the test's folders under `grading-inbox/` are deleted (they hold
   copies of the scans). **Read the printout**: a pattern in what teachers
   change is a rule to write or fix in GRADING.md, with a ledger line.

## What never happens here

- Student names never come here: folders and requests use the LWS ID.
- The teacher's comment is ours alone; the tracker never shows it to a student.
- No scan is copied into our storage. The tracker keeps sheets and marked pages
  600 days after approval; our local copy goes at step 5.

## Readout

```sql
-- How often teachers kept our marks, per test
select name, review->>'reviewed' as reviewed, review->>'changed' as changed, reviewed_at
from tracker_written_tests where status = 'reviewed' order by reviewed_at desc;
-- What they changed, newest first
select tracker_test_id, label, ai_awarded, awarded, max_marks, cause, comment
from tracker_grading_feedback where kind = 'changed' order by received_at desc;
```
