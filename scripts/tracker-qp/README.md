# Question papers from nda-tracker

An institute's admin uploads an MCQ exam's results to its nda-tracker **without a tags
file** and attaches the printed question paper instead (one PDF, one Word `.docx`, or
photos of the pages), picking which bank exam it belongs to. Now and then the owner pulls
those papers here, reads them into the bank, and sends the tags back. The tracker merges
them onto the exam as if a tags Excel had been uploaded. Decided 2026-12-27.

Contract: nda-tracker `CROSS_APP_SYNC.md` section 3. Storage: migration 0388
(`tracker_paper_sources`, private bucket `tracker-papers`). Pure core:
`src/lib/sync/trackerPaper.ts` (tests: `tests/tracker-paper.test.ts`).

## The owner's four rules (2026-12-27)

1. Every question committed from these papers belongs to **LWS Pune** and stays
   **PRIVATE** to it, new ones too. `flip-public.ts` refuses a paper with `trackerExamId`,
   and `verify-commit.ts` fails if any of its rows is PUBLIC.
2. Where our answer differs from the tracker's key (Evalbee's, which graded the
   students), the tracker **keeps its key** and shows the difference on the exam.
3. The admin picks the bank exam at upload (a dropdown in the tracker).
4. Every paper is **kept** in the vault's Storage (`tracker-papers/<org>/<exam>/01.pdf`).

## Steps

Run from the main checkout (it holds `.env.local`).

1. **Pull.** `npm run tracker-qp:pull` (dry run) → `npm run tracker-qp:pull -- --apply`.
   For each waiting paper it copies the files into Storage, writes one
   `tracker_paper_sources` row (with the tracker's answer key), fills
   `tracker-qp-inbox/<examId>/` (`brief.md` + the files in `scans/`), then tells the tracker `qp-pulled`
   (after which the admin can no longer swap the paper). `--id=<examId>` re-fills one inbox
   folder from the Storage copy, e.g. on another machine.
2. **Read.** Follow `/lws-test-ingest`, section "Source: a tracker paper". In short: a
   `PAPERS` entry with `trackerExamId`, `bankAdd: true` and the brief's bank exam; records
   numbered 1..N as printed; dedup on stems first, and a question already in the bank gets
   `status: "dup"` plus `existingId: "<bank row id>"` so the paper uses that row instead of
   a private copy. Derive answers blind: **the inbox holds no answer key**, on purpose.
3. **Commit.** `check-taxonomy` → `commit-paper <slug> --apply` → `verify-commit <slug>`.
   With `trackerExamId` set, commit-paper links the paper to the pulled source (status
   `ingested`) once every question is in it. **Never run flip-public.**
4. **Send.** `npm run tracker-qp:send -- <examId>` (dry run) prints the count check and
   every answer that differs from the tracker's key. **Re-derive each difference before
   sending**: one of the two keys is wrong. Then `-- --apply` posts `qp-tags`; the
   tracker's reply (answers that differ, fields left unchanged) is printed and stored.
   A re-send is safe: after the first send the tracker only fills empty fields.

## What can go wrong

- **"the tracker exam has N questions but the paper gives M".** The results sheet and the
  paper disagree on the count (a question dropped in transcription, or a paper printed with
  extra questions the sheet does not have). Fix the records; never send a partial set.
- **A download fails.** The tracker's links last 10 minutes. Re-run the pull: nothing was
  recorded for that paper, so it is pulled again.
- **The acknowledgement fails.** The paper is stored here but the tracker still says
  "waiting". The next pull sees it stored and only repeats the acknowledgement.
- **"unknown bank exam".** The tracker's dropdown (`src/lib/examPaper/bankExams.js` there)
  named a slug that is not in `EXAM_REGISTRY` here. Fix the list there.

## Later: through an API

`qp-queue` already is the API. Running this on a schedule means pull + read + send without
the owner; the reading step is the judgment work and would need the Claude API.
