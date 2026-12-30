/**
 * Build /question-papers from the board pipelines' transcriptions (2026-10-09).
 *
 *   npm run papers:build                         # DRY RUN: what would be written, what is refused
 *   npm run papers:build -- --apply              # write the papers, unpublished (a live one stays live)
 *   npm run papers:build -- --apply --publish    # write and publish
 *   npm run papers:build -- --exam=mh-ssc-10     # one board (cbse-10 · cbse-12 · mh-hsc-12 · mh-ssc-10 · up-board-10 · up-board-12 · karnataka-12 · bihar-12 · bihar-10 · mp-12 · rajasthan-12 · rajasthan-10 · mp-10 · karnataka-10 · tamil-nadu-12 · telangana-12 · kerala-12 · icse-10 · isc-12)
 *   npm run papers:build -- --only=2025-55-1     # one group (or one paper slug)
 *
 * Sources, one per pipeline:
 *   - CBSE Class 12 and Class 10: every transcription in scripts/cbse-12-pyq/data
 *     (Class 10 is paper codes 30 and 31); marks are on each question
 *     (src/lib/questionPapers/manifest.ts).
 *   - MH HSC Class 12: the board-paper lane (scripts/mh-hsc-12-pyq/paper) and
 *     Geography (scripts/mh-hsc-12-geo-pyq); MH SSC Class 10 (scripts/mh-ssc-10).
 *     No marks are transcribed, so each paper takes its family's printed marks
 *     pattern (./mhPatterns.ts, applied by src/lib/questionPapers/mhPattern.ts).
 *     Each question's fingerprint comes from the lane's OWN buildPaperRecords,
 *     the function its commit used, so it cannot drift from the bank.
 *   - UP Board Class 10 and 12 (scripts/up-board/data): marks on every row,
 *     fingerprints from the lane's own buildRows, and each paper's printed
 *     "attempt any N parts" rules from data/attempt-rules.json
 *     (src/lib/questionPapers/upManifest.ts).
 *   - Karnataka II PUC (scripts/kseab-puc/data): the same manifest, with each
 *     subject's printed "Answer any N" blocks from that lane's PAPER_RULES.
 *   - Bihar Board Class 12 (scripts/bseb-inter/data): the same, through the
 *     lane's own biManifest (Section A "answer any 35 of 70", Section B blocks).
 *   - MP Board Class 12 (scripts/mpbse-12/data): through mpManifest (every
 *     question compulsory, one side of each OR).
 *   - Rajasthan Board Class 12 (scripts/rbse-12/data): through rbseManifest
 *     (Sections A-D, every question compulsory, one side of each OR).
 *   - Tamil Nadu Board Class 12 (scripts/tn-12/data): through tnManifest
 *     (Parts I-IV, "answer any N" blocks with a compulsory question, (a) OR (b)).
 *   - Telangana Board Class 12 (scripts/ts-12/data): through tsManifest
 *     (Sections A-C, all of A, "answer any N" in B and C; two papers each in
 *     Mathematics and Biology).
 *   - Bihar Board Class 10 (scripts/bseb-matric/data): through that
 *     lane's biManifest (Section A "answer any half", Section B blocks).
 *   - Rajasthan Board Class 10 (scripts/rbse-10/data): the Class 12 lane's
 *     shape, through that lane's own rbseManifest.
 *   - MP Board Class 10 (scripts/mpbse-10/data): the Class 12 lane's
 *     shape, through that lane's own mpManifest.
 *   - Karnataka SSLC (scripts/kseab-sslc/data): through kaManifest (every
 *     question compulsory, an OR counted once; 80 marks).
 *   - Kerala Plus Two (scripts/dhse-12/data): through klManifest ("answer
 *     any N" blocks; Biology prints Botany and Zoology blocks in one paper).
 *   - ICSE Class 10 and ISC Class 12 (scripts/cisce-pyq/data): through that
 *     lane's cisceManifest (paper.ts): ICSE Section B "attempt any four",
 *     ISC Mathematics Section B or C, ORs from each row's `choice`.
 *
 * A paper is REFUSED, never written short: marks that do not reach the printed
 * maximum, a question outside its pattern, or a question that is not a PUBLIC
 * question of its exam in one of the paper's own subjects.
 *
 * Idempotent: board_paper_replace upserts the paper and replaces its items in
 * one transaction, so a re-run after a question repair re-points the paper.
 *
 * WHEN IT SHOWS. The site reads the published list through a one-day cache
 * (getPublishedPapers), so a paper published here appears on /question-papers,
 * the Board hub and the sitemap within a day, or at the next deploy. A paper
 * page reached directly shows its new contents once its own day-long copy
 * expires. Check the data straight away with `npm run papers:smoke`.
 */
import { config } from "dotenv";
config({ path: ".env.local", override: true });
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { CBSE_10_PATTERNS, cbseManifest, withLeaderQuestions, type PaperManifest, type SourcePaper, type SourceQuestion } from "../../src/lib/questionPapers/manifest";
import { CBSE_FOLLOWERS } from "./cbseFollowers";
import { mhManifest, type MarksPattern } from "../../src/lib/questionPapers/mhPattern";
import { slugify } from "../../src/lib/board/query";
import { MH_PATTERNS, sscPatternFor, sscSittingSlugs } from "./mhPatterns";
import * as hscPaper from "../mh-hsc-12-pyq/paper/config";
import { catalogFor as hscCatalogFor } from "../mh-hsc-12-pyq/paper/catalog";
import * as hscGeo from "../mh-hsc-12-geo-pyq/config";
import * as hscLang from "../mh-hsc-12-lang/config";
import { buildPaperRecords as geoRecords } from "../mh-hsc-12-geo-pyq/lib";
import * as ssc from "../mh-ssc-10/config";
import { buildPaperRecords as sscRecords } from "../mh-ssc-10/lib";
import { upManifest, type UpRules } from "../../src/lib/questionPapers/upManifest";
import { SUBJECTS as UP_SUBJECTS, type UpSubjectKey } from "../up-board/config";
import { buildRows as upRows, type UpPaper } from "../up-board/lib";
import { SUBJECTS as KA_SUBJECTS, rulesFor as kaRulesFor } from "../kseab-puc/config";
import { buildRows as kaRows, type KaPaper } from "../kseab-puc/lib";
import { SUBJECTS as BI_SUBJECTS } from "../bseb-inter/config";
import { biManifest, type BiPaper } from "../bseb-inter/lib";
import { SUBJECTS as BM_SUBJECTS } from "../bseb-matric/config";
import { biManifest as bmManifest, type BiPaper as BmPaper } from "../bseb-matric/lib";
import { SUBJECTS as MP_SUBJECTS } from "../mpbse-12/config";
import { mpManifest, type MpPaper } from "../mpbse-12/lib";
import { SUBJECTS as RJ_SUBJECTS } from "../rbse-12/config";
import { rbseManifest, type RbsePaper } from "../rbse-12/lib";
import { SUBJECTS as RJ10_SUBJECTS } from "../rbse-10/config";
import { rbseManifest as rj10Manifest, type RbsePaper as Rj10Paper } from "../rbse-10/lib";
import { SUBJECTS as MP10_SUBJECTS } from "../mpbse-10/config";
import { mpManifest as mp10Manifest, type MpPaper as Mp10Paper } from "../mpbse-10/lib";
import { SUBJECTS as KA10_SUBJECTS } from "../kseab-sslc/config";
import { kaManifest as ka10Manifest, type KaPaper as Ka10Paper } from "../kseab-sslc/lib";
import { SUBJECTS as TN_SUBJECTS } from "../tn-12/config";
import { tnManifest, type TnPaper } from "../tn-12/lib";
import { KINDS as TS_KINDS } from "../ts-12/config";
import { tsManifest, type TsPaper } from "../ts-12/lib";
import { SUBJECTS as KL_SUBJECTS } from "../dhse-12/config";
import { klManifest, type KlPaper } from "../dhse-12/lib";
import { CISCE_PAPER_STEMS, cisceManifest, loadCisceSource } from "../cisce-pyq/paper";
import { CATALOG as CBSE_LANG, parseId as parseCbseLang } from "../cbse-10-lang/config";
import { paperRecords as cbseLangRecords, readPaper as readCbseLang, transcribedIds as cbseLangIds } from "../cbse-10-lang/io";
import { langManifest } from "../cbse-10-lang/lib";
import { keepLive, keptLive } from "../../src/lib/builders/keepLive";

const CBSE_DIR = join(process.cwd(), "scripts/cbse-12-pyq/data");
const UP_DIR = join(process.cwd(), "scripts/up-board/data");
/** Found from this script's folder, like the lane itself (its commit runs from the main checkout). */
const KA_DIR = join(__dirname, "..", "kseab-puc", "data");
const BI_DIR = join(__dirname, "..", "bseb-inter", "data");
const BM_DIR = join(__dirname, "..", "bseb-matric", "data");
const MP_DIR = join(__dirname, "..", "mpbse-12", "data");
const RJ_DIR = join(__dirname, "..", "rbse-12", "data");
const RJ10_DIR = join(__dirname, "..", "rbse-10", "data");
const MP10_DIR = join(__dirname, "..", "mpbse-10", "data");
const KA10_DIR = join(__dirname, "..", "kseab-sslc", "data");
const TN_DIR = join(__dirname, "..", "tn-12", "data");
const TS_DIR = join(__dirname, "..", "ts-12", "data");
const KL_DIR = join(__dirname, "..", "dhse-12", "data");
/** CBSE's paper-code prefix → the exam and the bank's subject name (scripts/cbse-12-pyq/config.ts). */
/** `title` where two papers share a subject and the page has to say which one this is. */
const CBSE_SUBJECTS: Record<string, { exam: "cbse-12" | "cbse-10"; subject: string; title?: string }> = {
  "55": { exam: "cbse-12", subject: "Physics" },
  "56": { exam: "cbse-12", subject: "Chemistry" },
  "57": { exam: "cbse-12", subject: "Biology" },
  "65": { exam: "cbse-12", subject: "Mathematics" },
  "63": { exam: "cbse-12", subject: "Psychology" },
  "30": { exam: "cbse-10", subject: "Mathematics" },
  "430": { exam: "cbse-10", subject: "Mathematics", title: "Mathematics Basic" },
  "31": { exam: "cbse-10", subject: "Science" },
  "32": { exam: "cbse-10", subject: "Social Science" },
};

const EXAMS: Record<string, string> = {
  "cbse-10": "CBSE Class 10",
  "cbse-12": "CBSE Class 12",
  "mh-hsc-12": "Maharashtra HSC Class 12",
  "mh-ssc-10": "Maharashtra State Board Class 10",
  "up-board-10": "UP Board Class 10",
  "up-board-12": "UP Board Class 12",
  "karnataka-12": "Karnataka II PUC",
  "bihar-12": "Bihar Board Class 12",
  "bihar-10": "Bihar Board Class 10",
  "mp-12": "MP Board Class 12",
  "rajasthan-12": "Rajasthan Board Class 12",
  "rajasthan-10": "Rajasthan Board Class 10",
  "mp-10": "MP Board Class 10",
  "karnataka-10": "Karnataka SSLC",
  "tamil-nadu-12": "Tamil Nadu Board Class 12",
  "telangana-12": "Telangana Board Class 12",
  "kerala-12": "Kerala Plus Two",
  "icse-10": "ICSE Class 10",
  "isc-12": "ISC Class 12",
};

const args = process.argv.slice(2);
const APPLY = args.includes("--apply");
const PUBLISH = args.includes("--publish");
const ONLY = args.find((a) => a.startsWith("--only="))?.slice("--only=".length) ?? null;
const EXAM = args.find((a) => a.startsWith("--exam="))?.slice("--exam=".length) ?? null;
if (EXAM && !EXAMS[EXAM]) throw new Error(`--exam must be one of ${Object.keys(EXAMS).join(", ")}`);

/** One paper ready to resolve: its exam, its subject, every subject its questions may be in. */
type Candidate = { exam: string; subjectName: string; subjects: string[]; manifest: PaperManifest };
type Built = Candidate & { questionIds: string[] };

const refused: string[] = [];

/** A transcription file holds an array, or `{ questions: [...] }`. */
function readQuestions(path: string): SourceQuestion[] {
  const d = JSON.parse(readFileSync(path, "utf8"));
  return (Array.isArray(d) ? d : d.questions) as SourceQuestion[];
}

/** Fingerprints by question, from the lane's own record builder (the commit's). */
function fingerprintsBy(questions: SourceQuestion[], rows: { contentHash: string }[], id: string) {
  if (rows.length !== questions.length) throw new Error(`${id}: ${rows.length} records for ${questions.length} questions`);
  const byQ = new Map(questions.map((q, i) => [q, rows[i].contentHash]));
  return (q: SourceQuestion) => byQ.get(q)!;
}

/**
 * A reconciled HSC sitting's reviewed `resolve` map (data/reconcile/<id>.json):
 * refs whose own row was deliberately left as it is, because corrected it would
 * copy another sitting's row word for word. Such a ref resolves to its OWN
 * sitting's row by id ("row:<id>"), not by fingerprint, which would find the
 * other sitting's copy. The row is still checked: PUBLIC, this exam, an
 * allowed subject.
 */
function resolvedRows(paperId: string): Record<string, string> {
  const path = join(dirname(hscPaper.questionsJsonPath(paperId)), "reconcile", `${paperId}.json`);
  return existsSync(path) ? ((JSON.parse(readFileSync(path, "utf8")) as { resolve?: Record<string, string> }).resolve ?? {}) : {};
}

/** A Maharashtra transcription calls a case study's set `setLabel`. */
function withSetId(questions: SourceQuestion[]): SourceQuestion[] {
  return questions.map((q) => {
    const label = (q as SourceQuestion & { setLabel?: string | null }).setLabel;
    return label && !q.setId ? Object.assign(q, { setId: label }) : q;
  });
}

function mh(
  exam: string,
  id: string,
  subjectName: string,
  subjects: string[],
  meta: Parameters<typeof mhManifest>[0],
  pattern: MarksPattern,
  fingerprint: (q: SourceQuestion) => string
): Candidate | null {
  const r = mhManifest(meta, pattern, fingerprint);
  if (!r.ok) {
    refused.push(`${id}: ${r.reason}`);
    return null;
  }
  return { exam, subjectName, subjects, manifest: r.manifest };
}

function cbseSources(): Candidate[] {
  const out: Candidate[] = [];
  for (const file of readdirSync(CBSE_DIR).filter((f) => /^\d{4}-\d+(?:-\d+-\d+)?\.questions\.json$/.test(f)).sort()) {
    const read = (f: string) => JSON.parse(readFileSync(join(CBSE_DIR, f), "utf8")) as SourcePaper;
    const id = file.replace(/\.questions\.json$/, "");
    const follower = CBSE_FOLLOWERS[id];
    // A follower transcription holds only its own questions; the leader supplies the rest.
    const src = follower ? withLeaderQuestions(read(file), read(`${follower.leader}.questions.json`), follower.map) : read(file);
    const known = CBSE_SUBJECTS[src.paper.split("/")[0]];
    if (!known) {
      refused.push(`${file}: no subject for paper code ${src.paper}`);
      continue;
    }
    const { exam, subject: subjectName } = known;
    if (EXAM && EXAM !== exam) continue;
    const r = cbseManifest(
      src,
      exam === "cbse-10"
        ? { subjectName: known.title ?? subjectName, totals: CBSE_10_PATTERNS, className: "CBSE Class 10" }
        : { subjectName }
    );
    if (!r.ok) refused.push(r.reason);
    else out.push({ exam, subjectName, subjects: [subjectName], manifest: r.manifest });
  }
  return out;
}

/** CBSE Class 10 English, Hindi A and Hindi B (scripts/cbse-10-lang). */
function cbseLangSources(): Candidate[] {
  const out: Candidate[] = [];
  for (const id of cbseLangIds()) {
    const paper = readCbseLang(id);
    const { subjectName } = CBSE_LANG[parseCbseLang(id).lang];
    const { rows } = cbseLangRecords(id, paper);
    const questions = paper.questions as unknown as SourceQuestion[];
    const r = langManifest(paper, `CBSE Class 10 ${subjectName}`, fingerprintsBy(questions, rows, id));
    if (!r.ok) refused.push(`${id}: ${r.reason}`);
    else out.push({ exam: "cbse-10", subjectName, subjects: [subjectName], manifest: r.manifest });
  }
  return out;
}

function hscSources(): Candidate[] {
  const out: Candidate[] = [];
  for (const paper of Object.values(hscPaper.PAPERS)) {
    const path = hscPaper.questionsJsonPath(paper.id);
    if (!existsSync(path)) continue; // a reconcile-only sitting with no transcription of its own
    const questions = withSetId(readQuestions(path));
    const { rows } = sscRecords(hscCatalogFor(paper.subject), questions as never);
    const month = paper.month.toLowerCase();
    const resolve = resolvedRows(paper.id);
    const byHash = fingerprintsBy(questions, rows, paper.id);
    const c = mh(
      "mh-hsc-12",
      paper.id,
      paper.subject,
      [paper.subject],
      {
        slug: `${slugify(paper.subject)}-${paper.year}-${month}`,
        groupSlug: `${paper.year}-${month}`,
        title: `Maharashtra HSC Class 12 ${paper.subject} ${paper.month} ${paper.year}`,
        year: paper.year,
        sitting: paper.month,
        paperCode: paper.paperCode && paper.paperCode !== "n/a" ? paper.paperCode : null,
        questions,
      },
      paper.subject === "Mathematics" ? MH_PATTERNS.hscMaths : MH_PATTERNS.hscPhysChem,
      (q) => (resolve[q.ref] ? `row:${resolve[q.ref]}` : byHash(q))
    );
    if (c) out.push(c);
  }
  for (const paper of Object.values(hscGeo.PAPERS)) {
    const questions = withSetId(readQuestions(hscGeo.questionsJsonPath(paper.id)));
    const { rows } = geoRecords(hscGeo.GEOGRAPHY_CATALOG, questions as never);
    const month = paper.month.toLowerCase();
    const c = mh(
      "mh-hsc-12",
      paper.id,
      "Geography",
      ["Geography"],
      {
        slug: `geography-${paper.year}-${month}`,
        groupSlug: `${paper.year}-${month}`,
        title: `Maharashtra HSC Class 12 Geography ${paper.month} ${paper.year}`,
        year: paper.year,
        sitting: paper.month,
        paperCode: null,
        questions,
      },
      MH_PATTERNS.hscGeography,
      fingerprintsBy(questions, rows, paper.id)
    );
    if (c) out.push(c);
  }
  // Languages and Computer Science (scripts/mh-hsc-12-lang): one paper per sitting.
  for (const paper of Object.values(hscLang.PAPERS)) {
    const path = hscLang.questionsJsonPath(paper.id);
    if (!existsSync(path)) continue;
    const questions = withSetId(readQuestions(path));
    const { rows } = sscRecords(hscLang.paperCatalogs(paper), questions as never);
    const c = mh(
      "mh-hsc-12",
      paper.id,
      paper.subjectName,
      [paper.subjectName],
      hscLang.paperMeta(paper, questions),
      MH_PATTERNS[hscLang.patternFor(paper)],
      fingerprintsBy(questions, rows, paper.id)
    );
    if (c) out.push(c);
  }
  return out;
}

function sscSources(): Candidate[] {
  const out: Candidate[] = [];
  for (const paper of Object.values(ssc.PAPERS)) {
    const path = ssc.questionsJsonPath(paper.id);
    if (!existsSync(path)) continue;
    const name = sscPatternFor(paper.id);
    if (!name) {
      refused.push(`${paper.id}: no marks pattern for this paper family`);
      continue;
    }
    const questions = withSetId(readQuestions(path));
    const subjects = paper.subjects ?? [paper.subjectName];
    const { rows } = sscRecords(ssc.paperCatalogs(paper), questions as never);
    const c = mh(
      "mh-ssc-10",
      paper.id,
      paper.subjectName,
      [...subjects, ...(paper.repeatsFrom ?? [])],
      {
        ...sscSittingSlugs(slugify(paper.subjectName), paper.id, paper.year),
        title: `Maharashtra SSC Class 10 ${subjects.join(" and ")} ${paper.month} ${paper.year}`,
        year: paper.year,
        sitting: paper.month,
        paperCode: paper.paperCode ?? null,
        questions,
      },
      MH_PATTERNS[name],
      fingerprintsBy(questions, rows, paper.id)
    );
    if (c) out.push(c);
  }
  return out;
}

/**
 * UP Board papers. The printed maximum and any "attempt any N parts" choice
 * come from data/attempt-rules.json (read off the papers); a paper absent from
 * it offers no choice and prints 70. Every UP paper prints 3 hours 15 minutes.
 */
function upSources(): Candidate[] {
  const out: Candidate[] = [];
  const rulesPath = join(UP_DIR, "attempt-rules.json");
  const rules = existsSync(rulesPath)
    ? (JSON.parse(readFileSync(rulesPath, "utf8")) as Record<string, { maxMarks: number; groups?: UpRules["groups"] }>)
    : {};
  for (const file of readdirSync(UP_DIR).filter((f) => /^\d{4}-\d{3}-[A-Z]{2}\.questions\.json$/.test(f)).sort()) {
    const id = file.replace(/\.questions\.json$/, "");
    const paper = JSON.parse(readFileSync(join(UP_DIR, file), "utf8")) as UpPaper;
    const subject = UP_SUBJECTS[paper.subject as UpSubjectKey];
    const exam = subject.cls === 10 ? "up-board-10" : "up-board-12";
    if (EXAM && EXAM !== exam) continue;
    const [code, series] = paper.paper.split("-");
    const r = upManifest(
      {
        slug: `${paper.year}-${code}-${series.toLowerCase()}`,
        groupSlug: `${paper.year}-${code}-${series.toLowerCase()}`,
        title: `${EXAMS[exam]} ${subject.subjectName} ${paper.year} (${code} ${series})`,
        year: paper.year,
        paperCode: `${code} (${series})`,
      },
      paper.questions.map((q) => ({
        ref: q.ref,
        questionNumber: q.questionNumber,
        section: q.section ?? "",
        marks: q.marks,
        alternativeTo: q.alternativeTo ?? null,
      })),
      upRows(paper, subject).map((row) => row.contentHash),
      { maxMarks: rules[id]?.maxMarks ?? 70, minutes: 195, groups: rules[id]?.groups ?? {} }
    );
    if (!r.ok) refused.push(r.reason);
    else out.push({ exam, subjectName: subject.subjectName, subjects: [subject.subjectName], manifest: r.manifest });
  }
  return out;
}

/**
 * Karnataka II PUC papers: marks on every row, OR alternatives named by ref,
 * and each subject's "Answer any N" blocks (scripts/kseab-puc/config.ts
 * rulesFor: PAPER_RULES, or that year's YEAR_RULES), which must reach the printed maximum or the paper is refused.
 */
function kaSources(): Candidate[] {
  const out: Candidate[] = [];
  for (const file of readdirSync(KA_DIR).filter((f) => /^\d{4}-\d{2}-EX\d\.questions\.json$/.test(f)).sort()) {
    const paper = JSON.parse(readFileSync(join(KA_DIR, file), "utf8")) as KaPaper;
    const subject = KA_SUBJECTS[paper.subject];
    const rules = kaRulesFor(paper.year, paper.subject);
    const [code, exam] = paper.paper.split("-EX");
    const ref = (n: number) => `Q${n}`;
    const blocks = rules.blocks.map(([first, last, attempt]) => ({
      refs: Array.from({ length: last - first + 1 }, (_, i) => ref(first + i)),
      attempt,
    }));
    const r = upManifest(
      {
        slug: `${paper.year}-${code}-exam-${exam}`,
        groupSlug: `${paper.year}-${code}-exam-${exam}`,
        title: `${EXAMS["karnataka-12"]} ${subject.subjectName} ${paper.year} (Exam ${exam})`,
        year: paper.year,
        paperCode: `Exam ${exam}`,
      },
      paper.questions.map((q) => ({
        ref: q.ref,
        questionNumber: q.questionNumber,
        section: q.section,
        marks: q.marks,
        alternativeTo: q.alternativeTo ?? null,
      })),
      kaRows(paper, subject).map((row) => row.contentHash),
      { maxMarks: rules.maxMarks, minutes: rules.minutes, blocks, sectionWord: "Part" }
    );
    if (!r.ok) refused.push(r.reason);
    else out.push({ exam: "karnataka-12", subjectName: subject.subjectName, subjects: [subject.subjectName], manifest: r.manifest });
  }
  return out;
}

/** Bihar Board Class 12 papers (scripts/bseb-inter): the lane's own biManifest. */
function biSources(): Candidate[] {
  const out: Candidate[] = [];
  for (const file of readdirSync(BI_DIR).filter((f) => /^\d{4}-\d{3}-[A-Z]\.questions\.json$/.test(f)).sort()) {
    const paper = JSON.parse(readFileSync(join(BI_DIR, file), "utf8")) as BiPaper;
    const subject = BI_SUBJECTS[paper.subject];
    const r = biManifest(paper);
    if (!r.ok) refused.push(r.reason);
    else out.push({ exam: "bihar-12", subjectName: subject.subjectName, subjects: [subject.subjectName], manifest: r.manifest });
  }
  return out;
}

/** Bihar Board Class 10 papers (scripts/bseb-matric): that lane's own biManifest. */
function bmSources(): Candidate[] {
  const out: Candidate[] = [];
  for (const file of readdirSync(BM_DIR).filter((f) => /^\d{4}-\d{3}-[A-Z]\.questions\.json$/.test(f)).sort()) {
    const paper = JSON.parse(readFileSync(join(BM_DIR, file), "utf8")) as BmPaper;
    const subject = BM_SUBJECTS[paper.subject];
    const r = bmManifest(paper);
    if (!r.ok) refused.push(r.reason);
    else out.push({ exam: "bihar-10", subjectName: subject.subjectName, subjects: [subject.subjectName], manifest: r.manifest });
  }
  return out;
}

/** MP Board Class 12 papers (scripts/mpbse-12): the lane's own mpManifest. */
function mpSources(): Candidate[] {
  const out: Candidate[] = [];
  for (const file of readdirSync(MP_DIR).filter((f) => /^\d{4}-[A-Z]?\d{3,6}-[A-Z]\.questions\.json$/.test(f)).sort()) {
    const paper = JSON.parse(readFileSync(join(MP_DIR, file), "utf8")) as MpPaper;
    const subject = MP_SUBJECTS[paper.subject];
    const r = mpManifest(paper);
    if (!r.ok) refused.push(r.reason);
    else out.push({ exam: "mp-12", subjectName: subject.subjectName, subjects: [subject.subjectName], manifest: r.manifest });
  }
  return out;
}

/** Rajasthan Board Class 12 papers (scripts/rbse-12): the lane's own rbseManifest. */
function rjSources(): Candidate[] {
  const out: Candidate[] = [];
  for (const file of readdirSync(RJ_DIR).filter((f) => /^\d{4}-SS\d+\.questions\.json$/.test(f)).sort()) {
    const paper = JSON.parse(readFileSync(join(RJ_DIR, file), "utf8")) as RbsePaper;
    const subject = RJ_SUBJECTS[paper.subject];
    const r = rbseManifest(paper);
    if (!r.ok) refused.push(r.reason);
    else out.push({ exam: "rajasthan-12", subjectName: subject.subjectName, subjects: [subject.subjectName], manifest: r.manifest });
  }
  return out;
}

/** Rajasthan Board Class 10 papers (scripts/rbse-10): that lane's own rbseManifest. */
function rj10Sources(): Candidate[] {
  const out: Candidate[] = [];
  for (const file of readdirSync(RJ10_DIR).filter((f) => /^\d{4}-S\d{2}\.questions\.json$/.test(f)).sort()) {
    const paper = JSON.parse(readFileSync(join(RJ10_DIR, file), "utf8")) as Rj10Paper;
    const subject = RJ10_SUBJECTS[paper.subject];
    const r = rj10Manifest(paper);
    if (!r.ok) refused.push(r.reason);
    else out.push({ exam: "rajasthan-10", subjectName: subject.subjectName, subjects: [subject.subjectName], manifest: r.manifest });
  }
  return out;
}

/** MP Board Class 10 papers (scripts/mpbse-10): that lane's own mpManifest. */
function mp10Sources(): Candidate[] {
  const out: Candidate[] = [];
  for (const file of readdirSync(MP10_DIR).filter((f) => /^\d{4}-[A-Z]?\d+-[A-Z]\.questions\.json$/.test(f)).sort()) {
    const paper = JSON.parse(readFileSync(join(MP10_DIR, file), "utf8")) as Mp10Paper;
    const subject = MP10_SUBJECTS[paper.subject];
    const r = mp10Manifest(paper);
    if (!r.ok) refused.push(r.reason);
    else out.push({ exam: "mp-10", subjectName: subject.subjectName, subjects: [subject.subjectName], manifest: r.manifest });
  }
  return out;
}

/** Karnataka SSLC papers (scripts/kseab-sslc): that lane's own kaManifest. */
function ka10Sources(): Candidate[] {
  const out: Candidate[] = [];
  for (const file of readdirSync(KA10_DIR).filter((f) => /^\d{4}-\d+[A-Z]-[A-Z]\.questions\.json$/.test(f)).sort()) {
    const paper = JSON.parse(readFileSync(join(KA10_DIR, file), "utf8")) as Ka10Paper;
    const subject = KA10_SUBJECTS[paper.subject];
    const r = ka10Manifest(paper);
    if (!r.ok) refused.push(r.reason);
    else out.push({ exam: "karnataka-10", subjectName: subject.subjectName, subjects: [subject.subjectName], manifest: r.manifest });
  }
  return out;
}

/** Tamil Nadu Board Class 12 papers (scripts/tn-12): the lane's own tnManifest. */
function tnSources(): Candidate[] {
  const out: Candidate[] = [];
  for (const file of readdirSync(TN_DIR).filter((f) => /^\d{4}-\d{4}\.questions\.json$/.test(f)).sort()) {
    const paper = JSON.parse(readFileSync(join(TN_DIR, file), "utf8")) as TnPaper;
    const subject = TN_SUBJECTS[paper.subject];
    const r = tnManifest(paper);
    if (!r.ok) refused.push(r.reason);
    else out.push({ exam: "tamil-nadu-12", subjectName: subject.subjectName, subjects: [subject.subjectName], manifest: r.manifest });
  }
  return out;
}

/** Telangana Board Class 12 papers (scripts/ts-12): the lane's own tsManifest. */
function tsSources(): Candidate[] {
  const out: Candidate[] = [];
  for (const file of readdirSync(TS_DIR).filter((f) => /^\d{4}-\d{4}\.questions\.json$/.test(f)).sort()) {
    const paper = JSON.parse(readFileSync(join(TS_DIR, file), "utf8")) as TsPaper;
    const kind = TS_KINDS[paper.kind];
    const r = tsManifest(paper);
    if (!r.ok) refused.push(r.reason);
    else out.push({ exam: "telangana-12", subjectName: kind.subjectName, subjects: [kind.subjectName], manifest: r.manifest });
  }
  return out;
}

/** Kerala Plus Two papers (scripts/dhse-12): the lane's own klManifest. */
function klSources(): Candidate[] {
  const out: Candidate[] = [];
  for (const file of readdirSync(KL_DIR).filter((f) => /^\d{4}-\d{3}\.questions\.json$/.test(f)).sort()) {
    const paper = JSON.parse(readFileSync(join(KL_DIR, file), "utf8")) as KlPaper;
    const subject = KL_SUBJECTS[paper.subject];
    const r = klManifest(paper);
    if (!r.ok) refused.push(r.reason);
    else out.push({ exam: "kerala-12", subjectName: subject.subjectName, subjects: [subject.subjectName], manifest: r.manifest });
  }
  return out;
}

/** ICSE Class 10 + ISC Class 12 papers (scripts/cisce-pyq): the lane's own cisceManifest. */
function cisceSources(exam: "icse-10" | "isc-12"): Candidate[] {
  const out: Candidate[] = [];
  for (const p of CISCE_PAPER_STEMS.filter((x) => x.exam === exam)) {
    const src = loadCisceSource(p.exam, p.stem);
    const r = cisceManifest(p.exam, src.paper, src.fingerprints);
    if (!r.ok) refused.push(r.reason);
    else out.push({ exam, subjectName: src.paper.subject, subjects: [src.paper.subject], manifest: r.manifest });
  }
  return out;
}

async function idsByHash(admin: SupabaseClient, examId: string, hashes: string[]): Promise<Map<string, { id: string; subjectId: string }>> {
  const out = new Map<string, { id: string; subjectId: string }>();
  // "row:<id>" is a reviewed resolve (see resolvedRows): look the row up by id,
  // under the same PUBLIC + exam rules as a fingerprint.
  const rowIds = [...new Set(hashes.filter((h) => h.startsWith("row:")).map((h) => h.slice(4)))];
  for (let i = 0; i < rowIds.length; i += 150) {
    const { data, error } = await admin
      .from("questions")
      .select("id, subject_id")
      .eq("exam_id", examId)
      .eq("visibility", "PUBLIC")
      .in("id", rowIds.slice(i, i + 150));
    if (error) throw new Error(`question lookup: ${error.message}`);
    for (const r of data ?? []) out.set(`row:${r.id}`, { id: r.id as string, subjectId: r.subject_id as string });
  }
  const unique = [...new Set(hashes.filter((h) => !h.startsWith("row:")))];
  // .in() puts the list in the URL: chunk at ~150, whatever the result size.
  for (let i = 0; i < unique.length; i += 150) {
    const { data, error } = await admin
      .from("questions")
      .select("id, content_hash, subject_id")
      .eq("exam_id", examId)
      .eq("visibility", "PUBLIC")
      .in("content_hash", unique.slice(i, i + 150));
    if (error) throw new Error(`question lookup: ${error.message}`);
    for (const r of data ?? []) out.set(r.content_hash as string, { id: r.id as string, subjectId: r.subject_id as string });
  }
  return out;
}

async function main() {
  const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
  const wanted = (exam: string) => !EXAM || EXAM === exam;
  const candidates = [
    ...(wanted("cbse-12") || wanted("cbse-10") ? cbseSources() : []),
    ...(wanted("cbse-10") ? cbseLangSources() : []),
    ...(wanted("mh-hsc-12") ? hscSources() : []),
    ...(wanted("mh-ssc-10") ? sscSources() : []),
    ...(wanted("up-board-10") || wanted("up-board-12") ? upSources() : []),
    ...(wanted("karnataka-12") ? kaSources() : []),
    ...(wanted("bihar-12") ? biSources() : []),
    ...(wanted("bihar-10") ? bmSources() : []),
    ...(wanted("mp-12") ? mpSources() : []),
    ...(wanted("rajasthan-12") ? rjSources() : []),
    ...(wanted("rajasthan-10") ? rj10Sources() : []),
    ...(wanted("mp-10") ? mp10Sources() : []),
    ...(wanted("karnataka-10") ? ka10Sources() : []),
    ...(wanted("tamil-nadu-12") ? tnSources() : []),
    ...(wanted("telangana-12") ? tsSources() : []),
    ...(wanted("kerala-12") ? klSources() : []),
    ...(wanted("icse-10") ? cisceSources("icse-10") : []),
    ...(wanted("isc-12") ? cisceSources("isc-12") : []),
  ].filter((c) => !ONLY || c.manifest.slug === ONLY || c.manifest.groupSlug === ONLY);

  const built: Built[] = [];
  const examIds = new Map<string, string>();
  const subjectIds = new Map<string, Map<string, string>>();
  for (const exam of new Set(candidates.map((c) => c.exam))) {
    const { data: e, error } = await admin.from("exams").select("id").eq("name", EXAMS[exam]).single();
    if (error || !e) throw new Error(`exam "${EXAMS[exam]}" not found`);
    examIds.set(exam, e.id as string);
    const { data: subs, error: subErr } = await admin.from("subjects").select("id, name").eq("exam_id", e.id);
    if (subErr) throw new Error(`subjects: ${subErr.message}`);
    subjectIds.set(exam, new Map((subs ?? []).map((s) => [s.name as string, s.id as string])));
  }
  for (const exam of examIds.keys()) {
    const mine = candidates.filter((c) => c.exam === exam);
    const found = await idsByHash(admin, examIds.get(exam)!, mine.flatMap((c) => c.manifest.items.map((i) => i.contentHash)));
    const subs = subjectIds.get(exam)!;
    for (const c of mine) {
      const allowed = new Set(c.subjects.map((s) => subs.get(s)).filter((x): x is string => !!x));
      if (!subs.has(c.subjectName)) {
        refused.push(`${c.manifest.slug}: no subject "${c.subjectName}" in ${EXAMS[exam]}`);
        continue;
      }
      const missing = c.manifest.items.filter((i) => !allowed.has(found.get(i.contentHash)?.subjectId ?? ""));
      if (missing.length) {
        refused.push(
          `${c.manifest.slug}: ${missing.length} question(s) not PUBLIC in ${c.subjects.join("/")} (${missing.map((m) => m.printedNumber).slice(0, 8).join(", ")})`
        );
        continue;
      }
      built.push({ ...c, questionIds: c.manifest.items.map((i) => found.get(i.contentHash)!.id) });
    }
  }

  for (const exam of examIds.keys()) {
    const mine = built.filter((b) => b.exam === exam);
    const bySubject = new Map<string, number>();
    for (const b of mine) bySubject.set(b.subjectName, (bySubject.get(b.subjectName) ?? 0) + 1);
    console.log(`${EXAMS[exam]}: ${mine.length} paper(s) in ${new Set(mine.map((b) => b.manifest.groupSlug + b.subjectName)).size} page(s) ready`);
    for (const [s, n] of [...bySubject].sort()) console.log(`  ${s}: ${n}`);
  }
  if (refused.length) {
    console.log(`\nrefused ${refused.length}:`);
    for (const r of refused) console.log(`  ${r}`);
  }

  if (!APPLY) {
    console.log(`\nDRY RUN: nothing written. Add --apply to write${PUBLISH ? "" : " (unpublished; --publish to publish)"}.`);
    return;
  }
  // A rebuild never takes a live paper down (src/lib/builders/keepLive.ts).
  const live = new Set<string>();
  for (const [, examId] of examIds) {
    const { data, error } = await admin.from("board_papers").select("slug").eq("exam_id", examId).eq("published", true);
    if (error) throw new Error(`live papers read failed: ${error.message}`);
    for (const r of data ?? []) live.add(`${examId}:${r.slug}`);
  }
  const keyOf = (b: (typeof built)[number]) => `${examIds.get(b.exam)}:${b.manifest.slug}`;
  const kept = keptLive(PUBLISH, live, built.map(keyOf));
  let items = 0;
  for (const b of built) {
    const m = b.manifest;
    const { data, error } = await admin.rpc("board_paper_replace", {
      p_paper: {
        examId: examIds.get(b.exam),
        subjectId: subjectIds.get(b.exam)!.get(b.subjectName),
        slug: m.slug,
        groupSlug: m.groupSlug,
        setNumber: m.setNumber,
        year: m.year,
        sitting: m.sitting,
        paperCode: m.paperCode,
        title: m.title,
        totalMarks: m.totalMarks,
        durationMinutes: m.durationMinutes,
        sections: m.sections,
        published: keepLive(PUBLISH, live, keyOf(b)),
      },
      p_items: m.items.map((it, i) => ({
        position: it.position,
        printedNumber: it.printedNumber,
        section: it.section,
        marks: it.marks,
        alternativeTo: it.alternativeTo,
        partOf: it.partOf,
        caseKey: it.caseKey,
        questionId: b.questionIds[i],
      })),
    });
    if (error) throw new Error(`${m.slug}: ${error.message}`);
    items += data as number;
  }
  console.log(`\nwrote ${built.length} paper(s), ${items} item(s), ${PUBLISH ? "PUBLISHED" : `unpublished, except ${kept.length} already live, kept live`}.`);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
