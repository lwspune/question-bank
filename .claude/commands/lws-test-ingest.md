Ingest a teacher-authored LWS test paper (an existing printed PDF, e.g. "Matrices 6M QP", "Vectors_QP B", "Acids Bases and Salts Test") into PYQ Vault: produce the nda-tracker tagged-enrichment Excel, add the non-duplicate questions to the bank as practice (any exam — NDA, Foundation Course, …), and create the paper in /dashboard/papers "as if the question paper was created there". The hard core — vision-transcribing the stems and DERIVING answers when the PDF has no key — is manual and judgment-heavy; this skill pins down the procedure, the schema, the dedup/flaw rules, and the verification checklist so the mechanical parts are a single code path. **Dedup FIRST (on stems), derive SECOND** — see the Procedure note.

If `$ARGUMENTS` names a PDF path, start from it. If it names an existing `PAPERS` slug, resume that one. If empty, ask for the PDF.

Pair with `/latex-cleanup` + `/solution-cleanup` only AFTER the questions are PUBLIC (they operate on committed bank rows).

---

## The three deliverables

1. **Tagged Excel** (`generated-papers/<outName>.xlsx`) — ALL questions, in printed Q-order, for nda-tracker's `parseTagsFile` + Evalbee OMR grading.
2. **Practice bank rows** — every question committed as PRIVATE `question_kind='practice'`; only the genuinely-new ones ever flip PUBLIC.
3. **A `/dashboard/papers` paper** — the full printed test, all questions in Q-order, one section.

## The load-bearing rule — full test everywhere, deduped bank

A paper references question *rows*, so **all** questions are committed (PRIVATE) and added to the paper + Excel (OMR Q-number parity is non-negotiable — the student bubbles Q1..QN against the printed paper). But the **browsable** practice bank must stay deduped: only `status:"new"` rows flip PUBLIC. So:

- `status:"new"` — genuinely new question → committed PRIVATE, in the paper + Excel, **PUBLIC-eligible**.
- `status:"dup"` — the same problem already exists in the bank (semantic, not just byte-exact) → committed PRIVATE, in the paper + Excel, **stays PRIVATE forever** (backs the faithful paper, never enters the public bank).
- `status:"flawed"` — broken printed options (identical options, or correct answer absent) → same as dup: PRIVATE, in paper + Excel with a best-guess key + `reviewNote`, never PUBLIC.

This is the reconciliation of "add if not duplicate" (the public bank) with "create the paper as printed" (the full test).

## Files (single code path — `scripts/practice-paper/`)

- `config.ts` — the `PAPERS` registry (one `PaperSpec` per paper) + `PaperRec` type + the pure record→row adapters (`recToQuestionRow` for the Excel, `recToParsedRow` for the bank) + `validateRecords`. Add a new paper = one `PAPERS` entry + one `data/<slug>.records.json`.
- `build-tags.ts <slug>` → the tagged Excel (all records).
- `check-taxonomy.ts <slug>` → **pre-flight gate, run BEFORE `commit-paper --apply`.** Diffs every subject/chapter/subtopic — in the SPEC *and* in every record — against the LIVE taxonomy, and exits 1 on anything that would AUTO-CREATE. `validateRecords` only checks a record against the spec's own lists, so a name that is wrong in BOTH passes it; this closes that hole. Prints a codepoint dump when the name differs from a live one only by invisible characters (an ASCII hyphen for the en dash in `Paragraph Sequencing (S1–S6)`, a double space, an em dash) — the failure mode is silent, since the rows insert fine and the questions simply stop appearing under the chapter a teacher filters by.
- `commit-paper.ts <slug> [--apply]` → commit ALL records as PRIVATE practice + create the paper (Q-order, one section). Idempotent.
- `verify-commit.ts <slug>` → **post-commit gate, run after every `--apply`.** Reads the LIVE DB (never commit-paper's own console output) and asserts all of step 5's invariants at once: row count, `question_kind='practice'`, a solution + subtopic on every row, exactly 4 options with exactly 1 correct, no dup/flawed row PUBLIC, set/context rows as declared, and the paper holding every question with `position` order == printed Q-order. **The order check is the one that earns its keep on a RE-COMMIT**: a row deleted and re-inserted (the content_hash hazard below) is appended at the END of the fractional `position` sort key, so the paper silently loses OMR parity while every count still reconciles.
- `flip-public.ts <slug> [--apply]` → flip ONLY `status:"new"` rows PUBLIC. The dedup gate. Run after the answers are reviewed.

## `data/<slug>.records.json` schema (one object per printed question)

```json
{ "n": 1, "subtopic": "<one of spec.subtopics>", "difficulty": "EASY|MODERATE|HARD",
  "status": "new|dup|flawed",
  "stem": "LaTeX with \\(...\\) inline math",
  "optA": "...", "optB": "...", "optC": "...", "optD": "...",
  "answer": "A|B|C|D",
  "solution": "derivation ending 'Matches option X.' — NO unicode math (× ÷ ≈ → ² ³ ✓); use \\(...\\) or words",
  "reviewNote": "(optional) why this is flawed / low-confidence — surfaced in dry-runs",

  "format": "mcq|numeric",      // OPTIONAL, default mcq. "numeric" = a NAT / "numerical grid"
  "numericAnswer": 1.73,        //   question: NO options at all, exact value here (migration 0061,
                                //   hashed in the NUMERIC namespace). Omit optA-optD and answer.
  "kind": "practice|pyq",       // OPTIONAL, default practice. "pyq" REQUIRES pyqYear.
  "pyqYear": 2019,              //   For a booklet that REPRINTS real past-year questions beside its
  "pyqNote": "..." }            //   own authored practice - filing those as practice would keep them
                                //   out of the /browse PYQ toggle and the weightage analysis.
```

Options are in **printed order** (the key is by-letter, so a swapped option silently mis-keys). Determinants → `\\(\\begin{vmatrix}...\\end{vmatrix}\\)`, matrices → `\\(\\begin{pmatrix}...\\end{pmatrix}\\)`.

**Solution FORMAT - write it as a student would in an exam, not as a prose paragraph.** The house
style is step-by-step displayed working: the given first, then ONE algebraic transformation per line,
naming the identity where it is not obvious, then the final value, then the `Matches option X.` line.
That last line is bank bookkeeping, not part of the working - `audit:keys` reads it to catch a solution
that contradicts its own key. Never name an option by LETTER anywhere else in the solution or that probe
fires on a correct row; refer to a rejected option by its VALUE.

**Deriving and PRESENTING are separate jobs.** Have the blind pass return `workings` as an ORDERED ARRAY
of steps and join them at assembly; asking one agent for "a concise derivation" reliably produces a
paragraph, and re-formatting afterwards costs nothing because the answer is already locked in.

## Procedure

> **Order matters: dedup BEFORE you derive.** Deriving answers + writing solutions is the expensive part, and LWS papers are frequently re-assembled from the pool already in the bank — for a Foundation course the worksheets ARE the bank, so a whole paper can already be present. Check duplication on STEMS first; only then do the manual answer work, and only on what's actually new. (Learned 2026-06-20: a 75-q Foundation test was fully transcribed + all answers derived before the dedup ran last and found all 75 already PUBLIC — pure waste.)

### 0. Render + scope
- **Clean text layer first.** If the PDF is born-digital (common for LWS papers), extract text directly — `page.get_text()` (write to a UTF-8 file to dodge Windows cp1252 errors) gives you the stems, and usually the full options, almost for free with NO vision pass. Only render pages (`fitz.Matrix(3.2,3.2)` PNGs, Read them; re-render ambiguous regions at higher DPI with a clip box) for scanned PDFs or to resolve figures/tables/subscripts.
- Identify the target **exam** + chapter + its canonical DB subtopics (`SELECT st.name ... WHERE chapter_id=...`). Confirm the chapter exists and note its `exam_id` (needed in the `PAPERS` entry if it isn't NDA).

### 1. Dedup gate — stems only, BEFORE any answer derivation
- Pull just the **stems** (from the text layer, or a fast low-DPI vision pass — no options-transcription, no answer derivation, no solutions yet).
- Dump the existing corpus (both `question_kind`) with **`npx tsx scripts/practice-paper/dump-bank.ts`** → `--subject <name...> [--exam <name>]` (default NDA) for a multi-subject GAT mock, or `--chapter <chapterId...>` for a single-/multi-chapter paper. It pages past the 1000-row PostgREST cap and writes `bank_<key>.json` into the script's `OUT_DIR` as `{id, chapter, subtopic, stem, options, answer, solution}` — the exact shape the dedup subagent consumes. Then run the semantic dedup with a subagent: pass your stems + the dump file path, get **DUP / MAYBE / NEW per printed question with the matched bank row's id quoted** (keeps the big dump out of your context). Match on the chemistry/idea, not surface wording; LaTeX `\(\text{Na}_2\text{CO}_3\)` == plain `Na2CO3`.
- **Branch — report to the user before doing the manual core:**
  - **All / mostly duplicate** → STOP and tell the user; offer the choices (full paper+bank+Excel / Excel-only / nothing). The questions already live in the bank, so **do not re-derive them**. If they want the OMR Excel, build it from the **matched existing rows in printed Q-order** (the dedup map gives printed-Q → bank-row): copy each matched row's options + answer + solution into the record — no fresh derivation. Re-deriving here is also how you'll spot **existing wrong-keys**; log those to the SUGGESTIONS.md Backfill ledger and only fix shipped rows with explicit permission (a key flip changes `content_hash` — recompute it via the real `contentHash` helper).
  - **Mostly new** → proceed to Step 2, deriving ONLY the `new`/`maybe` questions; for `dup` rows copy the matched bank row's options/answer/solution.

### 2. Transcribe + solve the NEW questions (the manual core)
- For each `new` (and any genuinely-changed) question, fill `data/<slug>.records.json` with LaTeX, printed option order, subtopic, vision difficulty, and **derive the answer** (these papers usually have NO key) + a concise `solution`. Uncertain → best-guess key + `reviewNote` (spot-checked before PUBLIC; drives OMR grading).
- **Flawed questions** (identical options / correct answer not among options): set `status:"flawed"`, key the closest option, explain in `reviewNote`. Re-render at high DPI before declaring flawed — rule out your own mis-read first.
- The records.json must hold **ALL printed questions in `n` order** (OMR parity), each with four options in printed order — `dup` rows filled from the bank, `new` rows derived, `flawed` rows best-guessed. The key is by-letter, so a swapped option silently mis-keys.

### 3. Add the `PAPERS` entry
- One `PaperSpec` in `config.ts`: `slug`, `title` (as a teacher would name the paper), `recordsFile`, `outName`, `sourceFile` (dedup/rollback key), `subjectName`, `chapterName`, `subtopics`, `pyqNote`, `examName`, `section` ({key,label} — usually the chapter), `bankAdd`. For a **non-NDA exam** (e.g. Foundation Course) set `examId` to that exam's id — it defaults to the NDA `EXAM_ID` via `examIdOf(spec)`. An **Excel-only** paper (e.g. a fully-duplicate one you still want to grade) sets `bankAdd:false`: `commit-paper` refuses it, but `build-tags` still emits the sheet.

### 4. Build + verify (dry-run everything first)
- `npx tsx scripts/practice-paper/build-tags.ts <slug>` — check row count = printed count, answer distribution is plausible, and the flawed list.
- `npx tsx scripts/practice-paper/commit-paper.ts <slug>` (dry-run) — check the new/dup/flawed split and "LaTeX delimiters balanced". Fix any imbalance in the records before applying.
- `npx tsx scripts/practice-paper/check-taxonomy.ts <slug>` — MUST be clean. An auto-created name silently splits a chapter's corpus and no later gate sees it.
- `npm run typecheck` clean.

### 5. Commit + create the paper
- `npm run db:backup` first — standing practice before any bulk-write script.
- `npx tsx scripts/practice-paper/commit-paper.ts <slug> --apply` — commits all rows PRIVATE practice + creates the paper. Idempotent (re-run after edits is safe except the re-commit hazard below).
- `npx tsx scripts/practice-paper/verify-commit.ts <slug>` — MUST be clean. This replaces the hand-written verification query, which was easy to run for three of the six invariants and call done.
- Then the scoped standing audits, which read the committed rows: `npm run audit:text -- <srcSubstr>`, `npm run audit:keys -- <srcSubstr>`, `npm run audit:omml -- <srcSubstr>`.
- **If you edited a stem/option/answer and re-committed**, re-run `verify-commit.ts`: the re-inserted rows land at the end of the paper's `position` order and must be renumbered back to printed Q-order.

### 6. Review, then flip PUBLIC
- **STOP** — the derived answers need a human spot-check (they grade the OMR). List every `reviewNote`/flawed item for the user. Do NOT flip PUBLIC without explicit approval.
- After approval: `npx tsx scripts/practice-paper/flip-public.ts <slug> --apply` — flips only `status:"new"` rows PUBLIC. dup + flawed stay PRIVATE.

## Source: a tracker paper (owner, 2026-12-27)

An institute attached this paper to an MCQ exam in its nda-tracker instead of a tags file;
`npm run tracker-qp:pull -- --apply` put it in `tracker-qp-inbox/<examId>/`. Runbook:
`scripts/tracker-qp/README.md`. Differences from the steps above:

- **Deliverable = tags back on the tracker exam**, not an Excel: step 5's paper, then
  `npm run tracker-qp:send -- <examId>`. Build the Excel only if asked.
- **`PAPERS` entry:** `trackerExamId: "<examId>"`, `bankAdd: true`, `examId` = the brief's bank
  exam (look up its UUID), `sourceFile` = `tracker:<examId>`, `pyqNote` naming the institute test.
- **Numbering is the contract.** Records are `n` = 1..N exactly as printed, N = the brief's
  question count (the results sheet's). A mismatch is refused at send; fix the records.
- **Every row stays PRIVATE to LWS Pune**, `new` ones too. Skip step 6 entirely: flip-public
  refuses the paper and verify-commit fails on any PUBLIC row.
- **A duplicate links the bank row:** `status: "dup"` + `existingId: "<bank row id>"` (from the
  dedup gate's matched id). commit-paper puts that row in the paper instead of a private copy.
- **The answer key is NOT in the inbox.** Derive blind; `tracker-qp:send`'s dry run then compares
  against the tracker's (Evalbee) key. Re-derive every difference before `--apply`: the tracker
  keeps its key for grading and shows ours beside it, so a wrong one of ours misleads the teacher.
- **Word files:** `pandoc qp.docx -t markdown --extract-media=media`. **Photos or a scanned PDF:**
  `python -E -P scripts/grading/pages.py prepare tracker-qp-inbox/<examId>` turns `scans/` into
  page images in `pages/` (and `rotate` turns a sideways one).

## Red lines / gotchas

- **NEVER author principle/concept tags for practice questions** — tag-gated surfaces (guide/notes/quiz) are PYQ-only by construction; tagging practice leaks it in.
- **Re-commit hazard**: `content_hash = sha256(stem + sorted options + answer)`. Editing a stem/option/answer after committing changes the hash → re-commit INSERTS a new row + orphans the old. Delete the source's rows first (`delete from questions where source_file='<sourceFile>'`), then re-commit. Editing only `solution` is safe.
- **No unicode math in `solution`** (`× ÷ ≈ → ² ³ ✓ ✗`) — use `\\(...\\)` or plain words (KaTeX/Word + the bank convention).
- **Service-role** is used for the bank commit + paper creation (a script one-off, like the Atmosphere precedent); the app's normal paper flow is authed-client only.
- **Rollback**: `delete from questions where exam_id='<spec.examId>' and source_file='<sourceFile>'` (cascades options); `delete from papers where id='<paperId>'` (cascades paper_questions); then the `upload_jobs` row.
- A paper whose spec has `bankAdd:false` (e.g. an Excel-only paper) is refused by `commit-paper` — set it true to commit + create the paper.
