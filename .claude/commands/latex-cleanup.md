Per-chapter LaTeX formatting cleanup for the Question Bank — fixes unicode math, broken delimiters, and plain-text math so Word downloads and KaTeX render cleanly. Mechanical work only; no key flips, no derivations, no PDF requests. Pair with `/solution-cleanup` for content-correctness work.

If `$ARGUMENTS` is given, treat it as a chapter name (e.g. "Statistics") or UUID. Default subject is NDA Mathematics unless the name resolves ambiguously across subjects — in that case ask the user which subject. If `$ARGUMENTS` is empty, ask the user which chapter.

If multiple chapter names are passed (comma-separated or space-separated), run end-to-end per chapter and print one consolidated report.

---

## What this skill does and does NOT do

**Does:**
- Replace unicode math chars (`× ÷ ≠ ≤ ≥ ≈ ≅ ≡ ± ∩ ∪ ² ³ √ ∞ ⇒ → ⇔ ✓ ✗`) with LaTeX equivalents wrapped in `\(...\)`, or with plain prose where the unicode was decorative (drop ✓ ✗).
- Wrap plain-text math fragments in stems with proper LaTeX (e.g. `P(A-bar union B)` → `\(P(\bar{A}\cup B)\)`).
- Fix unbalanced `\(...\)` delimiters where the fix is unambiguous (stray `\)` with no matching `\(`, surrounded by already-wrapped math).
- Surface — but don't fix — structurally broken stems (malformed `\begin{...matrix}` envs, logically inconsistent constraints, solutions dominated by plain-text math). Those land in `/solution-cleanup`.

**Does NOT (red lines):**
- Never edit `options.is_correct`. The skill body must never contain `UPDATE options SET is_correct =`.
- Never edit a stem in a way that changes meaning. Wrapping `P(A|B)` in `\(...\)` is fine; rewriting `2P(A)=3P(B)` to `3P(A)=2P(B)` is NOT — that's `/solution-cleanup` territory.
- Never auto-rewrite a solution that has hedge phrases (`REVIEW:`, `TODO:`, `is inconsistent`, `from the visible structure`). Defer to `/solution-cleanup`.
- Never refresh `content_hash` unless `question.text` actually changed.
- Never half-fix a solution that is dominated by plain-text math. If the solution has ≥3 plain-text math fragments (e.g. `P(X)=0.25, P(Y)=0.35; P(D|X)=0.02`), defer the whole solution to `/solution-cleanup` for a proper rewrite. A partial fix is worse than nothing.

---

## Phase 0 — Resolve the chapter

Run via the Supabase MCP `execute_sql` tool:

```sql
SELECT c.id, c.name AS chapter, s.name AS subject, e.name AS exam, COUNT(q.id) AS q_count
FROM chapters c
JOIN subjects s ON s.id = c.subject_id
JOIN exams e ON e.id = s.exam_id
LEFT JOIN questions q ON q.chapter_id = c.id AND q.visibility = 'PUBLIC'
WHERE c.name ILIKE '%<arg>%' OR c.id::text = '<arg>'
GROUP BY c.id, c.name, s.name, e.name
ORDER BY q_count DESC;
```

If 0 results, ask the user for the correct name. If >1 result across subjects, ask which subject. Confirm the resolved chapter (name + q_count) to the user before continuing.

---

## Phase 1 — Baseline LaTeX probes

Single query, all checks:

```sql
WITH chap AS (SELECT '<chapter-uuid>'::uuid AS id),
qs AS (
  SELECT q.id, q.text AS qtext, q.solution,
         regexp_replace(q.text, '\\\([^()]*(?:\([^()]*\)[^()]*)*?\\\)', '__MATH__', 'g') AS q_prose,
         regexp_replace(COALESCE(q.solution,''), '\\\([^()]*(?:\([^()]*\)[^()]*)*?\\\)', '__MATH__', 'g') AS sol_prose,
         COALESCE((SELECT string_agg(o.text, E' | ') FROM options o WHERE o.question_id = q.id), '') AS opts_text,
         COALESCE((SELECT string_agg(regexp_replace(o.text, '\\\([^()]*(?:\([^()]*\)[^()]*)*?\\\)', '__MATH__', 'g'), E' | ') FROM options o WHERE o.question_id = q.id), '') AS opts_prose
  FROM questions q WHERE q.chapter_id = (SELECT id FROM chap) AND q.visibility = 'PUBLIC'
)
SELECT 'unicode_in_qtext' AS check, COUNT(*) AS hits FROM qs WHERE qtext ~ '[αβγδεθλμπρσφψωΩΓΔΘΛΣΦΨ√∞∑∏∫±×÷≠≤≥≈≅≡∈∉⊂⊃∪∩²³⁴⁵⁶⁷⁸⁹⁰¹✓✗⇒→⟹⇔]'
UNION ALL SELECT 'unicode_in_solution', COUNT(*) FROM qs WHERE solution ~ '[αβγδεθλμπρσφψωΩΓΔΘΛΣΦΨ√∞∑∏∫±×÷≠≤≥≈≅≡∈∉⊂⊃∪∩²³⁴⁵⁶⁷⁸⁹⁰¹✓✗⇒→⟹⇔]'
UNION ALL SELECT 'unicode_in_options', COUNT(*) FROM qs WHERE opts_text ~ '[αβγδεθλμπρσφψωΩΓΔΘΛΣΦΨ√∞∑∏∫±×÷≠≤≥≈≅≡∈∉⊂⊃∪∩²³⁴⁵⁶⁷⁸⁹⁰¹✓✗⇒→⟹⇔]'
UNION ALL SELECT 'unbalanced_qtext', COUNT(*) FROM qs WHERE (LENGTH(qtext) - LENGTH(REPLACE(qtext, '\(', ''))) <> (LENGTH(qtext) - LENGTH(REPLACE(qtext, '\)', '')))
UNION ALL SELECT 'unbalanced_solution', COUNT(*) FROM qs WHERE (LENGTH(COALESCE(solution,'')) - LENGTH(REPLACE(COALESCE(solution,''), '\(', ''))) <> (LENGTH(COALESCE(solution,'')) - LENGTH(REPLACE(COALESCE(solution,''), '\)', '')))
UNION ALL SELECT 'unbalanced_options', COUNT(*) FROM qs WHERE (LENGTH(opts_text) - LENGTH(REPLACE(opts_text, '\(', ''))) <> (LENGTH(opts_text) - LENGTH(REPLACE(opts_text, '\)', '')))
UNION ALL SELECT 'pipe_cond_in_qtext_prose', COUNT(*) FROM qs WHERE q_prose ~ 'P\(\s*\w+\s*\|\s*\w+'
UNION ALL SELECT 'pipe_cond_in_sol_prose', COUNT(*) FROM qs WHERE sol_prose ~ 'P\(\s*\w+\s*\|\s*\w+'
UNION ALL SELECT 'pipe_cond_in_opts_prose', COUNT(*) FROM qs WHERE opts_prose ~ 'P\(\s*\w+\s*\|\s*\w+'
UNION ALL SELECT 'english_math_words_in_qtext', COUNT(*) FROM qs WHERE q_prose ~* '\b(union|intersect|complement|bar)\b'
UNION ALL SELECT 'english_math_words_in_sol', COUNT(*) FROM qs WHERE sol_prose ~* '\b(union|intersect|complement)\b'
UNION ALL SELECT 'english_math_words_in_opts', COUNT(*) FROM qs WHERE opts_prose ~* '\b(union|intersect|complement)\b'
UNION ALL SELECT 'matches_option_disagrees_with_key', COUNT(*) FROM qs q
  WHERE q.solution ~ 'Matches option \w'
    AND substring(q.solution from 'Matches option (\w)')
        IS DISTINCT FROM (SELECT o.label::text FROM options o WHERE o.question_id = q.id AND o.is_correct = true LIMIT 1)
UNION ALL SELECT 'matrix_env_used', COUNT(*) FROM qs WHERE qtext ~ '\\\\begin\{[a-z]?matrix\}' OR solution ~ '\\\\begin\{[a-z]?matrix\}'
UNION ALL SELECT 'total_PUBLIC', COUNT(*) FROM qs;
```

If every check except `matrix_env_used` and `total_PUBLIC` is 0: **chapter is clean, exit early.** Report: "Chapter `<name>` (`<q_count>` PUBLIC questions): no LaTeX issues found." Done.

Otherwise continue.

**Note on `matrix_env_used`:** this is informational only — counts questions using matrix envs. Don't fix anything from this; `/solution-cleanup` has the matrix-row-count probe.

**Note on `english_math_words_*`:** "union", "intersect", "complement", "bar" appearing in prose (outside `\(...\)` zones) is almost always a sign of plain-text math. Probability and Sets chapters are the main hits. False positives exist (e.g. "the union of two sets" in a question stem) — verify each hit by reading context.

**Note on `matches_option_disagrees_with_key`:** this is the wrong-key smoking-gun probe. The solution ends with `Matches option X` but the DB has a DIFFERENT option as `is_correct = true`. Always defer hits to `/solution-cleanup` (Bucket B). Don't try to fix the LaTeX of a solution whose own conclusion contradicts the key — `/solution-cleanup` will re-derive from scratch and either flip the key or rewrite the prose. Even one hit here is significant; check the question's stem + options + solution before doing anything else with it.

---

## Phase 2 — Pull full text of every flagged question

One query, all rows that any non-zero probe matched:

```sql
WITH chap AS (SELECT '<chapter-uuid>'::uuid AS id),
qs AS (
  SELECT q.id, q.question_number, q.pyq_year, q.pyq_month, q.difficulty, q.text AS qtext, q.solution,
         regexp_replace(q.text, '\\\([^()]*(?:\([^()]*\)[^()]*)*?\\\)', '__MATH__', 'g') AS q_prose,
         regexp_replace(COALESCE(q.solution,''), '\\\([^()]*(?:\([^()]*\)[^()]*)*?\\\)', '__MATH__', 'g') AS sol_prose,
         (SELECT string_agg(o.label::text || '. ' || o.text, ' | ' ORDER BY o.label) FROM options o WHERE o.question_id = q.id) AS opts,
         COALESCE((SELECT string_agg(o.text, E' | ') FROM options o WHERE o.question_id = q.id), '') AS opts_text,
         COALESCE((SELECT string_agg(regexp_replace(o.text, '\\\([^()]*(?:\([^()]*\)[^()]*)*?\\\)', '__MATH__', 'g'), E' | ') FROM options o WHERE o.question_id = q.id), '') AS opts_prose
  FROM questions q WHERE q.chapter_id = (SELECT id FROM chap) AND q.visibility = 'PUBLIC'
)
SELECT id, question_number, pyq_year, pyq_month, difficulty, qtext, solution, opts
FROM qs
WHERE qtext ~ '[αβγδεθλμπρσφψωΩΓΔΘΛΣΦΨ√∞∑∏∫±×÷≠≤≥≈≅≡∈∉⊂⊃∪∩²³⁴⁵⁶⁷⁸⁹⁰¹✓✗⇒→⟹⇔]'
   OR solution ~ '[αβγδεθλμπρσφψωΩΓΔΘΛΣΦΨ√∞∑∏∫±×÷≠≤≥≈≅≡∈∉⊂⊃∪∩²³⁴⁵⁶⁷⁸⁹⁰¹✓✗⇒→⟹⇔]'
   OR opts_text ~ '[αβγδεθλμπρσφψωΩΓΔΘΛΣΦΨ√∞∑∏∫±×÷≠≤≥≈≅≡∈∉⊂⊃∪∩²³⁴⁵⁶⁷⁸⁹⁰¹✓✗⇒→⟹⇔]'
   OR (LENGTH(qtext) - LENGTH(REPLACE(qtext, '\(', ''))) <> (LENGTH(qtext) - LENGTH(REPLACE(qtext, '\)', '')))
   OR (LENGTH(COALESCE(solution,'')) - LENGTH(REPLACE(COALESCE(solution,''), '\(', ''))) <> (LENGTH(COALESCE(solution,'')) - LENGTH(REPLACE(COALESCE(solution,''), '\)', '')))
   OR (LENGTH(opts_text) - LENGTH(REPLACE(opts_text, '\(', ''))) <> (LENGTH(opts_text) - LENGTH(REPLACE(opts_text, '\)', '')))
   OR q_prose ~ 'P\(\s*\w+\s*\|\s*\w+'
   OR sol_prose ~ 'P\(\s*\w+\s*\|\s*\w+'
   OR opts_prose ~ 'P\(\s*\w+\s*\|\s*\w+'
   OR q_prose ~* '\b(union|intersect|complement|bar)\b'
   OR sol_prose ~* '\b(union|intersect|complement)\b'
   OR opts_prose ~* '\b(union|intersect|complement)\b'
   OR (solution ~ 'Matches option \w' AND substring(solution from 'Matches option (\w)') IS DISTINCT FROM (SELECT o.label::text FROM options o WHERE o.question_id = qs.id AND o.is_correct = true LIMIT 1))
ORDER BY pyq_year DESC NULLS LAST;
```

---

## Phase 3 — Categorize each flagged question

For each row, decide one of three buckets:

### Bucket A — auto-safe (apply mechanically)

The issue has an unambiguous LaTeX equivalent. Examples:

- Unicode `×` between numbers or variables → wrap surrounding expression in `\(...\)` with `\times`, OR spell out as "times" when in English prose.
- Unicode `≤ ≥ ≠ ± ∩ ∪ ²³ √ ∞ ⇒ ⇔` → wrap in `\(...\)` with LaTeX equivalents (`\leq \geq \neq \pm \cap \cup ^2 ^3 \sqrt \infty \Rightarrow \Leftrightarrow`).
- `✓ ✗` checkmarks → delete or replace with "TRUE"/"FALSE" prose; drop entirely if redundant after a "Matches option X" line.
- Plain-text `P(A|B)` in prose → `\(P(A\mid B)\)`.
- Plain-text math in stems (`P(A-bar union B)` → `\(P(\bar{A}\cup B)\)`) **only if the meaning is unambiguous and there are ≤ 3 fragments**.
- Stray `\)` with no matching `\(` AND the surrounding math is already wrapped in `\(...\)` (just delete the stray).

### Bucket B — defer to `/solution-cleanup`

The issue carries content/judgment risk. Do NOT touch. Examples:

- Solutions containing `REVIEW:`, `TODO:`, `FIXME:`, `XXX:` markers.
- Solutions containing hedge phrases: `is inconsistent`, `reading the equation as`, `from the visible structure`, `cannot be determined from`, `Common mistake: misreading`, `Let me check`, `Standard NDA answer:`, `Answer must be`, `Actually use:`, `Or P(`, `Re-reading`.
- **Solutions that identify a DIFFERENT option than the DB-keyed one.** When the solution prose ends `Matches option X`, compare X to the actual `is_correct` label. Mismatch = wrong-key candidate; always defer to `/solution-cleanup`. (Caught Statistics `c1caad5f` 2017 MOD where derivation said A but key was C.) This is the single highest-value trigger — check it for every flagged solution before applying Bucket A.
- Solutions whose body is ≥3 plain-text math fragments (e.g. `P(X)=0.25, P(Y)=0.35; P(D|X)=0.02, P(D|Y)=0.04. P(D)=...`). A partial fix would leave a worse-looking solution; let `/solution-cleanup` rewrite from scratch.
- Stems with logically inconsistent constraints (e.g. `2P(A)=3P(B), 0<P(A)<P(B)<1` — math says P(B)<0). Don't try to guess the intended form.
- Stems whose plain-text math meaning is genuinely ambiguous (e.g. `X follows Y distribution` where Y isn't defined).

**Screenshot-request rule (post-Bucket-B handoff).** Only ask for screenshots for items that look **truly corrupted** — i.e. the question can't be fully derived from what's in the DB. Specifically:

- **Truly corrupted (PDF needed):** stem truncated / missing setup, logically inconsistent constraints, derivation lands on a value NOT in the option set (suggests printed-paper misprint or LLM stem-hallucination), or set-context column is empty/incomplete for a passage-grouped question.
- **NOT corrupted, no PDF needed:** wrong-key candidate whose derivation lands EXACTLY on one of the four options — the bank is internally consistent, just mislabeled. Propose the key flip directly with the math justification (see [[solution-cleanup-procedure]]); the user can confirm without a PDF round-trip. Same for solutions with REVIEW: / hedge prose whose derivation matches the keyed option (just a solution-prose rewrite, no key change).

Before flagging a wrong-key candidate as "corrupted", re-derive carefully and check whether the computed value equals one of the listed options. If yes, it's a clean flip, not corruption. Only when the computed value lands OUTSIDE the option set (e.g. Probability Q117 Apr 2023: derived 32/70, options had 33/70 — off by 1, paper misprint) does the PDF become load-bearing.

**Set-sibling re-verification rule.** When fixing a flagged item that has a `set_id`, ALWAYS open the other siblings sharing that `set_id` (whether they were flagged by the probe or not). Two reasons:
- **Context change propagates.** A `context` UPDATE via `set_id` rewrites the shared setup for every sibling. The unflagged siblings' SOLUTIONS may still derive from the OLD context and become inconsistent post-fix. (Example: Trig Id Q75 2023 Sep S19 had context `p = 1/(3-tan³x·tan x)` corrected to `p = 1/3 - (tan 3x)/(tan x)`. Q76's key happened to stay correct by coincidence, but its solution prose still derived `1/p` from the old broken formula.)
- **Cross-sibling references.** Solutions often say "from Q106, mean = X". If Q106's key flips, the Q107 solution may still cite the old value. (Example: Stats S4 2022 Apr — Q107 derivation explicitly "From Q106, mean is 99"; if Q106's key had been wrong, Q107 would propagate the wrong reference.)

Run `SELECT id, question_number, set_id FROM questions WHERE set_id = '<the_set_id>' ORDER BY question_number;` for every set you touch. Then read each sibling's solution and verify it's still consistent under the corrected context / referenced answers. This is part of the same DO block, not a follow-on.

**Source-PDF reading is autonomous. PREFER local PDFs in the local PYQ PDF folder on the owner's laptop (laptop only; a cloud session uses the Drive backup below); Google Drive MCP is BACKUP only (2026-06-02 user pref).** When a truly-corrupted item needs source verification, read the PDF directly — do NOT ask the user for a screenshot. Local copies render **losslessly** (math + figures) via PyMuPDF; the Drive read path returns OCR text that strips math/figures. Full pipeline + discrepancy taxonomy: [[gdrive-pdf-fetch]].

```
<PYQ PDF folder>/NDA/NDA_Maths_PYQPs/Maths_{YEAR}_NDA{1|2}.pdf     (NDA Maths)
<PYQ PDF folder>/NDA/GAT_Edited/GAT_{YEAR}_NDA{1|2}.pdf            (all NDA non-Maths)
```

Filename rule: `{Maths|GAT}_{pyq_year}_NDA{1 if pyq_month='Apr' else 2}.pdf` (Apr⇒NDA 1, Sep⇒NDA 2). **Local-first read:** these `_Edited` scans have no text layer — locate the page by density (≈6 q/page → `ceil(qnum/6)`, adjust ±1), render with PyMuPDF (`fitz.open(pdf)[idx].get_pixmap(matrix=fitz.Matrix(2.2,2.2)).save(png)`; `Matrix(4,4)`+`clip` for a single question), then `Read` the PNG. Identify by **stem-text match** (Q-numbers vary by SET A/B/C/D, so don't rely on the number). **Backup** if not on disk: `mcp__claude_ai_Google_Drive__search_files` (`title contains 'Maths_2024_NDA2'`) → `read_file_content` (OCR text only). Note: `latex-cleanup` is mechanical and rarely needs the source at all — this is for the handful of Bucket-B items handed to `/solution-cleanup`.

NDA-paper canonical: Apr⇒NDA 1, Sep⇒NDA 2 (see [[nda-paper-canonical]]).

**PDF-vs-bank discrepancy taxonomy** (from the 2026-05-27 autonomous run on 3D Geometry):
- **Option extraction error** (most common): bank stored `6√6` but PDF shows `√66` — OCR misread the bar position. Fix the option text, key stays correct.
- **Stem extraction error**: bank stored `497(l²+m²-n²)` but PDF shows `49(7l²+m²-n²)` — OCR collapsed `49·7l²` into `497·l²`. Fix the stem text, key stays correct.
- **Context extraction error** (set questions): bank stored `p = 1/(3-tan³x·tan x)` but PDF shows `p = 1/3 - (tan 3x)/(tan x)` — OCR collapsed the difference into a single quotient. Fix the context (propagates via set_id), key usually stays correct.
- **Genuine UPSC misprint** (rare): PDF matches bank, derivation lands on a value not in options. Preserve key per official UPSC, document the discrepancy in solution prose (Probability Q117 Apr 2023, Trig Id Q39 20-Apr precedents).

Default to the first three. Only fall back to "preserve as misprint" when PDF confirms bank text but math gives a value not in any option.

Print Q# + year + month per deferred row in Phase 6 regardless — useful for cross-paper pattern tracking.

### Bucket C — confirm with user before applying

- Unbalanced `\(...\)` where you can't tell which side the missing delimiter belongs on (rare).
- Borderline unicode-vs-LaTeX cases where the replacement could change interpretation (e.g. `∈` between two symbols when "set membership" is contextually unclear).

---

## Phase 4 — Apply Bucket A edits in one transaction

Print the categorized report FIRST so the user can see what will change:

```
Chapter <name> — <total flagged> questions

Bucket A (auto-applying):
  <N> unicode math wraps          (ids: a, b, c, ...)
  <N> ✓/✗ removals                (ids: ...)
  <N> stem plain-text → LaTeX      (ids: ...)
  <N> stray delimiter fixes        (ids: ...)
  <N> pipe-conditional wraps       (ids: ...)

Bucket B (deferred to /solution-cleanup):
  <N> REVIEW-marker solutions      (ids: ..., reasons: ...)
  <N> plain-text-heavy solutions   (ids: ...)
  <N> structurally broken stems    (ids: ...)

Bucket C (need user confirmation):
  <N> ambiguous fixes              (ids: ..., with question per id)
```

**Proceed straight through Bucket A — don't wait for confirmation.** Print the report (so the user sees what's about to happen), then immediately apply all Bucket A edits in one PL/pgSQL DO block via `execute_sql`. One UPDATE per question; one hash refresh loop at the end for questions whose `text` actually changed. Bucket A is mechanical-only (unicode wraps, ✓/✗ removals, plain-text→LaTeX wraps with unambiguous meaning) — it carries no judgment risk and waiting for approval just slows the loop. Bucket C (ambiguous fixes) DOES still need confirmation per its existing rule. **As of the 2026-05-27 gdrive setup, even truly-corrupted Bucket B items are no longer a blocking point — fetch the PDF autonomously, apply the diagnosis, and proceed.** The skill now runs end-to-end without user prompts except for Bucket C ambiguity.

Template:

```sql
DO $do$
DECLARE
  new_hash text;
  qid uuid;
BEGIN
  -- Solution-only edits (no hash impact):
  UPDATE questions SET solution = $$<new_solution>$$ WHERE id = '<uuid>';
  -- (repeat per question)

  -- Question-text edits (hash needs refresh):
  UPDATE questions SET text = $$<new_text>$$ WHERE id = '<uuid>';
  -- (repeat per question)

  -- Hash refresh for text-edited rows only:
  FOR qid IN SELECT unnest(ARRAY[<text-edited uuids>]::uuid[]) LOOP
    SELECT encode(digest(
      trim(regexp_replace(q.text, '\s+', ' ', 'g')) || E'\n' ||
      (SELECT string_agg(trim(regexp_replace(o.text, '\s+', ' ', 'g')), E'\n' ORDER BY trim(regexp_replace(o.text, '\s+', ' ', 'g')) COLLATE "C") FROM options o WHERE o.question_id = q.id) || E'\n' ||
      (SELECT upper(o.label::text) FROM options o WHERE o.question_id = q.id AND o.is_correct = true),
      'sha256'
    ), 'hex') INTO new_hash FROM questions q WHERE q.id = qid;
    UPDATE questions SET content_hash = new_hash WHERE id = qid;
  END LOOP;
END;
$do$;
```

Use dollar-quoted strings (`$$...$$`) for new text/solution values to avoid escaping LaTeX backslashes. The body must NEVER contain `UPDATE options SET is_correct =`.

---

## Phase 5 — Re-run baseline probes

Re-run the Phase 1 query. Every check except `matrix_env_used`, `total_PUBLIC`, and the Bucket-B-deferred counts should now return 0.

If any auto-applied probe still has hits: you missed an edit, OR your replacement prose itself contains a unicode char (easy mistake: writing a `✓` in your own "Statement 1 is TRUE ✓" replacement). The probe is the source of truth; find and fix the missed edits before proceeding.

Specifically — when writing new solution prose to replace ✓/✗ checkmarks, use plain prose ("TRUE"/"FALSE", "(holds)"/"(fails)", or just remove). NEVER include any of the unicode chars from the probe regex in your own replacement text.

---

## Phase 6 — Output report

```
LaTeX cleanup — Chapter <name> (<exam> / <subject>)
PUBLIC questions: <total>

Applied (Bucket A):
  <N> unicode math substitutions across <M> questions
  <N> ✓/✗ removals
  <N> stem plain-text → LaTeX rewrites (hash refreshed)
  <N> unbalanced-delimiter fixes
  <N> pipe-conditional wraps

Deferred (Bucket B) — apply autonomously in this same run:
  WRONG-KEY CANDIDATES (derivation lands on a non-keyed option — clean key flip, no PDF needed):
    <id> · Q<N> · <year> <month> · <diff> — soln <X> vs key <Y> — <math summary>
    ...
  TRULY CORRUPTED (PDF needed — fetched autonomously via gdrive):
    <id> · Q<N> · <year> <month> · <diff> — <one-line damage description>
    ...
  HEDGE PROSE (derivation matches key, just rewrite the solution — no PDF needed):
    <id> · Q<N> · <year> <month> · <diff> — <hedge phrase>

  → All three groups now resolve autonomously in this same run:
    - WRONG-KEY: apply clean key flip with math justification (no PDF).
    - HEDGE: rewrite solution prose, keep key (no PDF).
    - TRULY CORRUPTED: fetch PDF via `mcp__claude_ai_Google_Drive__search_files` + `read_file_content`,
      diagnose stem/option/context extraction error vs UPSC misprint, apply fix.
  → No user prompt at this seam (unless PDF actually conflicts with bank AND derivation outside options
    AND no obvious extraction explanation — only then surface to user).

Verification (all 0 except deferred):
  unicode_in_qtext: 0
  unicode_in_solution: <N>  ← matches Bucket B count, if any
  unicode_in_options: 0
  unbalanced_qtext: 0
  unbalanced_solution: <N>  ← matches Bucket B count, if any
  unbalanced_options: 0
  pipe_cond_in_qtext_prose: 0
  pipe_cond_in_sol_prose: 0
  pipe_cond_in_opts_prose: 0
  english_math_words_in_qtext: 0
  english_math_words_in_sol: 0
  english_math_words_in_opts: 0
  matches_option_disagrees_with_key: <N>  ← matches Bucket B wrong-key count, if any
```

For multi-chapter sessions, repeat phases 0–5 per chapter, then print one consolidated report listing each chapter's per-bucket counts.

---

## Phase 7 — Decisions log entry

Add a one-line entry per chapter under the current month's `### YYYY-MM` block in `CLAUDE.md`'s Decisions log:

```
- **YYYY-MM-DD — LaTeX cleanup: <exam> · <subject> · <chapter>.** <N> questions touched (<K> Bucket A applied, <M> Bucket B deferred to /solution-cleanup). All Phase 5 probes return 0.
```

No narrative. The audit patterns live in `ROADMAP.md` "Content quality audits". Per-chapter narrative belongs in `/solution-cleanup`'s decisions entry (since that's where the interesting wrong-key work lands).

---

## When to stop and ask the user

**Default: run end-to-end without waiting for approval.** Bucket A is mechanical and Bucket B clean key flips are derivation-verified — no judgment risk. The ONLY true blocking point is the screenshot request below. Stop and ask only for:

- Phase 0 chapter argument resolves to multiple chapters across subjects.
- Bucket C is non-empty (ambiguous LaTeX fixes — these carry semantic risk).
- A flagged question is borderline — the unicode char carries semantic meaning that LaTeX replacement could change.
- Phase 5 verification fails after Phase 4 — surface the still-failing probe and the offending question.
- A question's stem has plain-text math that requires context not present in the stem alone.
- **A Bucket B item appears truly corrupted** AND the PDF (fetched autonomously via gdrive) AND the math derivation give a conflict that doesn't fit any of the four standard extraction-error shapes (option, stem, context, or genuine UPSC misprint). This is rare; default is to resolve autonomously per the taxonomy in the Bucket B section. **Wrong-key candidates whose derivation lands EXACTLY on one of the four options are NOT truly corrupted** — apply the flip straight through. Skip the screenshot request for items deferred purely for "≥3 plain-text math fragments" (no PDF needed; just a from-scratch solution rewrite).

Otherwise: run end-to-end without interruption. The point of this skill is to compress mechanical work that used to take half a session per chapter.
