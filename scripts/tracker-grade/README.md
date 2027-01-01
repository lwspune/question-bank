# Written tests from nda-tracker (tracker-grade)

An institute's teacher uploads a written test in their nda-tracker: the question
paper (PDF, Word or photos) and each student's answer sheet, or a tick for
absent. We grade it with `grading:offline` (the one grader for both apps, owner
2026-12-27) and send a report. The teacher checks every question, accepts or
changes the marks (a change carries a comment to us), and publishing makes the
marks the students' result. What they changed comes back here as feedback.
Contract: nda-tracker `CROSS_APP_SYNC.md` section 4. Tables: migrations 0389, 0390.

**Graded in parts (2026-12-28).** The teacher sends sheets in **rounds**:
whatever is uploaded goes, the rest follows later, and results reach students
only when the teacher publishes (a late sheet can follow a publish; they publish
again). Every step below works per round. The first round draws the scheme; a
later round's students are added to the same folder and graded against it, so
each round costs only its own sheets.

## The routine

1. `npm run tracker-grade:pull` (dry run), then `-- --apply`. Each waiting
   round is laid out in `grading-inbox/tracker/<testId>/`:
   - **PULL** (a first round): the folder is made, `paper.pdf` at its top (a
     Word paper is turned into a PDF by Word itself, photos are joined), one
     folder per LWS ID with that student's pages, and `test.json` (which
     students came in which round).
   - **ADD** (a later round): only its students' folders are added; the paper,
     the approved scheme and the graded sheets stay.
   - A late round whose folder step 5 already cleared is laid out afresh with
     the scheme stored at the first send written back as `scheme.json`; the
     printed command is then `--approve` (approve it as it is, no new draft).
   The `tracker_written_tests` row is written (`round` = the latest round,
   `rounds` = one entry each) and the tracker is told the round was pulled. The
   run prints the command for step 2.
2. `npm run grading:offline -- "<folder>" --auto-approve --total=<max marks> --dry`
   prints the pages and the expected cost. Add `--exam="<bank exam name>"
   --subject="<bank subject>"` once: every report carries chapter-wise strength. **The first real run needs the
   owner's OK** (about 11 cents a sheet with Claude Opus 5.6, batch). Then the
   same command without `--dry`. The scheme is drafted from the paper and, with
   `--auto-approve`, approved in the same run when it passes its check and adds
   up to the teacher's max marks (owner: no person approves it). If it does
   not, the run stops as usual: read `scheme.md`, fix `scheme.json`, run again
   with `--approve`. Every rule of OFFLINE.md holds (providers, retries, "check
   these"). On a later round the same command grades only the new students:
   grading:offline marks every sheet not yet graded against the approved scheme.
3. `npm run tracker-grade:send -- <testId>` (dry run), then `-- --apply`. It
   refuses a test whose questions have no chapters (`--no-chapters` only for a
   test on no bank chapter). It
   sends every round whose sheets are all graded or "needs a person" (a round
   still being graded waits, and the run says for whom); a sheet that needs a
   person goes as unreadable and the teacher types its total. Each graded
   sheet's pages are drawn again **without the score marks** (the tracker prints
   the final marks there, so a teacher's change shows on the page), uploaded
   through the tracker's signed upload links, and then the report is posted.
   The tracker checks all of it again and refuses a report with a page missing,
   or a later round whose questions, marks or choices differ from the first.
   The approved scheme is stored on the row (`scheme`), for a late round.
4. The teacher reviews each round in the tracker and publishes. Before the
   first publish they may **send it back** with a reason: the next pull brings
   every sent sheet as a new round, clears the folders and prints the reason;
   grade it afresh from step 2 (a new scheme is drawn).
5. `npm run tracker-grade:feedback` (dry run: prints every published test's
   changes), then `-- --apply`: one `tracker_grading_feedback` row per changed
   question, per unsure reading kept, per sheet marked by hand; the tracker is
   told, and the test's folders under `grading-inbox/` are deleted (they hold
   copies of the scans), unless a late round is laid out and not yet sent. A
   test comes again, whole, after each publish: the rows are upserted, so
   nothing doubles. **Read the printout**: a pattern in what teachers
   change is a rule to write or fix in GRADING.md, with a ledger line.

## One Drive folder for the class, marked in a session (owner, 2026-12-30: the standard way)

The teacher pastes one Google Drive link holding every photo, student after
student. No API and no cost: a Claude session sorts, reads and marks.

1. Download the photos to `grading-inbox/drive/<testId>/`. Read the covers and
   split the photos by student into `sheets/<LWS ID>/NN.jpg`, in page order.
   Match each cover name to the test's roster. **A book with no readable name is
   left out and asked about, never guessed**; so is a missing page. List every
   discrepancy for the teacher (photo numbers, what is missing).
2. In nda-tracker (main checkout or a worktree, its `.env.local`):
   `npm run written:drive-sheets -- --test=<testId> --dir=<sheets folder>` (dry
   run), then `--apply --pulled`: the photos are filed as those students' sheets and the
   round is sent, as if the teacher had uploaded them. Books that come later go
   the same way, as a later round.
3. `npm run tracker-grade:pull -- --test=<testId> --apply`: only this test; other
   waiting rounds stay waiting.
4. `npm run grading:offline -- "<folder>" --session` (OFFLINE.md "In a session"):
   write the scheme, then each student's `answer.json`, and run it again after
   each edit.
5. **Look at every page of every preview**, then `tracker-grade:send` as in step
   3 of the routine. Give the teacher the list of marks that are a judgement
   call; they change them in the review.
6. **Warn before publishing while books are still missing**: publishing
   records every student without a sheet as absent.

## What never happens here

- Student names never come here: folders and requests use the LWS ID.
- The teacher's comment is ours alone; the tracker never shows it to a student.
- No scan is copied into our storage. The tracker keeps sheets and marked pages
  600 days after each sheet is published; our local copy goes at step 5.

## Readout

```sql
-- How often teachers kept our marks, per test
select name, review->>'reviewed' as reviewed, review->>'changed' as changed, reviewed_at
from tracker_written_tests where status = 'reviewed' order by reviewed_at desc;
-- Rounds per test: how often teachers send in parts
select name, round, jsonb_array_length(rounds) as rounds, sheet_count
from tracker_written_tests order by pulled_at desc;
-- What they changed, newest first
select tracker_test_id, label, ai_awarded, awarded, max_marks, cause, comment
from tracker_grading_feedback where kind = 'changed' order by received_at desc;
```
