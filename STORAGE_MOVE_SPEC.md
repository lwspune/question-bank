# Moving papers, ebooks and answer sheets to Supabase Storage (spec, 2027-01-01)

**Status: PARKED by the owner on 2027-01-01, until the V+ work is done. Nothing is moved or deleted.**

**Why:** C: is full (1 to 2 GB free of 476 GB). This would free about 20 GB. Going forward, work that needs a
paper, a book or a sheet reads it from Supabase, not from a folder on this computer.

## What there is (measured 2027-01-01)

| What | On this computer | In Supabase | Gap |
|---|---|---|---|
| PYQ source papers, `C:\Vilas\PYQVault\PYQs` | about 18 GB | bucket `pyq-papers`: 24,825 files, 7.7 GB, copied 2026-12-12 | about 10 GB added since |
| Ebooks, `generated-papers/ebooks` | 1.1 GB: 111 `master.pdf` (454 MB), 111 `sample.pdf` (60 MB), `parts/` (626 MB) | bucket `ebooks`: 352 files, 0.85 GB | not compared yet |
| Answer sheets, `grading-inbox` | 1.9 GB, nearly all class tests from the tracker | bucket `answer-sheets`: 94 files, 0.1 GB (site uploads only) | tracker sheets not in the vault's storage |

Storage in use: about 10 GB; about 20 GB after the move. The Pro plan is believed to include 100 GB:
**read the billing page before uploading.** If it would cost anything, stop and ask.

## Rules

1. **Never delete a local file until its copy is proved:** same path, same size, same hash. Delete from a saved
   list, never one worked out again at delete time.
2. **Two copies.** Supabase's database backups do not hold Storage files, so one more copy of the papers goes on
   an external drive or Google Drive before the local one is deleted.
3. **Student scans are not kept for good.** /privacy promises they go 30 days after checking. Class-test scans
   need their own end date, agreed with the teacher.
4. Buckets stay private. Ebooks already built were to be kept locally (owner, 2026-10-28): this move replaces
   that rule only when the owner says so on the day.

## Steps, each with its own OK

1. **Ebooks.** Compare all 111 masters and samples with the bucket. Upload any that differ. Delete `parts/`
   (made again by `scripts/ebooks/build.ts`), then the local books that match.
2. **Papers.** Upload the missing files (existing keys are skipped), compare every file, make the second copy,
   then delete. The 3 files with `%` in their names cannot be stored under that name: rename them first.
3. **Reading from Supabase.** One small tool: give it an exam folder or a file, it downloads just that to a
   temporary folder and clears it afterwards. 141 scripts name the local folder; each changes when it is next
   used, not all at once. A new paper is uploaded on the day it arrives.
4. **Answer sheets.** After the teacher publishes the class tests of December 2026 (27 Geography sheets and the
   Maths books, some still without a name). Keep the marks, delete the scans.
5. Update `.claude/NOTES.md`, the PYQ path notes and `PYQ_TOUCHPOINTS.md` to say "Supabase first".

## Open questions

1. Where does the second copy go: an external drive or Google Drive?
2. How long are class-test scans kept?
3. Much bigger than all of this: `C:\Vilas\LWS_Pune` (177 GB) and `C:\Vilas\Personal` (88 GB). Should old files
   there move to an external drive?
