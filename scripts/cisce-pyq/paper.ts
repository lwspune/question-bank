/**
 * ICSE Class 10 + ISC Class 12 papers on /question-papers (2026-12-07).
 *
 * A CISCE transcription carries marks on every row and names each printed OR by
 * a shared `choice` (ISC "Question 4 (i) ... OR (ii)": both rows carry choice
 * "4"); the first branch is the question, every later one an alternative to it.
 * The paper's choice rules come from the lane's own measured patterns
 * (pattern.ts), never from the rows:
 *   ICSE  Section A compulsory; Section B "attempt any four", each question
 *         10 marks over its parts (upManifest `questionBlocks`).
 *   ISC   Maths "Section B or Section C" (`sectionChoice`); Physics and
 *         Chemistry answer all, internal ORs only.
 * The check that keeps it honest is upManifest's: the best possible score must
 * equal the printed maximum, or the paper is refused.
 *
 * Fingerprints come from assemblePaper + rowFingerprint, the functions
 * commit.ts writes the bank with, so a paper item finds its bank row by hash.
 * A question CISCE reprinted word for word (2026 Biology 7(i) = 2025 3(i)) is
 * one bank row, and both papers point at it.
 *
 * Spec: tests/question-papers-cisce.test.ts. Used by scripts/question-papers/build.ts.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { upManifest, type UpRules, type UpSourceRow } from "../../src/lib/questionPapers/upManifest";
import type { ManifestResult } from "../../src/lib/questionPapers/manifest";
import type { OfficialAnswer } from "./crosscheck";
import { cisceExam, dataDir, derivationPath, type CisceSlug } from "./exams";
import { assemblePaper, rowFingerprint, type Adjudication, type CiscePaper, type DerivedEntry } from "./lib";
import { patternFor } from "./pattern";

/** Every committed transcription, `<year>-<Subject>`, per exam. */
export const CISCE_PAPER_STEMS: { exam: CisceSlug; stem: string }[] = (["icse-10", "isc-12"] as const).flatMap((exam) =>
  readdirSync(dataDir(cisceExam(exam)))
    .filter((f) => /^\d{4}-[A-Za-z]+\.questions\.json$/.test(f))
    .sort()
    .map((f) => ({ exam, stem: f.replace(/\.questions\.json$/, "") }))
);

const readJson = <T>(p: string): T | undefined => (existsSync(p) ? (JSON.parse(readFileSync(p, "utf8")) as T) : undefined);

/**
 * One paper's transcription and a fingerprint per row, assembled exactly as
 * commit.ts assembles it. THROWS where assembly would not commit a row (a
 * held or unsettled row): its paper would print short.
 */
export function loadCisceSource(exam: CisceSlug, stem: string): { paper: CiscePaper; fingerprints: string[] } {
  const profile = cisceExam(exam);
  const data = dataDir(profile);
  const paper = readJson<CiscePaper>(join(data, `${stem}.questions.json`));
  if (!paper) throw new Error(`${exam} ${stem}: no transcription`);
  const derived = readJson<{ answers: DerivedEntry[] }>(derivationPath(profile, stem, "derived"));
  if (!derived) throw new Error(`${exam} ${stem}: no derivation`);
  const { rows, issues } = assemblePaper({
    paper,
    derived: derived.answers,
    key: readJson<{ answers: OfficialAnswer[] }>(join(data, `${stem}.key.json`))?.answers,
    second: readJson<{ answers: DerivedEntry[] }>(derivationPath(profile, stem, "second"))?.answers,
    adjudications: readJson<{ adjudications: Adjudication[] }>(join(data, `${stem}.adjudication.json`))?.adjudications,
  });
  if (issues.length) throw new Error(`${exam} ${stem}: ${issues.join("; ")}`);
  const byRef = new Map(rows.map((r) => [r.ref, rowFingerprint(r)]));
  const fingerprints = paper.rows.map((r) => {
    const fp = byRef.get(r.ref);
    if (!fp) throw new Error(`${exam} ${stem}: ${r.ref} is not committed (held), so the paper would print short`);
    return fp;
  });
  return { paper, fingerprints };
}

/** The printed paper: items in order, ORs from `choice`, rules from the measured pattern. */
export function cisceManifest(exam: CisceSlug, paper: CiscePaper, fingerprints: string[]): ManifestResult {
  const profile = cisceExam(exam);
  const pattern = patternFor(exam, paper.subject, paper.year);
  const firstOfChoice = new Map<string, string>();
  const rows: UpSourceRow[] = paper.rows.map((r) => {
    let alternativeTo: string | null = null;
    if (r.choice) {
      const first = firstOfChoice.get(r.choice);
      if (first) alternativeTo = first;
      else firstOfChoice.set(r.choice, r.ref);
    }
    return { ref: r.ref, questionNumber: r.questionNumber, section: r.section, marks: r.marks, alternativeTo };
  });

  const questionBlocks: NonNullable<UpRules["questionBlocks"]> = [];
  for (const s of pattern.sections.filter((x) => x.attempt)) {
    const band = pattern.bands.find((b) => b.section === s.id)!;
    const questions: string[] = [];
    for (let n = band.from; n <= band.to; n++) questions.push(String(n));
    questionBlocks.push({ questions, attempt: s.attempt!, each: s.marks / s.attempt! });
  }
  const groups = new Map<string, string[]>();
  for (const s of pattern.sections) if (s.choiceGroup) groups.set(s.choiceGroup, [...(groups.get(s.choiceGroup) ?? []), s.id]);

  const slug = `${paper.year}-${paper.paperCode.toLowerCase()}`;
  return upManifest(
    { slug, groupSlug: slug, title: `${profile.examName} ${paper.subject} ${paper.year} (${paper.paperCode})`, year: paper.year, paperCode: paper.paperCode },
    rows,
    fingerprints,
    {
      maxMarks: pattern.totalMarks,
      minutes: pattern.durationMinutes,
      ...(questionBlocks.length ? { questionBlocks } : {}),
      ...(groups.size ? { sectionChoice: [...groups.values()].map((sections) => ({ sections })) } : {}),
    }
  );
}
