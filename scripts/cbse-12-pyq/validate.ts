/**
 * Validate one transcribed CBSE board paper BEFORE it is committed.
 *
 *   npx tsx scripts/cbse-12-pyq/validate.ts 2025-65-5-1
 *
 * Everything here has caught a real defect in a sibling pipeline at least once,
 * so nothing is defensive-in-general:
 *   • duplicate ref                  — silently drops a question at commit;
 *   • section/marks disagree with the paper's printed structure — a
 *     mis-numbered question, or a pattern applied to the wrong year;
 *   • unknown chapter                — chapters AUTO-CREATE on commit, so a
 *     misspelling silently FORKS the corpus (the mh-ssc-10-text lesson);
 *   • unknown subtopic               — same hazard one level down;
 *   • MCQ without exactly 4 options, or an answer naming no option;
 *   • unbalanced \( \) delimiters    — renders as raw LaTeX on the page;
 *   • literal "\n" (backslash-n)     — commitStaged REJECTS these outright, and
 *     the fix belongs in the SOURCE, not at insert time;
 *   • control characters / double-escaped backslashes — the signature of text
 *     authored through a shell heredoc, invisible on inspection.
 * The subtopic check runs against the LIVE DB *unioned with* the subtopics the
 * NCERT ingest DECLARED for the same chapters. The live half is read rather
 * than hand-copied, because a copied list goes stale; the declared half exists
 * because a subtopic only reaches the DB once a row is filed on it, so an
 * authored-but-unused name (Wave Optics -> `Diffraction`) is absent from the
 * live axis while being exactly the right answer. Refusing those conflated
 * "nobody has used it yet" with "invalid".
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { DATA, subjectForPaperId, declaredSubtopics } from "./config";
import { sectionForQuestion, caseStudyFigureGaps, type PatternName } from "./lib";
import { normalizeNewlines } from "../../src/lib/text/normalizeNewlines";

/** Does ANY chapter of this subject carry this subtopic? */
function subtopicExistsAnywhere(axis: Map<string, Set<string>>, subtopic: string): boolean {
  for (const set of axis.values()) if (set.has(subtopic)) return true;
  return false;
}

type Q = {
  ref: string;
  questionNumber: string;
  section: string;
  marks: number;
  format: "mcq" | "subjective";
  chapter: string;
  subtopic: string;
  difficulty: string;
  stem: string;
  context?: string;
  options?: { label: string; text: string }[];
  answer?: string;
  setId?: string;
  _figure?: string;
  _noCorrectOption?: boolean;
};
type Paper = { paper: string; year: number; pattern: PatternName; questions: Q[] };

const DIFFICULTIES = ["EASY", "MODERATE", "HARD"];

/** Balanced \( ... \) with no nesting and no stray delimiter. */
function latexImbalance(s: string): string | null {
  let depth = 0;
  for (let i = 0; i < s.length - 1; i++) {
    if (s[i] !== "\\") continue;
    if (s[i + 1] === "(") {
      if (++depth > 1) return "nested \\(";
      i++;
    } else if (s[i + 1] === ")") {
      if (--depth < 0) return "stray \\)";
      i++;
    }
  }
  return depth === 0 ? null : "unclosed \\(";
}

/** The base question number a ref belongs to: Q36iiib -> 36, Q23a -> 23. */
function baseNumber(ref: string): number {
  const m = /^Q(\d{1,2})/.exec(ref);
  if (!m) throw new Error(`ref "${ref}" does not start with Q<number>`);
  return Number(m[1]);
}

async function main() {
  const id = process.argv[2];
  if (!id) throw new Error("usage: validate.ts <paperId> [--subject=<key>]  e.g. 2023-56-1-1");
  const SUBJECT = subjectForPaperId(
    id,
    process.argv.find((a) => a.startsWith("--subject="))?.split("=")[1]
  );
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

  const paper = JSON.parse(readFileSync(join(DATA, `${id}.questions.json`), "utf8")) as Paper;
  const problems: string[] = [];
  const note = (r: string, m: string) => problems.push(`${r}: ${m}`);

  const client = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
  // Live subtopic axis, per chapter, for THIS exam only.
  const { data: rows, error } = await client
    .from("subtopics")
    .select("name, chapters!inner(name, subjects!inner(name, exam_id))")
    .eq("chapters.subjects.exam_id", SUBJECT.examId)
    .eq("chapters.subjects.name", SUBJECT.subjectName);
  if (error) throw new Error(`subtopic load failed: ${error.message}`);
  const axis = new Map<string, Set<string>>();
  for (const r of rows as unknown as { name: string; chapters: { name: string } }[]) {
    const ch = r.chapters.name;
    if (!axis.has(ch)) axis.set(ch, new Set());
    axis.get(ch)!.add(r.name);
  }

  // chapter -> subtopics it will AUTO-CREATE at commit (declared, not yet live).
  const pending = new Map<string, Set<string>>();
  // Same, one level down: the chapter IS live but this subtopic is declared-
  // but-unused. Reported so the taxonomy move is visible before it happens.
  const pendingSub = new Map<string, Set<string>>();
  const declared = declaredSubtopics(SUBJECT);

  const seen = new Set<string>();
  for (const q of paper.questions) {
    if (seen.has(q.ref)) note(q.ref, "duplicate ref");
    seen.add(q.ref);

    // Structure must match the paper's own printed instructions.
    const expect = sectionForQuestion(baseNumber(q.ref), paper.pattern);
    if (q.section !== expect.section) {
      note(q.ref, `section "${q.section}" but the ${paper.pattern} paper puts Q${baseNumber(q.ref)} in "${expect.section}"`);
    }
    // Case-study SUB-PARTS carry their own printed marks (1/1/2), which sum to
    // the parent's 4 — so only non-case-study rows are checked against the band.
    if (expect.kind !== "case_study" && expect.kind !== "map" && q.marks !== expect.marks) {
      note(q.ref, `marks ${q.marks} but the band says ${expect.marks}`);
    }

    // ⚠ The chapter and subtopic checks are INDEPENDENT, deliberately.
    //
    // These were chained (`else if`) until 2026-09-10, which meant an unknown
    // chapter silently suppressed the subtopic check for that row. Harmless
    // while both axes agree — and actively misleading the first time they do
    // not: running the Maths-scoped validator over the Chemistry pilot produced
    // 46 unknown-chapter errors and reported nothing at all about subtopics,
    // so a run that looked like it had checked two axes had only checked one.
    // Found by the transcribing agent, which re-ran the subtopic query itself
    // rather than accepting the expected-looking failure.
    const chapterKnown = SUBJECT.chapters.includes(q.chapter);
    if (!chapterKnown) note(q.ref, `unknown chapter "${q.chapter}"`);

    // A chapter DECLARED in config but absent from the live DB is the normal
    // state of the first paper to use a new chapter — commit.ts auto-creates it,
    // and its subtopics, on write. Blocking there is a false failure: no
    // subtopic name could ever pass, so the transcriber has nothing to fix.
    // Reported as a WARNING carrying the names, so the taxonomy decision is
    // visible and reviewable before the first commit rather than after.
    const chapterLive = axis.has(q.chapter);
    if (chapterKnown && !chapterLive) {
      pending.set(q.chapter, (pending.get(q.chapter) ?? new Set()).add(q.subtopic));
    } else if (chapterKnown && !axis.get(q.chapter)?.has(q.subtopic)) {
      // ⚠ "Not LIVE" is not the same as "not allowed", and treating them as one
      // thing refused perfectly good rows. A subtopic only reaches the DB once a
      // question is filed on it, so a subtopic the NCERT ingest AUTHORED but
      // which no textbook exercise happened to use is invisible to a live-axis
      // query — while being exactly the right name.
      //
      // Measured on the Physics pilot: NCERT declares `Diffraction` under Wave
      // Optics and `Atomic Masses and Composition of the Nucleus` under Nuclei,
      // neither live. CBSE sets diffraction EVERY year (three times on the pilot
      // paper alone), so this check would have pushed those into
      // `Interference and Young's Experiment` on all 78 papers and had each
      // agent report a taxonomy gap that does not exist.
      if (declared.get(q.chapter)?.includes(q.subtopic)) {
        pendingSub.set(q.chapter, (pendingSub.get(q.chapter) ?? new Set()).add(q.subtopic));
      } else {
        note(
          q.ref,
          `subtopic "${q.subtopic}" is neither live nor declared for "${q.chapter}"`
        );
      }
    }
    if (!chapterKnown && !subtopicExistsAnywhere(axis, q.subtopic)) {
      // Cannot say WHICH chapter it belongs to, but "no chapter of this subject
      // has this subtopic at all" is still a real finding worth surfacing now
      // rather than after the chapter name is fixed.
      note(q.ref, `subtopic "${q.subtopic}" is not on the live axis for ANY chapter of ${SUBJECT.subjectName}`);
    }
    if (!DIFFICULTIES.includes(q.difficulty)) note(q.ref, `difficulty "${q.difficulty}"`);

    if (q.format === "mcq") {
      const n = q.options?.length ?? 0;
      if (n !== 4) note(q.ref, `mcq has ${n} options, needs 4`);
      // Keyless MCQ allowed ONLY as an explicit assertion — see commit.ts.
      if (!q.answer && !q._noCorrectOption) note(q.ref, "mcq has no answer (set _noCorrectOption if CBSE gives none)");
      else if (q.answer && !q.options?.some((o) => o.label === q.answer)) {
        note(q.ref, `answer "${q.answer}" names no option`);
      }
      // DUPLICATE OPTIONS. `audit:keys` catches this for practice rows, but it
      // scopes to question_kind='practice' and these are 'pyq', so it reports
      // NOTHING SCANNED here (correctly - it refuses to call an empty scan
      // clean). The JEE pyq variant is hardcoded to the JEE exam id. So this is
      // the only place the check can live for this lane.
      //
      // Worth having even though all 63 papers scanned clean: the sibling
      // pipelines' dominant defect is the TWIN - the correct answer printed
      // twice, unreduced fraction beside reduced, surd beside its rationalised
      // form - which makes a key look wrong when it is right, and the repair
      // belongs to the option text rather than the key.
      const seenOpt = new Map<string, string>();
      for (const o of q.options ?? []) {
        const norm = (o.text ?? "").replace(/\s+/g, " ").trim();
        if (!norm) continue;
        const prior = seenOpt.get(norm);
        if (prior) note(q.ref, `options ${prior} and ${o.label} are identical: ${norm.slice(0, 60)}`);
        else seenOpt.set(norm, o.label);
      }
    } else if (q.options?.length) {
      note(q.ref, "subjective row carries options");
    }

    for (const [field, text] of Object.entries({ stem: q.stem, context: q.context ?? "", ...Object.fromEntries((q.options ?? []).map((o, i) => [`opt${i}`, o.text])) })) {
      if (!text) continue;
      const bad = latexImbalance(text);
      if (bad) note(q.ref, `${field}: ${bad}`);
      // Reuse the REAL normaliser, never a second regex. A hand-rolled /\\n/
      // fires on \neq, \notin, \nabla and matrix \\ separators — this validator
      // did exactly that on first run and reported 3 phantom defects. The
      // normaliser leaves math zones alone, which is the whole point.
      if (normalizeNewlines(text) !== text) {
        note(q.ref, `${field}: literal \\n — fix the SOURCE, commitStaged rejects it`);
      }
      // ⚠ TAB (\x09) IS INCLUDED, and that is the whole point. The original range
      // excluded it as ordinary whitespace — but TAB is the SIGNATURE of the
      // corruption this check exists to catch: a shell eats one backslash and
      // `\theta` arrives as TAB + "heta". The check was blind to exactly the
      // failure it was written for (spotted by a transcription agent, 2026-08-19).
      // No legitimate row carries a TAB — verified 0 occurrences across every
      // transcribed paper — so flagging it is free.
      // eslint-disable-next-line no-control-regex
      if (/[\x00-\x08\x09\x0b\x0c\x0e-\x1f]/.test(text)) {
        note(q.ref, `${field}: control character (TAB or other — the heredoc-corruption signature)`);
      }
    }
  }

  // A case study's drawing goes on every part: each part commits as its own row
  // under the shared passage, so a part without it points at nothing.
  for (const ref of caseStudyFigureGaps(paper.questions)) {
    note(ref, "case-study part has no _figure while a sibling in its set carries one");
  }

  const mcq = paper.questions.filter((q) => q.format === "mcq").length;
  const answered = paper.questions.filter((q) => q.answer).length;
  console.log(`${SUBJECT.subjectName} ${paper.paper} (${paper.year}, ${paper.pattern}) — ${paper.questions.length} rows`);
  console.log(`  mcq ${mcq} (all answered: ${answered === mcq}) | subjective ${paper.questions.length - mcq}`);
  console.log(`  distinct base question numbers: ${new Set(paper.questions.map((q) => baseNumber(q.ref))).size}`);
  console.log(`  chapters touched: ${new Set(paper.questions.map((q) => q.chapter)).size}`);

  if (pending.size) {
    console.log(`
⚠ ${pending.size} chapter(s) declared in config but NOT YET in the DB.`);
    console.log("  commit.ts will CREATE these, and their subtopics, on write — review before committing:");
    for (const [ch, subs] of pending) {
      console.log(`  - "${ch}"`);
      for (const s of [...subs].sort()) console.log(`      subtopic: "${s}"`);
    }
  }

  if (pendingSub.size) {
    console.log(`\n⚠ subtopic(s) DECLARED by the NCERT ingest but not yet holding a row.`);
    console.log("  Legitimate names — commit.ts creates them on write. Listed so the");
    console.log("  taxonomy move is visible BEFORE the commit rather than after:");
    for (const [ch, subs] of pendingSub) {
      for (const s of [...subs].sort()) console.log(`  - "${ch}" → "${s}"`);
    }
  }

  if (problems.length) {
    console.log(`\n${problems.length} PROBLEM(S):`);
    for (const p of problems) console.log(`  - ${p}`);
    process.exit(1);
  }
  console.log("\nvalidation clean.");
}

main().catch((e) => {
  console.error(e.message ?? e);
  process.exit(1);
});
