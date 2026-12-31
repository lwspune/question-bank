/**
 * Build mock tests from the bank — "use PYQPs as is".
 *
 * A mock is exactly the PYQs of one sitting, reconstructed into an immutable
 * snapshot by the pure core (src/lib/mocks/reconstruct.ts) and upserted into
 * `mock_tests` keyed on the deterministic slugToUuid id (re-running is
 * idempotent). Content is NOT copied: the snapshot stores ordered question refs;
 * delivery renders live from `questions`.
 *
 * TWO WAYS A SITTING IS DISCOVERED, and the split is a property of the corpus:
 *   • YEAR × MONTH (NDA) — `pyq_month` distinguishes the two sittings of a year,
 *     so the sittings can be discovered from the bank itself. Driven by
 *     MOCK_BLUEPRINTS.
 *   • SOURCE_FILE (NEET, CDS, MHT-CET, MPSC) — the bank cannot tell two sittings of a
 *     year apart, so the sittings come from a registry. NEET's is hand-written
 *     (each sitting carries bespoke grace/override/length facts); CDS's is
 *     DERIVED from scripts/cds/config.ts (see cdsSittings.ts); MHT-CET's is BOTH
 *     (13 of 45 derived from scripts/mhtcet/config.ts, the rest hand-written
 *     because no config exists for them — see mhtcetSittings.ts).
 *     For MHT-CET `pyq_month` is not merely null but ACTIVELY MISLEADING: 17 of
 *     its 45 sittings share (2023, "May"), so the year+month loop would emit one
 *     slug for all 17 and silently overwrite 16 real papers.
 *   • SOURCE_FILE + ROW BLOCK (JEE) — a third rule, because for JEE not even
 *     source_file is a sitting: a 2025 file holds a whole DATE, 150 rows = two
 *     75-question shifts back to back. The sitting is a row RANGE within a file.
 * Both feed one shared loop (`buildFromSourceFiles`) and one shared writer
 * (`emitMock`) so a fix to the write path cannot land on one exam and miss the
 * other — the drift this repo has already paid for twice.
 *
 *   npx tsx scripts/mocks/build.ts                       # dry-run all papers
 *   npx tsx scripts/mocks/build.ts --apply               # upsert as status='draft'
 *   npx tsx scripts/mocks/build.ts --apply --publish     # ...and publish
 *   npx tsx scripts/mocks/build.ts --paper=gat --apply --publish
 *   npx tsx scripts/mocks/build.ts --paper=cds
 *   npx tsx scripts/mocks/build.ts --paper=mht-cet          # both CET papers
 *   npx tsx scripts/mocks/build.ts --paper=jee              # JEE Mains 2025+
 *   npx tsx scripts/mocks/build.ts --paper=ipmat-indore    # IPMAT Indore 2022-2026
 *   npx tsx scripts/mocks/build.ts --paper=imat            # IMAT ministry papers 2023+
 *   npx tsx scripts/mocks/build.ts --paper=uceed           # UCEED Part A 2019-2026 (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=gate            # GATE CS, both sets of 2024-2026 (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=iat             # IISER IAT, one per committed year (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=ugc-net         # UGC NET Paper 1, one per committed shift (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=jee-advanced    # JEE Advanced, one per committed paper (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=kcet            # KCET, one per committed subject paper (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=ap-eapcet       # AP EAPCET, one per committed shift, both streams (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=ts-eapcet       # TS EAPCET, one per committed shift, both streams (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=keam            # KEAM, one per committed shift, both streams (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=bitsat          # BITSAT, one per year 2022-2026 (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=cusat-cat       # CUSAT CAT, one per committed shift (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=isi             # ISI B.Stat & B.Math UGA, one per year (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=wbjee           # WBJEE, one per committed booklet (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=nest            # NEST, one per committed paper 2018-2026 (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=cuet-ug         # CUET UG, one per committed subject paper (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=rrb-ntpc        # RRB NTPC Graduate CBT 1, one per shift (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=rrb-ntpc-undergraduate   # RRB NTPC Undergraduate CBT 1, one per shift (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=capf            # UPSC CAPF (AC) Paper I, one per year (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=ras             # RPSC RAS Prelims, one per year (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=bpsc-aedo       # BPSC AEDO, one per booklet (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=ctet            # CTET: one Paper I mock per booklet, two per Paper II booklet (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=enem            # ENEM Day 2, one per committed year (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=milschool       # AISSEE + RMS CET, one per whole paper (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=homi-bhabha     # Homi Bhabha Std IX, one per whole paper (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=mh-scholarship  # MH Scholarship Class 4 + 7, one per published paper (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=clat            # CLAT UG, one per committed year (opt-in)
 *   npx tsx scripts/mocks/build.ts --paper=ailet           # AILET, one per whole paper (opt-in)
 *   npx tsx scripts/mocks/build.ts --only=2026-jan-21-s1    # one JEE shift
 *   npx tsx scripts/mocks/build.ts --only=2024-Sep --apply --publish
 *   npx tsx scripts/mocks/build.ts --only=cds-2026-i-english
 *   npx tsx scripts/mocks/build.ts --only=2023-may-03-s1    # one CET sitting
 *
 * NOTE ON --publish: the upsert writes `status` unconditionally, so re-running
 * an already-published family WITHOUT --publish demotes it to 'draft'. Re-run
 * shipped mocks with `--apply --publish`.
 *
 * Writes via the service-role client (bypasses RLS by design — same as the other
 * ingest scripts).
 */
import { join } from "node:path";
import { FLAWED_QUESTIONS } from "../../src/lib/mocks/flawed";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import {
  MOCK_BLUEPRINTS,
  NEET_PAPER,
  CDS_ENGLISH_PAPER,
  CDS_GK_PAPER,
  CDS_MATHS_PAPER,
  MHT_CET_MATHS_PAPER,
  MHT_CET_PHY_CHEM_PAPER,
  MHT_CET_BIOLOGY_PAPER,
  JEE_MAINS_PAPER,
  IPMAT_INDORE_PAPER,
  JIPMAT_PAPER,
  MPSC_GBC_PAPER,
  MPSC_GBC_LANG_PAPER,
  MPSC_GBC_200_PAPER,
  MPSC_SSP_GS1_PAPER,
  MPSC_SSP_CSAT_PAPER,
  MPSC_SSP_CSAT_2021_PAPER,
  MPSC_FSP_PAPER,
  MPSC_ASP_PAPER,
  MPSC_ASP_200_PAPER,
  UPSC_GS1_PAPER,
  UPSC_CSAT_PAPER,
  SSC_CGL_T1_PAPER,
  SSC_CHSL_T1_PAPER,
  SSC_CPO_P1_PAPER,
  SSC_CGL_T2_PAPER,
  SSC_CGL_T2_COMPUTER_PAPER,
  SSC_CGL_T2_QUANT_PAPER,
  spiPaperFor,
  IMAT_PAPER,
  uceedPaper,
  gatePaper,
  iatPaper,
  nestPaper,
  UGC_NET_PAPER_1,
  CUET_SUBJECT_NAMES,
  cuetPaper,
  kcetPaper,
  wbjeePaper,
  apEapcetPaper,
  eapcetPaper,
  keamPaper,
  BITSAT_PAPER,
  CUSAT_CAT_PAPER,
  ISI_UGA_PAPER,
  jeeAdvPaper,
  type CuetSubjectSlug,
  RRB_NTPC_CBT_1,
  RRB_NTPC_UG_CBT_1,
  CAPF_PAPER_1,
  RAS_PRELIMS,
  CTET_PAPER_1,
  CTET_PAPER_2_MATHS_SCIENCE,
  CTET_PAPER_2_SOCIAL_STUDIES,
  ENEM_DAY_2,
  clatPaper,
  ailetPaper,
  type MockPaperBlueprint,
} from "../../src/lib/mocks/blueprints";
import { answerKeyFromRow, type MockAnswerKey, type OptionLabel } from "../../src/lib/mocks/answers";
import {
  buildMockPaper,
  dedupeMergedRows,
  normalisePaperRows,
  neetMockSlug,
  neetMockTitle,
  mhtCetMockSlug,
  mhtCetMockTitle,
  jeeMockSlug,
  jeeMockTitle,
  type MockPaperSnapshot,
  type PaperFormat,
  type PaperQuestionRow,
} from "../../src/lib/mocks/reconstruct";
import {
  cdsEnglishSittings,
  cdsGkSittings,
  cdsMathsSittings,
} from "./cdsSittings";
import { deriveMhtCetSittings, mhtCetIncludeRows } from "./mhtcetSittings";
import { deriveJeeSittings, JEE_SHIFT_SIZE } from "./jeeSittings";
import { ipmatIndoreSittings, isGrace, jipmatSittings as deriveJipmatSittings } from "./ipmatSittings";
import { CSAT_MOCK_PAPERS, GBC_200_PAPERS, GBC_GS_PAPERS, GBC_LANGUAGE_PAPERS, MAINS_MOCK_PAPERS, deriveMpscSittings, gbcExamMockTitle, mpscMainsBlueprint, mpscMainsMockTitle, serviceMockTitle, sspCsatMockTitle, sspMockTitle } from "./mpscSittings";
import { ASP_PAPERS as MPSC_ASP_PAPERS, FSP_PAPERS as MPSC_FSP_PAPERS, PAPERS as MPSC_PAPERS, SSP_PAPERS as MPSC_SSP_PAPERS } from "../mpsc/config";
import { deriveMainsSittings, mainsBlueprint } from "./mpscMainsSittings";
import { PAPERS as MPSC_MAINS_PAPERS } from "../mpsc-mains/config";
import { deriveUpscSittings } from "./upscSittings";
import { PAPERS as UPSC_PAPERS } from "../upsc/config";
import { chslSittings, cpoSittings, sscSittings, sscT2Sittings, t2Rows, withHeld, type ChslSitting, type SscSitting } from "./sscSittings";
import { spiSittings } from "./spiSittings";
import { imatSittings } from "./imatSittings";
import { uceedSittings } from "./uceedSittings";
import { gateNoPenalty, gateSittings } from "./gateSittings";
import { iatSittings } from "./iatSittings";
import { ugcNetSittings } from "./ugcNetSittings";
import { cuetPrepare, cuetSittings } from "./cuetSittings";
import { jeeAdvSittings } from "./jeeAdvSittings";
import { kcetSittings } from "./kcetSittings";
import { wbjeeSittings } from "./wbjeeSittings";
import { nestSittings } from "./nestSittings";
import { apEapcetSittings, tsEapcetSittings } from "./apEapcetSittings";
import { keamSittings } from "./keamSittings";
import { bitsatSittings } from "./bitsatSittings";
import { cusatSittings, type CusatRepeat } from "./cusatSittings";
import { isiSittings } from "./isiSittings";
import { rrbNtpcSittings, rrbNtpcUgSittings } from "./rrbNtpcSittings";
import { capfSittings } from "./capfSittings";
import { rasSittings } from "./rasSittings";
import { aedoSittings } from "./aedoSittings";
import { ctetSittings } from "./ctetSittings";
import { enemSittings } from "./enemSittings";
import { milschoolSittings } from "./milschoolSittings";
import { homiBhabhaSittings } from "./homiBhabhaSittings";
import { mhScholarshipSittings } from "./mhScholarshipSittings";
import { CLAT_MOCK_YEARS, clatSittings } from "./clatSittings";
import { ailetSittings } from "./ailetSittings";
import { mockTestRow } from "../../src/lib/mocks/row";
import { SHIFTS as MHT_CET_BIO_SHIFTS } from "../mhtcet-bio/config";
import { bioSitting } from "../mhtcet-bio/lib";

function loadEnv() {
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
}

/** Run-wide accumulators threaded through every build path. */
type RunState = {
  apply: boolean;
  publish: boolean;
  only: string | undefined;
  built: { n: number };
  /** Papers deliberately not shipped because they cannot reconstruct whole. */
  held: { n: number };
  failures: string[];
};

/** Distinct bank subject names a paper's sections span. */
function paperSubjects(bp: MockPaperBlueprint): string[] {
  return [...new Set(bp.sections.flatMap((s) => s.subjects))];
}

/** Resolve the exam + the chapters (with their subject name) for a paper. */
async function resolvePaper(db: SupabaseClient, bp: MockPaperBlueprint) {
  const { data: exam, error: eErr } = await db
    .from("exams").select("id").eq("name", bp.examName).single();
  if (eErr || !exam) throw new Error(`${bp.examName} exam not found: ${eErr?.message}`);

  const names = paperSubjects(bp);
  const { data: subjects, error: sErr } = await db
    .from("subjects").select("id, name").eq("exam_id", exam.id).in("name", names);
  if (sErr) throw new Error(`subjects lookup: ${sErr.message}`);
  const subjectName = new Map<string, string>((subjects ?? []).map((s) => [s.id as string, s.name as string]));

  const { data: chapters, error: cErr } = await db
    .from("chapters").select("id, subject_id").in("subject_id", [...subjectName.keys()]);
  if (cErr) throw new Error(`chapters lookup: ${cErr.message}`);
  const chapterToSubject = new Map<string, string>();
  for (const c of chapters ?? []) {
    const sn = subjectName.get(c.subject_id as string);
    if (sn) chapterToSubject.set(c.id as string, sn);
  }
  return { examId: exam.id as string, chapterToSubject };
}

/** Distinct (year, month) sittings present in this paper's PUBLIC pyq corpus. */
async function discoverSittings(db: SupabaseClient, chapterIds: string[]) {
  const seen = new Map<string, { year: number; month: string | null }>();
  const PAGE = 1000;
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await db
      .from("questions")
      .select("pyq_year, pyq_month")
      .in("chapter_id", chapterIds)
      .eq("question_kind", "pyq")
      .eq("visibility", "PUBLIC")
      .not("pyq_year", "is", null)
      .range(from, from + PAGE - 1);
    if (error) throw new Error(`discover sittings: ${error.message}`);
    for (const r of data ?? []) {
      const year = r.pyq_year as number;
      const month = (r.pyq_month as string | null) ?? null;
      seen.set(`${year}-${month ?? ""}`, { year, month });
    }
    if (!data || data.length < PAGE) break;
  }
  return [...seen.values()].sort((a, b) => b.year - a.year || (a.month ?? "").localeCompare(b.month ?? ""));
}

// ── Shared fetch ────────────────────────────────────────────────────────────
// Every sitting is the same query — PUBLIC pyq rows of this paper's chapters,
// paged — differing only in HOW the sitting is pinned. One implementation takes
// that as a typed pin so the select list, the paging, and the option→answer
// mapping cannot drift apart between exams.

/** How a sitting is pinned within a paper's corpus. */
type SittingPin =
  | { by: "yearMonth"; year: number; month: string | null }
  | { by: "sourceFile"; sourceFiles: string[] }
  /**
   * A 75-row BLOCK within one source file — JEE, where a 2025 file holds a whole
   * DATE (150 rows = two shifts back to back) and `source_file` is therefore not
   * a sitting. `block` is 1-based; rows are taken by source_row range.
   */
  | { by: "sourceFileBlock"; sourceFile: string; block: number; blockSize: number };

function pinLabel(pin: SittingPin): string {
  if (pin.by === "sourceFile") return pin.sourceFiles.join(" + ");
  if (pin.by === "sourceFileBlock") return `${pin.sourceFile}#${pin.block}`;
  return `${pin.year}-${pin.month ?? "-"}`;
}

async function fetchPaperRows(
  db: SupabaseClient,
  chapterToSubject: Map<string, string>,
  pin: SittingPin
): Promise<PaperQuestionRow[]> {
  const chapterIds = [...chapterToSubject.keys()];
  const out: PaperQuestionRow[] = [];
  const PAGE = 1000;
  for (let from = 0; ; from += PAGE) {
    let q = db
      .from("questions")
      .select("id, source_row, question_number, chapter_id, source_file, question_format, numeric_answer, numeric_answer_max, options(label,is_correct)")
      .in("chapter_id", chapterIds)
      .eq("question_kind", "pyq")
      .eq("visibility", "PUBLIC");
    if (pin.by === "sourceFile") {
      q = q.in("source_file", pin.sourceFiles);
    } else if (pin.by === "sourceFileBlock") {
      // The block's source_row window, e.g. block 2 of 75 = rows 76..150.
      const lo = (pin.block - 1) * pin.blockSize + 1;
      q = q
        .eq("source_file", pin.sourceFile)
        .gte("source_row", lo)
        .lte("source_row", lo + pin.blockSize - 1);
    } else {
      q = q.eq("pyq_year", pin.year);
      q = pin.month === null ? q.is("pyq_month", null) : q.eq("pyq_month", pin.month);
    }
    const { data, error } = await q.range(from, from + PAGE - 1);
    if (error) throw new Error(`fetch rows ${pinLabel(pin)}: ${error.message}`);
    for (const r of data ?? []) {
      const opts = (r.options ?? []) as { label: string; is_correct: boolean }[];
      out.push({
        id: r.id as string,
        sourceRow: (r.source_row as number | null) ?? null,
        questionNumber: (r.question_number as string | null) ?? null,
        subjectName: chapterToSubject.get(r.chapter_id as string) ?? "?",
        sourceFile: (r.source_file as string | null) ?? undefined,
        format: paperFormat(r.question_format),
        answer: answerKeyFromRow({ ...r, options: opts }),
      });
    }
    if (!data || data.length < PAGE) break;
  }
  return out;
}

/** A row's question type as a paper section reads it (UCEED sections by type). */
function paperFormat(f: unknown): PaperFormat {
  return f === "numeric" || f === "msq" ? f : "mcq";
}

/** One sitting's rows, pinned by year + month (NDA). */
function fetchRowsByYearMonth(
  db: SupabaseClient,
  chapterToSubject: Map<string, string>,
  year: number,
  month: string | null
): Promise<PaperQuestionRow[]> {
  return fetchPaperRows(db, chapterToSubject, { by: "yearMonth", year, month });
}

/** One sitting's rows, pinned by source_file — several when the sitting is MERGED. */
function fetchRowsBySourceFile(
  db: SupabaseClient,
  chapterToSubject: Map<string, string>,
  sourceFiles: string[]
): Promise<PaperQuestionRow[]> {
  return fetchPaperRows(db, chapterToSubject, { by: "sourceFile", sourceFiles });
}

// ── Shared write ────────────────────────────────────────────────────────────

/**
 * Log the snapshot, upsert it when applying, and count it. The single writer for
 * every exam — the `mock_tests` column list lives here once.
 */
async function emitMock(
  db: SupabaseClient,
  examId: string,
  snap: MockPaperSnapshot,
  run: RunState
): Promise<void> {
  const graceCount = snap.questions.filter((q) => q.grace).length;
  console.log(
    `  ✓ ${snap.slug.padEnd(20)} ${snap.title}  ` +
      `(${snap.totalQuestions}q / ${snap.totalMarks}m${graceCount ? `, ${graceCount} grace` : ""})`
  );
  if (run.apply) {
    const { error } = await db.from("mock_tests").upsert(
      // Stated, not left to the column default (0088). Every paper THIS script
      // builds is a real sitting served whole; the practice and chapter-test
      // builders are separate paths and state their own type.
      mockTestRow(snap, {
        examId, source: "pyq", scope: "full",
        pyqYear: snap.pyqYear, pyqMonth: snap.pyqMonth,
        publish: run.publish, now: new Date(),
      }),
      { onConflict: "id" }
    );
    if (error) { run.failures.push(`${snap.slug}: upsert ${error.message}`); return; }
  }
  run.built.n++;
}

// ── source_file-keyed sittings (NEET + CDS) ─────────────────────────────────

/**
 * One sitting of a source_file-keyed exam. Everything genuinely bespoke to an
 * exam stays at its CALL SITE: `prepare` does per-sitting row surgery (NEET's
 * grace marking + include-overrides), and durationSecs / questionCount are
 * optional overrides only NEET needs.
 */
type SourceFileSitting = {
  /** Registry key — matched by `--only` alongside the slug. */
  key: string;
  sourceFile: string;
  /**
   * Take only this 1-based `blockSize`-row block of the file (JEE: a 2025 file
   * holds a whole DATE, two 75-question shifts back to back). Omitted everywhere
   * else, where a source_file IS the sitting.
   */
  block?: { index: number; size: number };
  /**
   * A SECOND source_file holding the same paper — a duplicate upload. The two
   * are typed independently, so content_hash deduped only the rows that matched
   * and the paper's questions are SPLIT across both labels: neither reconstructs
   * alone. Rows are normalised onto the paper's own numbering and collapsed to
   * one per position, preferring `sourceFile`. MHT-CET only (3 of its sittings).
   */
  mergeWith?: string;
  /**
   * FURTHER source_files that are part of the SAME sitting but hold DIFFERENT
   * questions — a fourth sitting rule, for IPMAT.
   *
   * Unlike `mergeWith` (two labels for ONE paper, deduped against each other),
   * these are genuinely distinct sections of one sitting: IPMAT Indore's paper
   * is published as three files, one per section, and a mock is the whole
   * sitting. So the rows are simply UNIONED — no normalising, no dedupe, which
   * is exactly what `mergeWith` must do and this must not.
   */
  extraFiles?: string[];
  year: number;
  slug: string;
  title: string;
  /** Override the blueprint duration (NEET's 200-q sittings). */
  durationSecs?: number;
  /** Expected full length — a soft advisory warning, NOT a contract. Omit where
   *  the blueprint declares a hard section count (CDS) — that already throws. */
  questionCount?: number;
  /** Per-sitting row surgery, applied after fetch and before reconstruction. */
  prepare?: (rows: PaperQuestionRow[]) => PaperQuestionRow[];
  /**
   * This paper is KNOWN not to reconstruct whole — the reason, e.g.
   * "48/50 — 2 questions withheld PRIVATE (flawed)". A mock is the real paper
   * or it is nothing, so a held paper is not shipped.
   *
   * It is an ASSERTION, not a mute. The build is still attempted, and a hold
   * whose paper NOW reconstructs is reported as a failure telling you to delete
   * the line — otherwise closing a corpus hole would silently leave the mock
   * un-shipped forever. Used by MHT-CET (30 of its 90 papers).
   */
  hold?: string;
};

async function buildFromSourceFiles(
  db: SupabaseClient,
  bp: MockPaperBlueprint,
  allSittings: SourceFileSitting[],
  run: RunState,
  /** Registry to name in a stale-hold failure — three exams share this loop. */
  registryFile = "the sitting registry"
) {
  const { examId, chapterToSubject } = await resolvePaper(db, bp);
  const only = run.only;
  // Match `--only` against either the registry key or the emitted slug: for NEET
  // the two are identical, for CDS the key is the config paper id ("2026-1").
  const sittings = allSittings.filter((s) => !only || s.key === only || s.slug === only);
  console.log(`\n${bp.paperLabel} — ${sittings.length} sitting(s)${only ? ` (filtered: ${only})` : ""}\n`);

  for (const s of sittings) {
    const files = s.mergeWith
      ? [s.sourceFile, s.mergeWith]
      : [s.sourceFile, ...(s.extraFiles ?? [])];
    let rows = s.block
      ? await fetchPaperRows(db, chapterToSubject, {
          by: "sourceFileBlock",
          sourceFile: s.sourceFile,
          block: s.block.index,
          blockSize: s.block.size,
        })
      : await fetchRowsBySourceFile(db, chapterToSubject, files);
    if (s.mergeWith) {
      const before = rows.length;
      // Normalise FIRST: the two labels can number the same question differently
      // (a .docx at 1..150 vs an .xlsx at 2..151), so collapsing on raw
      // source_row would pair the wrong questions and tie adjacent ones.
      rows = dedupeMergedRows(normalisePaperRows(rows), s.sourceFile);
      console.log(
        `  ⤢ ${s.key.padEnd(18)} merged ${files.length} labels: ${before} rows → ${rows.length} after dedupe`
      );
    }
    if (s.prepare) rows = s.prepare(rows);
    if (s.questionCount != null && rows.length !== s.questionCount) {
      console.log(`  ! ${s.key}: ${rows.length} rows vs expected ${s.questionCount} (shipping the PUBLIC subset)`);
    }

    let snap;
    try {
      snap = buildMockPaper(bp, rows, {
        year: s.year, month: null,
        slug: s.slug, title: s.title,
        durationSecs: s.durationSecs,
      });
    } catch (e) {
      // A KNOWN-short paper is a decision, not a breakage — but an unexplained
      // one is a real failure and must stay loud.
      if (s.hold) {
        console.log(`  ⊘ ${s.key.padEnd(18)} held — ${s.hold}`);
        run.held.n++;
        continue;
      }
      run.failures.push(`${s.key}: ${e instanceof Error ? e.message.split("\n").slice(0, 4).join(" | ") : String(e)}`);
      continue;
    }
    // The other half of the assertion: the corpus hole has been closed, so the
    // hold is stale. Refuse to ship rather than contradict the registry — that
    // is a human's call, and a silent emit would leave the stale line in place.
    if (s.hold) {
      run.failures.push(
        `${s.key} (${bp.code}): STALE HOLD — this paper now reconstructs whole ` +
          `(recorded as "${s.hold}"). Delete the hold in ${registryFile} and re-run.`
      );
      continue;
    }
    await emitMock(db, examId, snap, run);
  }
}

// ── NEET ────────────────────────────────────────────────────────────────────
// NEET is one combined paper with per-SITTING variance the NDA year+month loop
// can't express: pyq_month is null everywhere AND two sittings share a year
// (NEET 2024 + Re-NEET 2024), so sittings are keyed by source_file. Each carries
// its true length (180 vs 200), duration, the officially dropped/bonus GRACE
// question numbers (full marks to all, no valid key), and any include-OVERRIDE
// (a real paper question deduped out of its own sitting — referenced by id).
// Hand-written (unlike CDS's derived registry) because none of those facts is
// recorded anywhere else.
type NeetSitting = {
  key: string; // the mock slug (also the --only filter key)
  sourceFile: string;
  year: number;
  isRe: boolean;
  questionCount: number; // expected full length — a soft advisory, not a contract
  durationSecs: number;
  graceNumbers: number[];
  overrides: {
    questionNumber: number;
    questionId: string;
    subjectName: string;
    answer: "A" | "B" | "C" | "D";
  }[];
};

const NEET_SITTINGS: NeetSitting[] = [
  // 2021 Q5 was a verbatim cross-bank duplicate → deduped at insert (its content
  // survives as a Pariksha practice row). Reference that row at Physics slot 5 so
  // the 2021 mock is the complete 200-q paper.
  {
    key: "neet-2021", sourceFile: "NEET_UG_2021.pdf", year: 2021, isRe: false,
    questionCount: 200, durationSecs: 200 * 60, graceNumbers: [],
    overrides: [{ questionNumber: 5, questionId: "f63c56ed-96cc-4197-9cb4-b77710a897a0", subjectName: "Physics", answer: "D" }],
  },
  // Q93 + Q128 officially dropped by NTA (no valid option) → grace.
  {
    key: "neet-2022", sourceFile: "NEET_UG_2022.pdf", year: 2022, isRe: false,
    questionCount: 200, durationSecs: 200 * 60, graceNumbers: [93, 128], overrides: [],
  },
  // Q191 (inbreeding) — defective as printed: option A is not an advantage either,
  // so two options fit. Our call, not NTA's (owner policy 2026-10-29) → grace.
  { key: "neet-2023", sourceFile: "NEET_UG_2023.pdf", year: 2023, isRe: false, questionCount: 200, durationSecs: 200 * 60, graceNumbers: [191], overrides: [] },
  { key: "neet-2024", sourceFile: "NEET_UG_2024.pdf", year: 2024, isRe: false, questionCount: 200, durationSecs: 200 * 60, graceNumbers: [], overrides: [] },
  { key: "neet-2024-re", sourceFile: "RE_NEET_UG_2024.pdf", year: 2024, isRe: true, questionCount: 200, durationSecs: 200 * 60, graceNumbers: [], overrides: [] },
  { key: "neet-2025", sourceFile: "NEET_UG_2025.pdf", year: 2025, isRe: false, questionCount: 180, durationSecs: 180 * 60, graceNumbers: [], overrides: [] },
  // Q176 (cell membrane) — defective as printed: E (glycocalyx) is also true, and
  // no option lists A, B, D and E. Our call, not NTA's (owner policy 2026-10-29) → grace.
  { key: "neet-2026", sourceFile: "NEET_UG_2026.pdf", year: 2026, isRe: false, questionCount: 180, durationSecs: 180 * 60, graceNumbers: [176], overrides: [] },
  // Q26 (vernier) — NTA Bonus, computed value not among options → grace.
  { key: "neet-2026-re", sourceFile: "RE_NEET_UG_2026.pdf", year: 2026, isRe: true, questionCount: 180, durationSecs: 180 * 60, graceNumbers: [26], overrides: [] },
];

/** NEET sittings as the shared shape — grace + overrides ride in `prepare`. */
function neetSittings(): SourceFileSitting[] {
  return NEET_SITTINGS.map((s) => ({
    key: s.key,
    sourceFile: s.sourceFile,
    year: s.year,
    slug: neetMockSlug(s.year, s.isRe),
    title: neetMockTitle(s.year, s.isRe),
    durationSecs: s.durationSecs,
    questionCount: s.questionCount,
    prepare: (rows) => {
      // Mark officially dropped/bonus questions as grace (full marks to all).
      const grace = new Set(s.graceNumbers);
      const out = rows.map((r) => (grace.has(Number(r.questionNumber)) ? { ...r, grace: true } : r));
      // Inject include-overrides (a deduped real question referenced at its slot).
      for (const ov of s.overrides) {
        out.push({ id: ov.questionId, sourceRow: ov.questionNumber, questionNumber: String(ov.questionNumber), subjectName: ov.subjectName, answer: { kind: "mcq", label: ov.answer } });
      }
      return out;
    },
  }));
}

// ── CDS ─────────────────────────────────────────────────────────────────────
// THREE papers, one per bank subject: English, General Knowledge and Elementary
// Mathematics. All source_file-keyed for the same reason as NEET (pyq_month is
// NULL on every CDS row and the two sittings of a year share it), and all three
// registries are DERIVED from their own ingestion config — the source of record
// the pipeline stamps into source_file (see cdsSittings.ts).
//
// The three differ in ways that matter and are NOT interchangeable:
//
//   English  19 sittings (2017-I …), 120 q, ONE bank subject.
//   GK       19 sittings (2016-II …), 120 q, EIGHT bank subjects interleaved —
//            the blueprint's single section lists all eight, because the printed
//            booklet prints no subject heading and reproducing eight sections
//            would REORDER the paper into subject blocks no candidate ever sat.
//   Maths    20 sittings (2016-II …), 100 q, ONE bank subject, DIFFERENT marking
//            (+1 / −0.3333, since it is 100 items for 100 marks where the other
//            two are 120), and THREE HELD sittings.
//
// No `questionCount` advisory on any of them: each blueprint declares a HARD
// section count, so a short sitting already fails loudly in validatePaperRows —
// a soft warning first would just be noise ahead of the throw.
function cdsSittingsFor(
  derive: () => {
    key: string; sourceFile: string; year: number; slug: string; title: string;
    graceNumbers?: number[]; hold?: string;
  }[]
): SourceFileSitting[] {
  return derive().map((s) => ({
    key: s.key,
    sourceFile: s.sourceFile,
    year: s.year,
    slug: s.slug,
    title: s.title,
    // A question UPSC WITHDREW rides as grace — full marks whatever is chosen —
    // rather than being dropped from the paper. One GK sitting has one (Q84 of
    // CDS (II) 2026); everywhere else this hook is absent. Same row surgery NEET
    // does for NTA-dropped items, through the same `prepare` seam.
    ...(s.graceNumbers?.length
      ? {
          prepare: (rows: PaperQuestionRow[]) => {
            const grace = new Set(s.graceNumbers);
            return rows.map((r) => (grace.has(Number(r.questionNumber)) ? { ...r, grace: true } : r));
          },
        }
      : {}),
    ...(s.hold ? { hold: s.hold } : {}),
  }));
}

// ── MHT-CET ─────────────────────────────────────────────────────────────────
// TWO papers per sitting (Maths, and Physics+Chemistry), so one registry feeds
// buildFromSourceFiles twice. source_file-keyed because 17 of the 45 sittings
// share (2023, "May") — the year+month loop would collapse them onto one slug.
//
// `paper` is passed explicitly rather than sniffed from bp.code: NDA also uses
// the code "maths", and a mis-read there would silently attach the Maths holds
// to the Physics+Chemistry paper.
function mhtCetSittings(
  bp: MockPaperBlueprint,
  paper: "maths" | "phyChem"
): SourceFileSitting[] {
  return deriveMhtCetSittings().map((s) => ({
    key: s.key,
    sourceFile: s.sourceFile,
    // Forwarding this is load-bearing: drop it and the merge is INERT — the
    // sitting silently rebuilds from one label and fails its hard count, which
    // reads as a corpus gap rather than a plumbing bug.
    mergeWith: s.mergeWith,
    year: s.year,
    slug: mhtCetMockSlug(s.key, bp.code),
    title: mhtCetMockTitle(s.year, s.label, bp),
    hold: paper === "maths" ? s.hold?.maths : s.hold?.phyChem,
    // Rows deduped under another sitting, borrowed at their own slot.
    prepare: s.include?.[paper]?.length ? (rows) => [...rows, ...mhtCetIncludeRows(s, paper)] : undefined,
  }));
}

// MHT-CET Biology (PCB group): one 100-question paper per shift, from the
// scripts/mhtcet-bio lane. A shift short of 100 PUBLIC rows is held, with why.
const MHT_CET_BIO_HOLDS: Record<string, string> = {
  "2025-apr-09-s1": "Q93 held: no printed option is correct and the key gives none",
  "2026-apr-23-s2": "Q29 held: the gut transverse-section figure is not yet redrawn",
  "2026-apr-24-s2": "Q2 held: the monocot seed figure is not yet redrawn",
  "2026-apr-25-s2": "Q28 held: the larynx figure carries a watermark, not yet redrawn",
  "2026-apr-26-s1": "Q48 held (thyroid figure, watermark) and Q10 is the same row as another shift's",
};

function mhtCetBioSittings(): SourceFileSitting[] {
  return MHT_CET_BIO_SHIFTS.map((id) => {
    const s = bioSitting(id);
    return {
      key: id,
      sourceFile: s.sourceFile,
      year: s.year,
      slug: s.mockSlug,
      title: s.mockTitle,
      ...(MHT_CET_BIO_HOLDS[id] ? { hold: MHT_CET_BIO_HOLDS[id] } : {}),
    };
  });
}

/**
 * JEE Mains sittings, mapped onto the shared source_file loop.
 *
 * The one thing JEE adds is `block`: a 2025 source file holds a whole DATE — two
 * 75-question shifts back to back — so the sitting is a row RANGE within the
 * file, not the file. 2026 files are already one shift each and carry block 1.
 */
/**
 * IPMAT Indore sittings as the shared shape.
 *
 * Grace rides in `prepare`, as it does for NEET — but keyed by SECTION as well
 * as number, because IPMAT restarts numbering in every section and a bare
 * "Q7" would also grace SA Q7 and VA Q7.
 */
function ipmatSittings(): SourceFileSitting[] {
  return ipmatIndoreSittings().map((s) => ({
    key: s.key,
    sourceFile: s.sourceFile,
    extraFiles: s.extraFiles,
    year: s.year,
    slug: s.slug,
    title: s.title,
    questionCount: s.questionCount,
    prepare: (rows) =>
      rows.map((r) => (isGrace(s.grace, r.sourceFile, r.questionNumber) ? { ...r, grace: true } : r)),
  }));
}

/** JIPMAT sittings as the shared shape — Indore's plus the two holds. */
function jipmatSittings(): SourceFileSitting[] {
  return deriveJipmatSittings().map((s) => ({
    key: s.key,
    sourceFile: s.sourceFile,
    extraFiles: s.extraFiles,
    year: s.year,
    slug: s.slug,
    title: s.title,
    prepare: (rows) =>
      rows.map((r) => (isGrace(s.grace, r.sourceFile, r.questionNumber) ? { ...r, grace: true } : r)),
    ...(s.hold ? { hold: s.hold } : {}),
  }));
}

function jeeSittings(bp: MockPaperBlueprint): SourceFileSitting[] {
  const sittings = deriveJeeSittings();
  const inferred = sittings.filter((s) => s.shiftInferred && !s.hold).length;
  if (inferred > 0) {
    console.log(
      `\n  NOTE: ${inferred} sitting(s) carry an INFERRED shift number. The 2025 ` +
        `sources name no shift anywhere (their pyqNote is the bare date and the\n` +
        `        extracted pages carry only "Section - A" headers), so "Shift 1" is ` +
        `rows 1-75 by convention, not by evidence. See scripts/mocks/jeeSittings.ts.`
    );
  }
  return sittings.map((s) => ({
    key: s.key,
    sourceFile: s.sourceFile,
    block: { index: s.block, size: JEE_SHIFT_SIZE },
    year: s.year,
    slug: jeeMockSlug(s.key, bp.code),
    title: jeeMockTitle(s.year, s.label, bp),
    hold: s.hold,
  }));
}

/**
 * MPSC sittings as the shared shape. The official key's cancelled questions ride
 * as grace through `prepare`, as CDS's withdrawn items do; so do CSAT's
 * per-option marks (Decision Making) and its printed no-penalty questions.
 */
function mpscSittings(papers = MPSC_PAPERS, titleFor?: (y: number, note: string) => string): SourceFileSitting[] {
  return deriveMpscSittings(papers, undefined, titleFor).map((s) => ({
    key: s.key,
    sourceFile: s.sourceFile,
    year: s.year,
    slug: s.slug,
    title: s.title,
    ...(s.hold ? { hold: s.hold } : {}),
    prepare: (rows) => {
      const grace = new Set(s.graceNumbers);
      const noPenalty = new Set(s.noPenaltyNumbers ?? []);
      return rows.map((r) => {
        const n = Number(r.questionNumber);
        const optionMarks = s.optionMarks?.[n];
        return {
          ...r,
          ...(grace.has(n) ? { grace: true } : {}),
          ...(optionMarks ? { optionMarks } : {}),
          ...(noPenalty.has(n) ? { noPenalty: true } : {}),
        };
      });
    },
  }));
}

/**
 * MPSC Mains, one blueprint PER sitting (each exam row has its own slug, and the
 * scheme differs by era — scripts/mocks/mpscMainsSittings.ts). The final key's
 * cancelled (`#`) questions ride as grace.
 */
async function buildMpscMains(db: SupabaseClient, run: RunState) {
  for (const s of deriveMainsSittings(MPSC_MAINS_PAPERS)) {
    const grace = new Set(s.graceNumbers);
    await buildFromSourceFiles(
      db,
      mainsBlueprint(s.paper, s.exam),
      [{
        key: s.key,
        sourceFile: s.sourceFile,
        year: s.year,
        slug: s.slug,
        title: s.title,
        prepare: (rows) => rows.map((r) => (grace.has(Number(r.questionNumber)) ? { ...r, grace: true } : r)),
      }],
      run,
      "mpscMainsSittings.ts"
    );
  }
}

/**
 * SSC CGL Tier I: one mock per shift (sscSittings.ts). A repeat SSC re-asked word for
 * word has no row under this shift, so it comes back at its own slot by id; then every
 * flawed question, repeats included, rides as grace.
 */
function sscCglSittings(list: SscSitting[] = sscSittings()): SourceFileSitting[] {
  return list.map((s) => ({
    key: s.key,
    sourceFile: s.sourceFile,
    year: s.year,
    slug: s.slug,
    title: s.title,
    prepare: (rows) => {
      const out: PaperQuestionRow[] = [...rows];
      for (const ov of s.overrides) {
        out.push({ id: ov.questionId, sourceRow: ov.questionNumber, questionNumber: String(ov.questionNumber), subjectName: ov.subjectName, answer: { kind: "mcq", label: ov.answer } });
      }
      const grace = new Set(s.graceNumbers);
      return out.map((r) => (grace.has(Number(r.questionNumber)) ? { ...r, grace: true } : r));
    },
    ...(s.hold ? { hold: s.hold } : {}),
  }));
}

/**
 * SPI entrance examination: one mock per past paper (spiSittings.ts), each at the scheme its
 * own booklet prints (spiPaperFor: +1/-0.5 in 2022, +4/-1 from 2026). Every flawed question
 * rides as grace, since SPI publishes no key and each answer is our own derivation.
 */
async function buildSpi(db: SupabaseClient, run: RunState) {
  for (const s of spiSittings()) {
    const grace = new Set(s.graceNumbers);
    await buildFromSourceFiles(
      db,
      spiPaperFor(s.year),
      [{
        key: s.key,
        sourceFile: s.sourceFile,
        year: s.year,
        slug: s.slug,
        title: s.title,
        prepare: (rows) => {
          // A question re-asked from an earlier SPI paper has no row here; serve that row at its own slot.
          const out: PaperQuestionRow[] = [...rows];
          for (const ov of s.overrides) {
            out.push({ id: ov.questionId, sourceRow: ov.questionNumber, questionNumber: String(ov.questionNumber), subjectName: ov.subjectName, answer: { kind: "mcq", label: ov.answer } });
          }
          return out.map((r) => (grace.has(Number(r.questionNumber)) ? { ...r, grace: true } : r));
        },
      }],
      run,
      "spiSittings.ts"
    );
  }
}

/**
 * UCEED Part A, one blueprint per year (uceedPaper: the sections, marking and time changed
 * in 2020, 2022 and 2024). IIT Bombay's cancelled questions ride as grace; the flawed list
 * adds the rest (mockTestRow).
 */
/**
 * GATE CS, one mock per paper (both sets of 2024-2026), all on gatePaper. Each row of an MSQ
 * or NAT carries noPenalty (GATE marks down only a wrong MCQ); grace comes from flawed.json.
 */
async function buildGate(db: SupabaseClient, run: RunState) {
  await buildFromSourceFiles(
    db,
    gatePaper(),
    gateSittings().map((s) => ({ ...s, prepare: gateNoPenalty })),
    run,
    "gateSittings.ts"
  );
}

async function buildUceed(db: SupabaseClient, run: RunState) {
  for (const s of uceedSittings()) {
    const grace = new Set(s.graceNumbers);
    await buildFromSourceFiles(
      db,
      uceedPaper(s.year),
      [{
        key: s.key,
        sourceFile: s.sourceFile,
        year: s.year,
        slug: s.slug,
        title: s.title,
        prepare: (rows) => rows.map((r) => (grace.has(Number(r.questionNumber)) ? { ...r, grace: true } : r)),
      }],
      run,
      "uceedSittings.ts"
    );
  }
}

/**
 * IISER Aptitude Test, one mock per committed year (iatSittings.ts). Each year gets its own
 * section counts (iatPaper): a question IISER dropped from its final key shortens its section.
 */
async function buildIat(db: SupabaseClient, run: RunState) {
  for (const s of iatSittings()) {
    await buildFromSourceFiles(
      db,
      iatPaper(s.counts),
      [{ key: s.key, sourceFile: s.sourceFile, year: s.year, slug: s.slug, title: s.title }],
      run,
      "iatSittings.ts"
    );
  }
}

/** JEE Advanced, one mock per committed paper (jeeAdvSittings.ts), each on its own blueprint; grace from flawed.json. */
async function buildJeeAdv(db: SupabaseClient, run: RunState) {
  for (const s of jeeAdvSittings()) {
    const grace = new Set(s.graceRows);
    const prepare = (rows: PaperQuestionRow[]) => rows.map((r) => (r.sourceRow !== null && grace.has(r.sourceRow) ? { ...r, grace: true } : r));
    await buildFromSourceFiles(db, jeeAdvPaper(s.key), [{ ...s, prepare }], run, "jeeAdvSittings.ts");
  }
}

/** KCET, one mock per committed subject paper (kcetSittings.ts), on its subject's blueprint; grace from flawed.json. */
async function buildKcet(db: SupabaseClient, run: RunState) {
  for (const s of kcetSittings()) {
    await buildFromSourceFiles(db, kcetPaper(s.subject), [{ key: s.key, sourceFile: s.sourceFile, year: s.year, slug: s.slug, title: s.title }], run, "kcetSittings.ts");
  }
}

/** AP EAPCET, one mock per committed shift paper (apEapcetSittings.ts), on its stream's blueprint; grace from flawed.json. */
async function buildApEapcet(db: SupabaseClient, run: RunState) {
  for (const stream of ["engineering", "agriculture"] as const) {
    const sittings = apEapcetSittings().filter((s) => s.stream === stream);
    if (!sittings.length) continue;
    await buildFromSourceFiles(
      db,
      apEapcetPaper(stream),
      sittings.map((s) => ({ key: s.key, sourceFile: s.sourceFile, year: s.year, slug: s.slug, title: s.title })),
      run,
      "apEapcetSittings.ts",
    );
  }
}

/** KEAM, one mock per committed shift paper (keamSittings), on its stream's (and for B.Pharm its year's) blueprint; grace from flawed.json. */
const KEAM_FLAWED: ReadonlySet<string> = new Set(FLAWED_QUESTIONS.map((f) => f.id));

async function buildKeam(db: SupabaseClient, run: RunState) {
  for (const s of keamSittings()) {
    // CEE's cancelled questions are stored without a key; flawed.json names them, so they ride as grace.
    const prepare = (rows: PaperQuestionRow[]) => rows.map((r) => (KEAM_FLAWED.has(r.id) ? { ...r, grace: true } : r));
    await buildFromSourceFiles(db, keamPaper(s.stream, s.year), [{ key: s.key, sourceFile: s.sourceFile, year: s.year, slug: s.slug, title: s.title, prepare }], run, "keamSittings.ts (KEAM_MOCK_PAPERS)");
  }
}

/** Questions the bank stores under another paper of the exam, served at this paper's own number. */
const withRepeats = (repeats: readonly CusatRepeat[]) => (rows: PaperQuestionRow[]) => [
  ...rows,
  ...repeats.map((r) => ({ id: r.questionId, sourceRow: r.number, questionNumber: String(r.number), subjectName: r.subjectName, answer: { kind: "mcq" as const, label: r.answer } })),
];

/** BITSAT, one mock per year (bitsatSittings.ts); repeats and grace as CUSAT's. */
async function buildBitsat(db: SupabaseClient, run: RunState) {
  await buildFromSourceFiles(
    db,
    BITSAT_PAPER,
    bitsatSittings().map(({ repeats, ...s }) => ({ ...s, prepare: withRepeats(repeats) })),
    run,
    "bitsatSittings.ts (BITSAT_MOCK_YEARS)",
  );
}

/** CUSAT CAT, one mock per committed shift paper (cusatSittings.ts), repeats served at their own number; grace from flawed.json. */
async function buildCusat(db: SupabaseClient, run: RunState) {
  await buildFromSourceFiles(
    db,
    CUSAT_CAT_PAPER,
    cusatSittings().map((s) => ({
      key: s.key,
      sourceFile: s.sourceFile,
      year: s.year,
      slug: s.slug,
      title: s.title,
      // A question re-asked from an earlier shift is stored once; serve it here at its own number.
      prepare: withRepeats(s.repeats),
    })),
    run,
    "cusatSittings.ts (CUSAT_MOCK_PAPERS)",
  );
}

/** ISI B.Stat & B.Math UGA, one mock per year (isiSittings.ts), +4 / 0 / +1 blank; grace from flawed.json. */
async function buildIsi(db: SupabaseClient, run: RunState) {
  await buildFromSourceFiles(
    db,
    ISI_UGA_PAPER,
    isiSittings().map((s) => ({ key: s.key, sourceFile: s.sourceFile, year: s.year, slug: s.slug, title: s.title })),
    run,
    "isiSittings.ts (ISI_MOCK_YEARS)",
  );
}

/** TS EAPCET, one mock per committed shift paper (tsEapcetSittings), on its stream's blueprint; grace from flawed.json. */
async function buildTsEapcet(db: SupabaseClient, run: RunState) {
  for (const stream of ["engineering", "agriculture"] as const) {
    const sittings = tsEapcetSittings().filter((s) => s.stream === stream);
    if (!sittings.length) continue;
    await buildFromSourceFiles(
      db,
      eapcetPaper("ts", stream),
      sittings.map((s) => ({ key: s.key, sourceFile: s.sourceFile, year: s.year, slug: s.slug, title: s.title })),
      run,
      "apEapcetSittings.ts (TS_EAPCET_MOCK_PAPERS)",
    );
  }
}

/** WBJEE, one mock per committed booklet (wbjeeSittings.ts), on its booklet's blueprint; grace from the key's withdrawn questions and flawed.json. */
async function buildWbjee(db: SupabaseClient, run: RunState) {
  for (const s of wbjeeSittings()) {
    const grace = new Set(s.graceRows);
    const prepare = (rows: PaperQuestionRow[]) => rows.map((r) => (r.sourceRow !== null && grace.has(r.sourceRow) ? { ...r, grace: true } : r));
    await buildFromSourceFiles(db, wbjeePaper(s.kind), [{ key: s.key, sourceFile: s.sourceFile, year: s.year, slug: s.slug, title: s.title, prepare }], run, "wbjeeSittings.ts");
  }
}

/** NEST, one mock per committed paper (nestSittings.ts), each on its own printed sections; NEST's drops ride as grace, defects through flawed.json. */
async function buildNest(db: SupabaseClient, run: RunState) {
  for (const s of nestSittings()) {
    const grace = new Set(s.graceNumbers);
    const prepare = (rows: PaperQuestionRow[]) => rows.map((r) => (grace.has(Number(r.questionNumber)) ? { ...r, grace: true } : r));
    await buildFromSourceFiles(db, nestPaper(s.spec), [{ key: s.key, sourceFile: s.sourceFile, year: s.year, slug: s.slug, title: s.title, prepare }], run, "nestSittings.ts");
  }
}

/** CUET UG, one mock per committed subject paper (cuetSittings.ts), each on its subject's blueprint; grace from flawed.json. */
async function buildCuet(db: SupabaseClient, run: RunState) {
  for (const subject of Object.keys(CUET_SUBJECT_NAMES) as CuetSubjectSlug[]) {
    const sittings = cuetSittings().filter((s) => s.subject === subject);
    if (sittings.length === 0) continue;
    await buildFromSourceFiles(
      db,
      cuetPaper(subject),
      sittings.map((s) => ({ key: s.key, sourceFile: s.sourceFile, year: s.year, slug: s.slug, title: s.title, prepare: cuetPrepare(s.key) })),
      run,
      "cuetSittings.ts"
    );
  }
}

/** UGC NET Paper 1, one mock per committed shift (ugcNetSittings.ts); dropped / two-answer questions ride as grace. */
async function buildUgcNet(db: SupabaseClient, run: RunState) {
  await buildFromSourceFiles(
    db,
    UGC_NET_PAPER_1,
    ugcNetSittings().map((s) => ({ key: s.key, sourceFile: s.sourceFile, year: s.year, slug: s.slug, title: s.title })),
    run,
    "ugcNetSittings.ts"
  );
}

/** RRB NTPC Graduate CBT 1, one mock per committed shift (rrbNtpcSittings.ts); flawed questions ride as grace. */
async function buildRrbNtpc(db: SupabaseClient, run: RunState) {
  await buildFromSourceFiles(db, RRB_NTPC_CBT_1, rrbNtpcSittings(), run, "rrbNtpcSittings.ts");
}

/** RRB NTPC Undergraduate CBT 1, one mock per committed shift (rrbNtpcSittings.ts); flawed questions ride as grace. */
async function buildRrbNtpcUg(db: SupabaseClient, run: RunState) {
  await buildFromSourceFiles(db, RRB_NTPC_UG_CBT_1, rrbNtpcUgSittings(), run, "rrbNtpcSittings.ts");
}

/** UPSC CAPF (AC) Paper I, one mock per committed year (capfSittings.ts); dropped and defective questions ride as grace. */
async function buildCapf(db: SupabaseClient, run: RunState) {
  await buildFromSourceFiles(db, CAPF_PAPER_1, capfSittings(), run, "capfSittings.ts");
}

/** BPSC AEDO, one mock per committed booklet (aedoSittings.ts), grouped by paper; defective questions ride as grace. */
async function buildAedo(db: SupabaseClient, run: RunState) {
  const all = aedoSittings();
  for (const bp of [...new Set(all.map((s) => s.blueprint))]) {
    await buildFromSourceFiles(db, bp, all.filter((s) => s.blueprint === bp), run, "aedoSittings.ts");
  }
}

/** RPSC RAS Prelims, one mock per committed year (rasSittings.ts); RPSC-deleted questions ride as grace. */
async function buildRas(db: SupabaseClient, run: RunState) {
  await buildFromSourceFiles(db, RAS_PRELIMS, rasSittings(), run, "rasSittings.ts");
}

/** CTET, one Paper I mock per booklet and a Maths and Science + a Social Studies mock per Paper II booklet (ctetSittings.ts). */
async function buildCtet(db: SupabaseClient, run: RunState) {
  await buildFromSourceFiles(db, CTET_PAPER_1, ctetSittings("paper-1"), run, "ctetSittings.ts");
  await buildFromSourceFiles(db, CTET_PAPER_2_MATHS_SCIENCE, ctetSittings("maths-science"), run, "ctetSittings.ts");
  await buildFromSourceFiles(db, CTET_PAPER_2_SOCIAL_STUDIES, ctetSittings("social-studies"), run, "ctetSittings.ts");
}

/**
 * AISSEE and RMS CET, one mock per whole paper (milschoolSittings.ts). Each
 * paper has its own blueprint (AISSEE moved its sections between years), so the
 * shared loop runs once per sitting; a paper missing questions is held.
 */
async function buildMilschool(db: SupabaseClient, run: RunState) {
  for (const s of milschoolSittings()) {
    if (run.only && s.key !== run.only && s.slug !== run.only) continue;
    await buildFromSourceFiles(db, s.blueprint, [s], run, "milschoolSittings.ts");
  }
}

/** Homi Bhabha, one mock per whole published paper (homiBhabhaSittings.ts); a paper missing a question is held. */
async function buildHomiBhabha(db: SupabaseClient, run: RunState) {
  for (const s of homiBhabhaSittings()) {
    if (run.only && s.key !== run.only && s.slug !== run.only) continue;
    await buildFromSourceFiles(db, s.blueprint, [s], run, "homiBhabhaSittings.ts");
  }
}

/** MH Scholarship, one mock per published Class 4 / Class 7 paper (mhScholarshipSittings.ts). */
async function buildMhScholarship(db: SupabaseClient, run: RunState) {
  for (const s of mhScholarshipSittings()) {
    if (run.only && s.key !== run.only && s.slug !== run.only) continue;
    await buildFromSourceFiles(db, s.blueprint, [s], run, "mhScholarshipSittings.ts");
  }
}

/** ENEM Day 2, one mock per committed year (enemSittings.ts); cancelled and defective questions ride as grace. */
async function buildEnem(db: SupabaseClient, run: RunState) {
  await buildFromSourceFiles(db, ENEM_DAY_2, enemSittings(), run, "enemSittings.ts");
}

/** CLAT UG, one mock per committed year (clatSittings.ts) at that year's own section sizes; withdrawn questions ride as grace. */
async function buildClat(db: SupabaseClient, run: RunState) {
  for (const s of clatSittings(CLAT_MOCK_YEARS)) {
    await buildFromSourceFiles(
      db,
      clatPaper(s.counts),
      [{ key: s.key, sourceFile: s.sourceFile, year: s.year, slug: s.slug, title: s.title }],
      run,
      "clatSittings.ts"
    );
  }
}

/** AILET, one mock per whole paper (ailetSittings.ts) at that year's own sections and minutes; dropped questions ride as grace. */
async function buildAilet(db: SupabaseClient, run: RunState) {
  for (const s of ailetSittings()) {
    await buildFromSourceFiles(
      db,
      ailetPaper(s.counts),
      [{ key: s.key, sourceFile: s.sourceFile, year: s.year, slug: s.slug, title: s.title, durationSecs: s.minutes * 60 }],
      run,
      "ailetSittings.ts"
    );
  }
}

/** IMAT ministry papers (imatSittings.ts); a question that cannot be solved as printed rides as grace. */
function imatMockSittings(): SourceFileSitting[] {
  return imatSittings().map((s) => ({
    key: s.key,
    sourceFile: s.sourceFile,
    year: s.year,
    slug: s.slug,
    title: s.title,
    prepare: (rows) => {
      const grace = new Set(s.graceNumbers);
      return rows.map((r) => (grace.has(Number(r.questionNumber)) ? { ...r, grace: true } : r));
    },
  }));
}

/**
 * SSC CGL Tier II Paper 1 (sscSittings.ts): a five-module sitting gets two mocks, the ranked
 * Sections I and II and the qualifying Computer Knowledge module; a Quant-only sitting (CGL
 * 2019-2021) gets one. Every flawed question rides as grace. A
 * sitting with HELD questions gets its own blueprint counts (withHeld), so each sitting is
 * built against its own.
 */
async function buildSscT2(db: SupabaseClient, run: RunState): Promise<void> {
  for (const s of sscT2Sittings()) {
    const grace = new Set(s.graceNumbers);
    const asGrace = (rows: PaperQuestionRow[]) => rows.map((r) => (grace.has(Number(r.questionNumber)) ? { ...r, grace: true } : r));
    const base = { sourceFile: s.sourceFile, year: s.year };
    if (s.paper === "quant") {
      await buildFromSourceFiles(db, withHeld(SSC_CGL_T2_QUANT_PAPER, s.heldSubjects), [
        { ...base, key: s.key, slug: s.slug, title: s.title, prepare: asGrace },
      ], run, "sscSittings.ts");
      continue;
    }
    await buildFromSourceFiles(db, withHeld(SSC_CGL_T2_PAPER, s.heldSubjects), [
      { ...base, key: s.key, slug: s.slug, title: s.title, prepare: (rows) => asGrace(t2Rows(rows, "ranked")) },
    ], run, "sscSittings.ts");
    await buildFromSourceFiles(db, withHeld(SSC_CGL_T2_COMPUTER_PAPER, s.heldSubjects), [
      { ...base, key: `${s.key}-computer`, slug: s.computerSlug!, title: s.computerTitle!, prepare: (rows) => asGrace(t2Rows(rows, "computer")) },
    ], run, "sscSittings.ts");
  }
}

/**
 * SSC CHSL Tier I (sscSittings.ts chslSittings): one mock per shift. A question SSC printed
 * twice comes back at its own slot by id (repeats.json, as for CGL); every flawed question
 * rides as grace; a sitting with HELD questions is built against its own counts (withHeld).
 */
async function buildChsl(db: SupabaseClient, run: RunState): Promise<void> {
  await buildSectioned(db, SSC_CHSL_T1_PAPER, chslSittings(), run);
}

/** SSC CPO Paper I (sscSittings.ts cpoSittings): the same per-shift build as CHSL. */
async function buildCpo(db: SupabaseClient, run: RunState): Promise<void> {
  await buildSectioned(db, SSC_CPO_P1_PAPER, cpoSittings(), run);
}

async function buildSectioned(db: SupabaseClient, blueprint: MockPaperBlueprint, sittings: ChslSitting[], run: RunState): Promise<void> {
  for (const s of sittings) {
    const grace = new Set(s.graceNumbers);
    await buildFromSourceFiles(db, withHeld(blueprint, s.heldSubjects), [
      {
        key: s.key,
        sourceFile: s.sourceFile,
        year: s.year,
        slug: s.slug,
        title: s.title,
        prepare: (rows) => {
          const out: PaperQuestionRow[] = [...rows];
          for (const ov of s.overrides) {
            out.push({ id: ov.questionId, sourceRow: ov.questionNumber, questionNumber: String(ov.questionNumber), subjectName: ov.subjectName, answer: { kind: "mcq", label: ov.answer } });
          }
          return out.map((r) => (grace.has(Number(r.questionNumber)) ? { ...r, grace: true } : r));
        },
      },
    ], run, "sscSittings.ts");
  }
}

/** UPSC sittings for ONE of its two papers, withdrawn items as grace. */
function upscSittings(paper: 1 | 2): SourceFileSitting[] {
  return deriveUpscSittings(Object.values(UPSC_PAPERS))
    .filter((s) => s.paper === paper)
    .map((s) => ({
      key: s.key,
      sourceFile: s.sourceFile,
      year: s.year,
      slug: s.slug,
      title: s.title,
      prepare: (rows) => {
        const grace = new Set(s.graceNumbers);
        return rows.map((r) => (grace.has(Number(r.questionNumber)) ? { ...r, grace: true } : r));
      },
      ...(s.hold ? { hold: s.hold } : {}),
    }));
}

async function main() {
  const apply = process.argv.includes("--apply");
  const publish = process.argv.includes("--publish");
  const only = process.argv.find((a) => a.startsWith("--only="))?.split("=")[1];
  const paperFilter = process.argv.find((a) => a.startsWith("--paper="))?.split("=")[1];
  loadEnv();
  const db = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  );

  const NDA_CODES = new Set(["maths", "gat"]);
  const runNda = !paperFilter || NDA_CODES.has(paperFilter);
  const runNeet = !paperFilter || paperFilter === "neet";
  const runCds = !paperFilter || paperFilter === "cds";
  const runMhtCet = !paperFilter || paperFilter === "mht-cet";
  const runMhtCetBio = !paperFilter || paperFilter === "mht-cet" || paperFilter === "mht-cet-biology";
  const runJee = !paperFilter || paperFilter === "jee";
  const runIpmat = !paperFilter || paperFilter === "ipmat-indore";
  const runMpsc = !paperFilter || paperFilter === "mpsc";
  const runJipmat = !paperFilter || paperFilter === "jipmat";
  const runUpsc = !paperFilter || paperFilter === "upsc";
  const runSsc = !paperFilter || paperFilter === "ssc-cgl";
  const runSscT2 = !paperFilter || paperFilter === "ssc-cgl-tier-2";
  const runChsl = !paperFilter || paperFilter === "ssc-chsl";
  const runSpi = !paperFilter || paperFilter === "spi";
  const runImat = !paperFilter || paperFilter === "imat";
  // Opt-in ONLY: the Mains rows are PRIVATE until those exams go public, and the
  // builder reads PUBLIC rows, so a default run would report every one as a failure.
  const runMpscMains = paperFilter === "mpsc-mains";
  // Opt-in too until UCEED's multiple-select and range rows are PUBLIC (migration 0214).
  const runUceed = paperFilter === "uceed";
  const runGate = paperFilter === "gate";
  // Opt-in too: IAT rows are PRIVATE until the owner OKs them (scripts/iat/README.md).
  const runIat = paperFilter === "iat";
  // Opt-in: UGC NET rows are PRIVATE until the owner OKs them (scripts/ugc-net/README.md).
  const runUgcNet = paperFilter === "ugc-net";
  const runCuet = paperFilter === "cuet-ug";
  const runJeeAdv = paperFilter === "jee-advanced";
  const runKcet = paperFilter === "kcet";
  const runApEapcet = paperFilter === "ap-eapcet";
  const runTsEapcet = paperFilter === "ts-eapcet";
  const runKeam = paperFilter === "keam";
  const runCusat = paperFilter === "cusat-cat";
  const runBitsat = paperFilter === "bitsat";
  const runIsi = paperFilter === "isi";
  const runWbjee = paperFilter === "wbjee";
  // Opt-in: NEST (scripts/nest/README.md).
  const runNest = paperFilter === "nest";
  // Opt-in: CLAT rows are PRIVATE until the owner OKs them (scripts/clat/README.md).
  const runClat = paperFilter === "clat";
  // Opt-in: AILET (scripts/ailet/README.md).
  const runAilet = paperFilter === "ailet";
  // Opt-in: RRB NTPC (scripts/rrb-ntpc/README.md).
  const runRrbNtpc = paperFilter === "rrb-ntpc";
  const runRrbNtpcUg = paperFilter === "rrb-ntpc-undergraduate";
  // Opt-in: SSC CPO rows are PRIVATE until the owner OKs them (scripts/ssc-cgl/README.md).
  const runCpo = paperFilter === "ssc-cpo";
  // Opt-in: UPSC CAPF (AC) (scripts/capf/README.md).
  const runCapf = paperFilter === "capf";
  // Opt-in: RPSC RAS Prelims rows are PRIVATE until the owner OKs them (scripts/ras/README.md).
  const runRas = paperFilter === "ras";
  // Opt-in: BPSC AEDO (scripts/bpsc-aedo/README.md).
  const runAedo = paperFilter === "bpsc-aedo";
  // Opt-in: CTET (scripts/ctet/).
  const runCtet = paperFilter === "ctet";
  // Opt-in: ENEM rows are PRIVATE until the go-public step (scripts/enem/commit.ts).
  const runEnem = paperFilter === "enem";
  // Opt-in: AISSEE + RMS CET rows are PRIVATE until the go-public step (scripts/milschool/README.md).
  const runMilschool = paperFilter === "milschool";
  // Opt-in: Homi Bhabha (scripts/homi-bhabha/README.md).
  const runHomiBhabha = paperFilter === "homi-bhabha";
  // Opt-in: MH Scholarship (scripts/mh-scholarship/README.md).
  const runMhScholarship = paperFilter === "mh-scholarship";
  if (paperFilter && !runBitsat && !runRas && !runAedo && !runCtet && !runEnem && !runMilschool && !runHomiBhabha && !runMhScholarship && !runUceed && !runGate && !runIat && !runUgcNet && !runCuet && !runJeeAdv && !runKcet && !runApEapcet && !runTsEapcet && !runKeam && !runCusat && !runIsi && !runWbjee && !runNest && !runClat && !runAilet && !runRrbNtpc && !runRrbNtpcUg && !runCpo && !runCapf && !runNda && !runNeet && !runCds && !runMhtCet && !runMhtCetBio && !runJee && !runIpmat && !runMpsc && !runJipmat && !runUpsc && !runSsc && !runSscT2 && !runChsl && !runSpi && !runImat && !runMpscMains) {
    throw new Error(
      `no paper matches --paper=${paperFilter} (known: bitsat, maths, gat, neet, cds, mht-cet, mht-cet-biology, jee, ipmat-indore, jipmat, mpsc, upsc, ssc-cgl, ssc-cgl-tier-2, ssc-chsl, ssc-cpo, spi, imat, mpsc-mains, uceed, gate, iat, ugc-net, cuet-ug, jee-advanced, kcet, ap-eapcet, ts-eapcet, keam, cusat-cat, isi, wbjee, nest, clat, ailet, rrb-ntpc, rrb-ntpc-undergraduate, capf, ras, bpsc-aedo, ctet, enem, milschool, homi-bhabha, mh-scholarship)`
    );
  }

  const run: RunState = { apply, publish, only, built: { n: 0 }, held: { n: 0 }, failures: [] };

  const blueprints = runNda ? MOCK_BLUEPRINTS.filter((b) => !paperFilter || b.code === paperFilter) : [];
  for (const bp of blueprints) {
    const { examId, chapterToSubject } = await resolvePaper(db, bp);
    let sittings = await discoverSittings(db, [...chapterToSubject.keys()]);
    if (only) sittings = sittings.filter((s) => `${s.year}-${s.month ?? ""}` === only);
    console.log(`\n${bp.paperLabel} — ${sittings.length} sitting(s)${only ? ` (filtered: ${only})` : ""}\n`);

    for (const { year, month } of sittings) {
      const rows = await fetchRowsByYearMonth(db, chapterToSubject, year, month);
      // 2020 was a single combined NDA I+II sitting (COVID); the bank tags it Apr.
      const titleOverride =
        year === 2020 && month === "Apr"
          ? `NDA 2020 (Combined I & II) — ${bp.paperLabel}`
          : undefined;
      let snap;
      try {
        snap = buildMockPaper(bp, rows, { year, month, title: titleOverride });
      } catch (e) {
        run.failures.push(`${bp.code} ${year} ${month ?? "-"}: ${e instanceof Error ? e.message.split("\n")[0] : String(e)}`);
        continue;
      }
      await emitMock(db, examId, snap, run);
    }
  }

  if (runNeet) await buildFromSourceFiles(db, NEET_PAPER, neetSittings(), run);
  if (runCds) {
    await buildFromSourceFiles(db, CDS_ENGLISH_PAPER, cdsSittingsFor(cdsEnglishSittings), run);
    await buildFromSourceFiles(db, CDS_GK_PAPER, cdsSittingsFor(cdsGkSittings), run);
    await buildFromSourceFiles(db, CDS_MATHS_PAPER, cdsSittingsFor(cdsMathsSittings), run);
  }
  if (runMhtCetBio) {
    await buildFromSourceFiles(db, MHT_CET_BIOLOGY_PAPER, mhtCetBioSittings(), run, "scripts/mocks/build.ts (MHT_CET_BIO_HOLDS)");
  }
  if (runMhtCet) {
    await buildFromSourceFiles(db, MHT_CET_MATHS_PAPER, mhtCetSittings(MHT_CET_MATHS_PAPER, "maths"), run, "mhtcetSittings.ts");
    await buildFromSourceFiles(db, MHT_CET_PHY_CHEM_PAPER, mhtCetSittings(MHT_CET_PHY_CHEM_PAPER, "phyChem"), run, "mhtcetSittings.ts");
  }
  if (runJee) {
    await buildFromSourceFiles(db, JEE_MAINS_PAPER, jeeSittings(JEE_MAINS_PAPER), run, "jeeSittings.ts");
  }
  if (runIpmat) {
    await buildFromSourceFiles(db, IPMAT_INDORE_PAPER, ipmatSittings(), run, "ipmatSittings.ts");
  }
  if (runJipmat) {
    await buildFromSourceFiles(db, JIPMAT_PAPER, jipmatSittings(), run, "ipmatSittings.ts");
  }
  if (runUpsc) {
    await buildFromSourceFiles(db, UPSC_GS1_PAPER, upscSittings(1), run, "upscSittings.ts");
    await buildFromSourceFiles(db, UPSC_CSAT_PAPER, upscSittings(2), run, "upscSittings.ts");
  }
  if (runMpsc) {
    // The 2017 Group C booklets add a Marathi and an English section, and the 2015-2016
    // single-stage Group C papers are 200 questions in 2 hours: each its own blueprint.
    await buildFromSourceFiles(db, MPSC_GBC_PAPER, mpscSittings(GBC_GS_PAPERS), run, "mpscSittings.ts");
    await buildFromSourceFiles(db, MPSC_GBC_LANG_PAPER, mpscSittings(GBC_LANGUAGE_PAPERS), run, "mpscSittings.ts");
    await buildFromSourceFiles(db, MPSC_GBC_200_PAPER, mpscSittings(GBC_200_PAPERS, gbcExamMockTitle), run, "mpscSittings.ts");
    await buildFromSourceFiles(db, MPSC_SSP_GS1_PAPER, mpscSittings(MPSC_SSP_PAPERS, sspMockTitle), run, "mpscSittings.ts");
    // CSAT: covers from 2021 on cut a quarter for a wrong answer, every earlier one a third.
    const csat = (quarter: boolean) => CSAT_MOCK_PAPERS.filter((p) => (p.pyqYear >= 2021) === quarter);
    await buildFromSourceFiles(db, MPSC_SSP_CSAT_PAPER, mpscSittings(csat(false), sspCsatMockTitle), run, "mpscSittings.ts");
    await buildFromSourceFiles(db, MPSC_SSP_CSAT_2021_PAPER, mpscSittings(csat(true), sspCsatMockTitle), run, "mpscSittings.ts");
    // Forest + Agriculture: Agriculture 2011 and 2012 are 200-question papers, the rest 100.
    await buildFromSourceFiles(db, MPSC_FSP_PAPER, mpscSittings(MPSC_FSP_PAPERS, serviceMockTitle), run, "mpscSittings.ts");
    const asp = (long: boolean) => MPSC_ASP_PAPERS.filter((p) => (p.questions === 200) === long);
    await buildFromSourceFiles(db, MPSC_ASP_PAPER, mpscSittings(asp(false), serviceMockTitle), run, "mpscSittings.ts");
    await buildFromSourceFiles(db, MPSC_ASP_200_PAPER, mpscSittings(asp(true), serviceMockTitle), run, "mpscSittings.ts");
    // Group B Mains 2019-2023: one blueprint per paper, each on its own exam row.
    for (const p of MAINS_MOCK_PAPERS) {
      await buildFromSourceFiles(db, mpscMainsBlueprint(p), mpscSittings([p], mpscMainsMockTitle), run, "scripts/mpsc/config.ts (holdPrivate)");
    }
  }
  if (runSsc) {
    // A sitting with a HELD question is served without it, its section one short (withHeld).
    const all = sscSittings();
    await buildFromSourceFiles(db, SSC_CGL_T1_PAPER, sscCglSittings(all.filter((s) => !s.heldSubjects)), run, "sscSittings.ts");
    for (const s of all.filter((x) => x.heldSubjects)) {
      await buildFromSourceFiles(db, withHeld(SSC_CGL_T1_PAPER, s.heldSubjects!), sscCglSittings([s]), run, "sscSittings.ts");
    }
  }
  if (runSscT2) await buildSscT2(db, run);
  if (runChsl) await buildChsl(db, run);
  if (runCpo) await buildCpo(db, run);
  if (runSpi) await buildSpi(db, run);
  if (runImat) await buildFromSourceFiles(db, IMAT_PAPER, imatMockSittings(), run, "imatSittings.ts");
  if (runMpscMains) await buildMpscMains(db, run);
  if (runUceed) await buildUceed(db, run);
  if (runGate) await buildGate(db, run);
  if (runIat) await buildIat(db, run);
  if (runUgcNet) await buildUgcNet(db, run);
  if (runCuet) await buildCuet(db, run);
  if (runJeeAdv) await buildJeeAdv(db, run);
  if (runKcet) await buildKcet(db, run);
  if (runApEapcet) await buildApEapcet(db, run);
  if (runTsEapcet) await buildTsEapcet(db, run);
  if (runKeam) await buildKeam(db, run);
  if (runCusat) await buildCusat(db, run);
  if (runBitsat) await buildBitsat(db, run);
  if (runIsi) await buildIsi(db, run);
  if (runWbjee) await buildWbjee(db, run);
  if (runNest) await buildNest(db, run);
  if (runClat) await buildClat(db, run);
  if (runAilet) await buildAilet(db, run);
  if (runRrbNtpc) await buildRrbNtpc(db, run);
  if (runRrbNtpcUg) await buildRrbNtpcUg(db, run);
  if (runCapf) await buildCapf(db, run);
  if (runRas) await buildRas(db, run);
  if (runAedo) await buildAedo(db, run);
  if (runCtet) await buildCtet(db, run);
  if (runEnem) await buildEnem(db, run);
  if (runMilschool) await buildMilschool(db, run);
  if (runHomiBhabha) await buildHomiBhabha(db, run);
  if (runMhScholarship) await buildMhScholarship(db, run);

  console.log(`\n${apply ? "Upserted" : "Would build"} ${run.built.n} mock(s)${publish ? " (published)" : apply ? " (draft)" : ""}.`);
  if (run.held.n) console.log(`${run.held.n} paper(s) held — cannot reconstruct whole (see ⊘ lines above).`);
  if (run.failures.length) { console.log(`\n${run.failures.length} failure(s):`); run.failures.forEach((f) => console.log(`  ✗ ${f}`)); }
  if (!apply) console.log("\n(dry-run — re-run with --apply to write)");
}

main().catch((e) => { console.error(e); process.exit(1); });
