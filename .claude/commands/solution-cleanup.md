Per-chapter solution-correctness audit for the Question Bank — derives each flagged question from scratch against its stem, detects wrong correct-answer keys, fixes hallucinated solutions, and handles printed-paper misprints. Judgment-heavy; requires PDF for disputed wrong-key cases and broken stems. Pair with `/latex-cleanup` for formatting work (run `/latex-cleanup` FIRST on the same chapter — the LaTeX-cleaner output makes detection cleaner here).

If `$ARGUMENTS` is given, treat it as a chapter name (e.g. "Statistics") or UUID. Default subject is NDA Mathematics unless the name resolves ambiguously across subjects — in that case ask the user which subject. If `$ARGUMENTS` is empty, ask which chapter.

If multiple chapter names are passed, run end-to-end per chapter and print one consolidated report.

---

## What this skill does and does NOT do

**Does:**
- Derive each flagged question's answer FRESH from the DB-stored stem, comparing the math result to the `is_correct` flag.
- Detect three failure classes that `/latex-cleanup` deliberately leaves alone: wrong-key cases, hallucinated solutions (LLM fabricated math to justify a wrong key), and structurally-broken stems.
- Rewrite solutions with proper derivations, including any prose explaining a printed-paper bug when one exists.
- Flip `options.is_correct` ONLY after explicit user approval per question, with a clear math justification recorded in the decisions log.
- Refresh `content_hash` whenever `question.text` OR the correct-label changes.

**Does NOT (red lines):**
- NEVER flip `is_correct` without explicit user approval. Every key flip is a STOP point.
- NEVER write a "fixed" solution that fabricates math to make a wrong key look correct. The whole point of this skill is to catch THAT failure mode, not perpetuate it.
- NEVER guess the intended form of a structurally-broken stem. Ask for the source PDF; if not available, defer the question (leave it as-is and flag PRIVATE if the user requests).
- NEVER silently change semantics. Wrapping plain-text math is `/latex-cleanup`'s job; this skill changes meaning only when authorized.
- NEVER refresh `content_hash` unless `question.text` OR the correct-label actually changed.

---

## Phase 0 — Resolve the chapter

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

If 0 results, ask. If >1 across subjects, ask which.

**Strongly suggest running `/latex-cleanup <chapter>` first** if the chapter hasn't been cleaned yet — the formatting fixes reduce probe noise here. Don't block on it though; just warn the user once.

---

## Phase 1 — Content-correctness probes

One query, all checks. **Don't re-run the unicode/balance probes from `/latex-cleanup`** — assume formatting is clean. These probes focus on content/correctness only.

```sql
WITH chap AS (SELECT '<chapter-uuid>'::uuid AS id),
qs AS (
  SELECT q.id, q.text AS qtext, q.solution,
         regexp_replace(q.text, '\\\([^()]*(?:\([^()]*\)[^()]*)*?\\\)', '__MATH__', 'g') AS q_prose,
         regexp_replace(COALESCE(q.solution,''), '\\\([^()]*(?:\([^()]*\)[^()]*)*?\\\)', '__MATH__', 'g') AS sol_prose
  FROM questions q WHERE q.chapter_id = (SELECT id FROM chap) AND q.visibility = 'PUBLIC'
)
-- Smoking gun: solution claims one option, DB key on another.
-- CASE-INSENSITIVE (~* + (?i)): ingestion hedges write lowercase "matches option b" or
-- "REVIEW: ... matches option B; check official key" — a case-sensitive 'Matches option'
-- missed 20 such stealth wrong-keys in "closed" NDA Maths (2026-06-04). See note below.
SELECT 'matches_option_disagrees_with_key' AS check, COUNT(*) AS hits FROM qs q
  WHERE q.solution ~* 'matches option \w'
    AND upper(substring(q.solution from '(?i)matches option (\w)'))
        IS DISTINCT FROM (SELECT upper(o.label::text) FROM options o WHERE o.question_id = q.id AND o.is_correct = true LIMIT 1)
-- Editorial markers — LLM hedge during ingestion
UNION ALL SELECT 'review_markers', COUNT(*) FROM qs WHERE solution ~ 'REVIEW:|TODO:|FIXME:|XXX:'
-- Hedge phrases that surround broken stems or fabricated solutions
UNION ALL SELECT 'hedge_phrases', COUNT(*) FROM qs WHERE sol_prose ~* '(is inconsistent|reading the equation as|from the visible structure|cannot be determined from|Common mistake: misreading|Let me check|Standard NDA answer|Answer must be|Actually use:|Or P\(|Re-reading|this needs verification)'
-- Plain-text-heavy solutions (≥3 plain-text math fragments)
UNION ALL SELECT 'plain_text_heavy_sol', COUNT(*) FROM qs WHERE (
  -- count plain-text `<letter>(<args>)=<value>` occurrences outside LaTeX zones
  array_length(regexp_split_to_array(sol_prose, '[A-Z]\(\s*\w+(\s*,\s*\w+)*\s*\)\s*='), 1) - 1 >= 3
)
-- Malformed matrix envs (row-count mismatch) — checks qtext + solution + ALL option texts per question
UNION ALL SELECT 'broken_matrix_env', (
  WITH all_blocks AS (
    SELECT q.id,
           (regexp_matches(
             q.qtext || E'\n' || COALESCE(q.solution, '') || E'\n' ||
             COALESCE((SELECT string_agg(o.text, E'\n') FROM options o WHERE o.question_id = q.id), ''),
             '\\\\begin\{[a-z]?matrix\}(.*?)\\\\end\{[a-z]?matrix\}', 'g'))[1] AS body
    FROM qs q
  ),
  block_rows AS (
    SELECT b.id, b.body, COUNT(DISTINCT (LENGTH(r) - LENGTH(REPLACE(r, '&', '')))) AS distinct_amp_counts
    FROM all_blocks b, regexp_split_to_table(b.body, '\\\\\\\\') AS r
    WHERE b.body IS NOT NULL
    GROUP BY b.id, b.body
  )
  SELECT COALESCE(COUNT(DISTINCT id), 0) FROM block_rows WHERE distinct_amp_counts > 1
)
UNION ALL SELECT 'total_PUBLIC', COUNT(*) FROM qs;
```

If `matches_option_disagrees_with_key`, `review_markers`, `hedge_phrases`, `plain_text_heavy_sol`, and `broken_matrix_env` are all 0: **chapter is clean, exit early.** Report: "Chapter `<name>` (`<q_count>` PUBLIC questions): no content-correctness issues found." Done.

**Cluster check** — if several wrong-key candidates share the SAME keyed option (e.g. Statistics had 5 questions all keyed to C), flag this in the report. It suggests systematic LLM ingestion bias, not random errors.

---

## Phase 2 — Pull full text + derive each flagged question

For every flagged question, pull the full stem + options + solution:

```sql
WITH chap AS (SELECT '<chapter-uuid>'::uuid AS id)
SELECT q.id, q.question_number, q.pyq_year, q.pyq_month, q.pyq_note, q.difficulty,
       q.text AS qtext, q.solution, q.context,
       (SELECT string_agg(o.label::text || '. ' || o.text || CASE WHEN o.is_correct THEN '  [keyed]' ELSE '' END, ' | ' ORDER BY o.label)
        FROM options o WHERE o.question_id = q.id) AS opts
FROM questions q
WHERE q.chapter_id = (SELECT id FROM chap) AND q.visibility = 'PUBLIC'
  AND (
    (q.solution ~* 'matches option \w' AND upper(substring(q.solution from '(?i)matches option (\w)')) IS DISTINCT FROM (SELECT upper(o.label::text) FROM options o WHERE o.question_id = q.id AND o.is_correct = true LIMIT 1))
    OR q.solution ~ 'REVIEW:|TODO:|FIXME:|XXX:'
    OR q.solution ~* '(is inconsistent|reading the equation as|from the visible structure|cannot be determined from|Common mistake: misreading|Let me check|Standard NDA answer|Answer must be|Actually use:|Or P\(|Re-reading|this needs verification)'
  )
ORDER BY q.pyq_year DESC NULLS LAST;
```

For each row returned, **derive the answer from scratch against the stem**. Do not look at the existing solution prose — it's contaminated. Show the derivation work step by step (this becomes the new solution if approved).

Categorize each question into one of four buckets after deriving:

### AGREE
Your fresh derivation produces the same answer as the DB-keyed correct option.
→ Rewrite the solution with your derivation. Keep `is_correct` unchanged.

### DISAGREE
Your derivation produces a different answer that IS one of the four options.
→ **STOP. Surface to user.** This is a wrong-key candidate. Ask the user whether to flip the key (the typical resolution) or to provide the source-paper PDF to verify the original key.

### PRINTED-PAPER-ERROR
Your derivation either:
- gives a value NOT in any of the four options (e.g. computed 32/70 but options list 33/70 — paper misprint), OR
- the stem itself is logically impossible as printed (e.g. `2P(A)=3P(B)` AND `P(A)<P(B)` forces P(B)<0).
→ **STOP. Surface to user.** Default treatment: preserve the printed stem and DB key, rewrite the solution to openly explain the inconsistency and derive under the most likely intended reading.

### STEM-BROKEN
The stem has clear extraction damage (e.g. malformed `\begin{matrix}` row counts, dimensionally-inconsistent matrix product). You cannot derive without seeing the source.
→ **STOP. Surface to user. Request PDF page.**

---

## Phase 3 — Surface DISAGREE / PRINTED-PAPER-ERROR / STEM-BROKEN to user

Print a categorized report BEFORE applying anything:

```
Chapter <name> — <total flagged> questions flagged

AGREE (will auto-rewrite solution, key unchanged): <N>
  <id> <year> <diff> — derivation: <one-line>

DISAGREE (wrong-key candidates — need user decision): <M>
  <id> <year> <diff> · Q#<n> · <paper>
    DB-keyed: <option> = <text>
    Derivation says: <option> = <text>
    Math: <one-line summary>

PRINTED-PAPER-ERROR (preserve stem + key, solution explains the bug): <P>
  <id> <year> <diff> · Q#<n> · <paper>
    Issue: <one-line>
    Default action: preserve, note in solution.

STEM-BROKEN (need source PDF): <S>
  <id> <year> <diff> · Q#<n> · <paper>
    Damage: <one-line>
    Need: PDF page for Q#<n>.
```

If there's a **clustered wrong-key pattern** (e.g. all DISAGREE candidates share the same DB-keyed option), surface it as a separate callout — that's strong evidence of systematic LLM ingestion bias and worth a note in the decisions log.

Wait for user decisions:
- Per DISAGREE: "flip", "keep + note misprint", "skip pending PDF".
- Per PRINTED-PAPER-ERROR: confirm the misprint reading or provide PDF for alternative.
- Per STEM-BROKEN: user shares PDF; you draft the corrected stem; user confirms.

**Source-PDF reading is autonomous. PREFER local PDFs in the local PYQ PDF folder on the owner's laptop (laptop only; a cloud session uses the Drive backup below); use the Google Drive MCP only as a BACKUP (2026-06-02 user pref).** Do not ask the user for screenshots. Local copies render **losslessly** (math AND figures); the Drive `read_file_content` path only returns OCR text that strips math/figures. Full pipeline + taxonomy: [[gdrive-pdf-fetch]].

Local layout (≈2017–2026; Drive backup has the fuller 2015–2026 + MHT-CET):
```
<PYQ PDF folder>/NDA/NDA_Maths_PYQPs/Maths_{YEAR}_NDA{1|2}.pdf     (NDA Maths)
<PYQ PDF folder>/NDA/GAT_Edited/GAT_{YEAR}_NDA{1|2}.pdf            (all NDA non-Maths)
```
Filename rule: `{Maths|GAT}_{pyq_year}_NDA{1 if pyq_month='Apr' else 2}.pdf`. Apr⇒NDA 1, Sep⇒NDA 2 (see [[nda-paper-canonical]]). **Workflow (local-first):**
1. These `_Edited` scans have **NO text layer** — can't grep. Locate the page by density (NDA Maths ≈ 6 q/page, GAT ≈ 6 q/page → page ≈ `ceil(qnum/6)`), render, adjust ±1; or render a low-DPI contact sheet once to map qnum→page.
2. Render with **PyMuPDF** (installed in the user's Python 2026-06-02; the built-in `Read` PDF path needs poppler/`pdftoppm`, which is absent): `python` heredoc → `fitz.open(pdf)[idx].get_pixmap(matrix=fitz.Matrix(2.2,2.2)).save(png)` (~158 dpi). For a single question/figure, use `Matrix(4,4)` + a `clip=fitz.Rect(...)` on the relevant column. Save PNGs in the session scratchpad (NEVER the repo), clean up after.
3. `Read` the PNG → full visual fidelity. Identify the question by **stem-text match** (Q-numbers differ across SET A/B/C/D — use the bank's `question.text`, not the number).
4. **Backup path** if the paper isn't on disk: `mcp__claude_ai_Google_Drive__search_files` (`title contains 'Maths_2024_NDA2'`) → `mcp__claude_ai_Google_Drive__read_file_content` (OCR text, math/figures lost — text-only stems only).
5. Apply diagnosis per the extraction-error taxonomy below.

**Set-sibling re-verification rule.** When fixing ANY flagged item that has a `set_id`, ALWAYS pull and verify the other siblings sharing that set_id — even ones the probe didn't flag. Reasons: (a) a context UPDATE via `set_id` propagates the shared setup to every sibling, and unflagged siblings' solutions may still derive from the OLD context; (b) cross-sibling references ("From Q106, mean is X") can become wrong if you flip Q106's key without re-checking Q107's prose. Run `SELECT id, question_number, set_id FROM questions WHERE set_id = '<the_set_id>' ORDER BY question_number;` for every set you touch — make sibling verification a Phase 3 step, not a follow-on session. Example failure modes from today's session: Trig Id Q75/Q76 set S19 (Q76 solution derived `1/p` from old broken `p` formula post-fix); Trig Id Q34/Q35 set S4 (Q35 solution hedged "official A=2" still referencing pre-flip Q34 key).

**Trigger conditions for PDF fetch** — only fetch when one of these holds (otherwise the math derivation suffices):
- (a) derivation lands on a value NOT in the option set (extraction-error candidate);
- (b) stem appears truncated, missing setup, or logically inconsistent;
- (c) set-context column is empty or contains LLM-injected detail to cross-check against source;
- (d) genuine NDA-paper misprint suspected (rare — see precedents).

If derivation lands EXACTLY on one of the four listed options (just not the keyed one), it's a bank-labeling error: apply key flip straight through with math justification, no PDF needed.

**PDF-vs-bank discrepancy taxonomy** (from real autonomous runs):

| Failure mode | Example | Fix |
|---|---|---|
| **Option extraction error** (most common) | Bank stored `6√6`, PDF shows `√66` (OCR misread bar position) | Update option text. Key usually stays. |
| **Stem extraction error** | Bank stored `497(l²+m²-n²)`, PDF shows `49(7l²+m²-n²)` (OCR collapsed `49·7l²` into `497·l²`) | Update stem text. Key usually stays. |
| **Context extraction error** (set questions) | Bank stored `p = 1/(3-tan³x·tan x)`, PDF shows `p = 1/3 - (tan 3x)/(tan x)` | Update context (propagates via set_id). Key usually stays. |
| **Set-context over-specification** | Bank context lists all 4 vertices A,B,C,D of a trapezium, but PDF only lists A,B,C (asks student to find D) | Strip the extra detail from context. Set-sibling re-verification required. |
| **Stem dropped a sign/marker** | Bank stored `(y, 6)`, PDF shows `(y, -6)` | Update stem. Often forces key flip. |
| **Genuine UPSC misprint** (rare) | PDF matches bank, math gives value not in options (Probability Q117 Apr 2023: derived 32/70, paper options 33/70) | Preserve key per UPSC official, document in solution. |

The first 5 are storage fixes (don't preserve as misprint). Only the 6th is a true paper misprint. Default assumption when math conflicts with options: bank extraction error, not UPSC error.

**Block only on Bucket C / Phase 5 fail / out-of-taxonomy mismatch**; everything else runs end-to-end without confirmation between phases.

---

## Phase 4 — Apply edits in one transaction

Wrap everything in a single PL/pgSQL DO block. Order matters: text/options edits first, hash refresh last. **Refresh `content_hash` for any question where `text` OR `is_correct` label changed.**

Template:

```sql
DO $do$
DECLARE
  new_hash text;
  qid uuid;
BEGIN
  -- AGREE: solution-only rewrites (no hash impact)
  UPDATE questions SET solution = $$<derivation>$$ WHERE id = '<uuid>';
  -- (repeat per AGREE question)

  -- DISAGREE (user approved flip): solution rewrite + flip is_correct
  UPDATE questions SET solution = $$<derivation>$$ WHERE id = '<uuid>';
  UPDATE options SET is_correct = false WHERE question_id = '<uuid>' AND label = '<old_label>';
  UPDATE options SET is_correct = true  WHERE question_id = '<uuid>' AND label = '<new_label>';
  -- (repeat per flipped question)

  -- DISAGREE (user said keep + note misprint): solution-only rewrite explaining
  UPDATE questions SET solution = $$<derivation with misprint note>$$ WHERE id = '<uuid>';

  -- PRINTED-PAPER-ERROR: solution-only rewrite explaining the printed bug
  UPDATE questions SET solution = $$<derivation with bug note>$$ WHERE id = '<uuid>';

  -- STEM-BROKEN (user confirmed corrected stem): text + solution rewrite
  UPDATE questions SET text = $$<corrected stem>$$, solution = $$<derivation>$$ WHERE id = '<uuid>';

  -- Hash refresh: every question whose text OR is_correct label changed
  FOR qid IN SELECT unnest(ARRAY[<flipped uuids + text-edited uuids>]::uuid[]) LOOP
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

Use dollar-quoted strings (`$$...$$`) for new text/solution values to avoid escaping LaTeX backslashes.

**Writing derivations — quality bar:**
- Show step-by-step math. Reader should be able to follow without external context.
- Use proper LaTeX (`\(...\)` for inline, `\(\dfrac{...}{...}\)` for fractions, `\binom{n}{k}` not `C(n,k)`).
- End with "Matches option X: <value>" where X is the correct-after-flip label.
- For PRINTED-PAPER-ERROR cases: lead with a "Note on the printed stem/key" paragraph explaining the bug, then derive under the intended reading.
- **NEVER include unicode math chars** (`× ÷ ≠ ≤ ≥ ≈ ≅ ≡ ✓ ✗ ⇒ → ⇔` etc.) in your replacement prose. They'll get caught by the next `/latex-cleanup` and look like regressions. Use LaTeX equivalents inside `\(...\)`.

---

## Phase 5 — Verify

Re-run the Phase 1 query. After flips + rewrites, every probe should now return 0 (with possible exception of questions explicitly left as-is per user direction).

Also verify content_hash for every edited question:

```sql
SELECT q.id,
  (q.content_hash = encode(digest(
    trim(regexp_replace(q.text, '\s+', ' ', 'g')) || E'\n' ||
    (SELECT string_agg(trim(regexp_replace(o.text, '\s+', ' ', 'g')), E'\n' ORDER BY trim(regexp_replace(o.text, '\s+', ' ', 'g')) COLLATE "C") FROM options o WHERE o.question_id = q.id) || E'\n' ||
    (SELECT upper(o.label::text) FROM options o WHERE o.question_id = q.id AND o.is_correct = true),
    'sha256'
  ), 'hex')) AS hash_match
FROM questions q WHERE q.id IN (<all edited uuids>);
```

All `hash_match` should be `true`.

If any probe still has hits or any hash mismatches: investigate, don't ship a half-state.

---

## Phase 6 — Output report

```
Solution cleanup — Chapter <name> (<exam> / <subject>)
PUBLIC questions: <total>

Applied:
  AGREE rewrites: <N>           (ids: ...)
  Key flips: <M>                (per-row: <id>: <old>→<new> [<reason 1-line>])
  Printed-paper-error notes: <P> (ids: ...)
  Stem corrections (PDF-driven): <S> (ids: ...)

Held (pending PDF or user input):
  <id> — <reason>

Verification:
  matches_option_disagrees_with_key: 0
  review_markers: 0
  hedge_phrases: 0
  plain_text_heavy_sol: 0
  broken_matrix_env: 0
  all content_hashes match recomputed: yes/no
```

For multi-chapter sessions, accumulate per-chapter summaries and print one consolidated report at the end.

---

## Phase 7 — Decisions-log entry

This skill produces DETAILED entries (unlike `/latex-cleanup`'s one-liner) because key flips matter. Each key flip is a fact that auditors care about.

Append under the current month's `### YYYY-MM` block in `CLAUDE.md`'s Decisions log:

```
- **YYYY-MM-DD — Solution cleanup: <exam> · <subject> · <chapter>.** <N> questions touched (<A> AGREE, <M> key flips, <P> printed-paper-error notes, <S> stem corrections). Key flips:
  - Q#<n> <paper> · <id>: <old>=<value> → <new>=<value>. <one-sentence math reason>.
  - (repeat)
  Notable patterns: <e.g. all flips clustered on C — bias suspected> OR <e.g. NDA paper Q117 32/70 vs 33/70 printed-key misprint preserved>.
  All Phase 5 probes return 0; all content_hashes match recomputed.
```

For chapters with no key flips, keep the entry short.

---

## When to stop and ask the user

- Phase 0: chapter arg resolves to multiple chapters or none.
- Any DISAGREE bucket: STOP per question — never auto-flip.
- Any STEM-BROKEN: STOP per question — never guess the corrected stem.
- Any PRINTED-PAPER-ERROR: STOP per question — confirm the reading direction.
- A question's stem has plain-text math that requires context not present in stem alone.
- Phase 5 verification fails.
- Cluster pattern detected (≥3 wrong-key candidates sharing the same DB-keyed option) — surface as a callout even if user already approved each flip; this might indicate a systematic ingestion bug worth a separate audit pass.

Otherwise: derive end-to-end and surface the categorized report. The point of this skill is to do the load-bearing math derivation work in one pass per chapter, then converge with the user on the judgment calls.

---

## Cross-chapter patterns observed (informational — keep updated)

From the 3-chapter pilot (NDA Maths: M&D + Probability + Statistics):

**Wrong-key rate so far:** 16 wrong-key flips across 56 audited questions = **29%**. Higher than any other failure class. This skill is load-bearing for that reason.

**Wrong-key cluster patterns:** Statistics had 5 candidates all keyed to C. M&D and Probability didn't show single-option clusters. The bias may be chapter-specific based on which batch the LLM processed.

**Printed-paper errors found so far:** 2 (Probability Q117 Apr 2023 misprint where computed 32/70 isn't in options; Probability Q115 Apr 2018 with `2P(A)=3P(B)` AND `P(A)<P(B)` contradicting). Both preserved verbatim with explanatory solutions.

**Stem extraction errors needing PDF:** 2 in M&D (Q9 split `k(k+2)` into 2 cells; Q23 fused 3 factors into 1 malformed block).

**LLM hedge tells (highest signal-to-noise):**
- `REVIEW:` marker — 17/162 in Probability, 0 in M&D and Statistics.
- "Matches option X" disagrees with key — 5/160 in Statistics, several in Probability.
- "Let me check" / "Standard NDA answer" / "Actually use:" — appear together in confused solutions.

**Typical key-flip distribution:** mostly textbook-elementary errors. Counterfeit coins C(6,4)/C(15,4)=1/91 not 15/91. Feb leap year 5 Sundays = 1/7 not 2/7. Same-value 2-card draw = 1/17 not 3/17. These are LLM extraction mistakes, not paper errors.

**Case-sensitivity gap (fixed 2026-06-04):** the `matches_option_disagrees_with_key` probe was case-SENSITIVE (`~ 'Matches option'`), so it returned **0** on the 28 already-"closed" NDA Maths chapters even though 20 of them were wrong-keyed — the ingestion's hedged solutions wrote lowercase `matches option b` or `REVIEW: … matches option B; check official key`. The probe is now case-INSENSITIVE (`~* 'matches option \w'` + `(?i)` in the `substring`, with `upper(...)` on both sides of the comparison). The 43 candidates that *did* surface there came from the `REVIEW:`/hedge probes — **in an already-"closed" subject, the `REVIEW:`-marker + hedge sweep is the real re-entry point, and fresh re-derivation (not the probe) is what converts candidates to flips** (16 of the 20 needed no PDF — they landed exactly on a listed option). See [[audit-probe-symmetry]].
