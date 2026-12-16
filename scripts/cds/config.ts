// Shared config for the CDS English PYQ ingestion pipeline.
//
// Source: scanned CDS English test booklets (image PDFs, no text layer) under
// SOURCE_ROOT. There are NO official answer keys, so answers are LLM-DERIVED
// during transcription and confidence-flagged; everything is committed PRIVATE
// pending a human spot-check before flipping PUBLIC.
//
// CDS English papers are 120 Q / 100 marks / 2 hrs / 1-3 negative. The paper is
// organised into ~13 SECTIONS, each opening with a "Directions:" block — but the
// section ORDER and SELECTION vary by year (2026 opens with word-pairs, 2017 with
// ordering-of-words, 2023 with word-classes, 2024 with antonyms). So every paper
// gets a SECTION-MAP pre-pass that records its sections in order; transcription is
// then assigned BY SECTION (never split — the Directions drive the task type, and
// a split silently flipped 5 answers in the 2026 trial). See README.md.
import { join } from "node:path";

// LWS Pune org + admin (same as the practice/JEE pipelines).
export const ORG_ID = "5d528776-1263-4d77-bc12-f2836fd6073f";
export const CREATED_BY = "28528215-c968-40bf-abac-acdc19cc306f";
export const EXAM_ID = "07700c16-a2e3-4101-9f25-4c7956dd4882"; // CDS
export const SUBJECT_NAME = "English";

export const SOURCE_ROOT = "C:\\Vilas\\PYQVault\\PYQs\\CDS\\English";
export const OUT = join(__dirname, "out"); // gitignored: rendered PNGs
export const DATA = join(__dirname, "data"); // committed: section-map + transcription + underlines

export type Paper = {
  id: string; // slug, used for data/<id>.* + source_file
  sourceFile: string; // questions.source_file + upload_jobs.filename (dedup/rollback key)
  pdf: string; // absolute path to the booklet PDF
  pyqYear: number;
  pyqNote: string; // e.g. "CDS (I) 2025 — English"
  /**
   * Absolute path to an OFFICIAL published answer key, where one exists. For the
   * first 19 papers there is none — their answers are LLM-derived, which is the
   * premise the whole pipeline was built on. `2026-2` is the first exception:
   * UPSC published a provisional key two days after the sitting.
   *
   * Read ONLY by parse-key.ts + score.ts, and only AFTER the derivation is
   * written and committed. Never by render.ts, commit.ts or preview.ts — a key
   * in scope during transcription or derivation destroys the one measurement
   * this paper can produce that the other 19 cannot.
   */
  answerKey?: string;
  /**
   * The booklet's Test Booklet Series, read off its own cover. Load-bearing
   * because an official key carries ONE PAGE PER SERIES and UPSC shuffles
   * question order between them, so the wrong page yields a well-formed,
   * entirely plausible, 100% wrong key. Required whenever answerKey is set.
   */
  series?: "A" | "B" | "C" | "D";
};

export const PAPERS: Record<string, Paper> = {
  // THE FIRST CDS ENGLISH PAPER WITH A PUBLISHED OFFICIAL KEY. Cover read
  // directly: "C.D.S. Examination (II), 2026", TEST BOOKLET ENGLISH, Series A,
  // T.B.C. BFVS-F-GNE, 120 items, 100 marks, two hours, one-third penalty.
  // The key is UPSC's provisional key of 2026-09-16 — four pages, one per
  // series. See the Paper type's `answerKey`/`series` docs for why both fields
  // exist and when they may be read.
  "2026-2": { id: "2026-2", sourceFile: "Eng_CDS_2026_2.pdf", pdf: join(SOURCE_ROOT, "Eng_CDS_2026_2.pdf"), pyqYear: 2026, pyqNote: "CDS (II) 2026 — English", answerKey: join(SOURCE_ROOT, "ProvAnsKey-English-CDSE-II-26-16092026.pdf"), series: "A" },
  "2026-1": { id: "2026-1", sourceFile: "Eng_CDS_2026_1.pdf", pdf: join(SOURCE_ROOT, "Eng_CDS_2026_1.pdf"), pyqYear: 2026, pyqNote: "CDS (I) 2026 — English" },
  "2025-1": { id: "2025-1", sourceFile: "Eng_CDS_2025_1.pdf", pdf: join(SOURCE_ROOT, "Eng_CDS_2025_1.pdf"), pyqYear: 2025, pyqNote: "CDS (I) 2025 — English" },
  "2025-2": { id: "2025-2", sourceFile: "Eng_CDS_2025_2.pdf", pdf: join(SOURCE_ROOT, "Eng_CDS_2025_2.pdf"), pyqYear: 2025, pyqNote: "CDS (II) 2025 — English" },
  "2024-1": { id: "2024-1", sourceFile: "Eng_CDS_2024_1.pdf", pdf: join(SOURCE_ROOT, "Eng_CDS_2024_1.pdf"), pyqYear: 2024, pyqNote: "CDS (I) 2024 — English" },
  "2024-2": { id: "2024-2", sourceFile: "Eng_CDS_2024_2.pdf", pdf: join(SOURCE_ROOT, "Eng_CDS_2024_2.pdf"), pyqYear: 2024, pyqNote: "CDS (II) 2024 — English" },
  "2023-1": { id: "2023-1", sourceFile: "Eng_CDS_2023_1.pdf", pdf: join(SOURCE_ROOT, "Eng_CDS_2023_1.pdf"), pyqYear: 2023, pyqNote: "CDS (I) 2023 — English" },
  "2023-2": { id: "2023-2", sourceFile: "Eng_CDS_2023_2.pdf", pdf: join(SOURCE_ROOT, "Eng_CDS_2023_2.pdf"), pyqYear: 2023, pyqNote: "CDS (II) 2023 — English" },
  "2022-1": { id: "2022-1", sourceFile: "Eng_CDS_2022_1.pdf", pdf: join(SOURCE_ROOT, "Eng_CDS_2022_1.pdf"), pyqYear: 2022, pyqNote: "CDS (I) 2022 — English" },
  "2022-2": { id: "2022-2", sourceFile: "Eng_CDS_2022_2.pdf", pdf: join(SOURCE_ROOT, "Eng_CDS_2022_2.pdf"), pyqYear: 2022, pyqNote: "CDS (II) 2022 — English" },
  "2021-1": { id: "2021-1", sourceFile: "Eng_CDS_2021_1.pdf", pdf: join(SOURCE_ROOT, "Eng_CDS_2021_1.pdf"), pyqYear: 2021, pyqNote: "CDS (I) 2021 — English" },
  "2021-2": { id: "2021-2", sourceFile: "Eng_CDS_2021_2.pdf", pdf: join(SOURCE_ROOT, "Eng_CDS_2021_2.pdf"), pyqYear: 2021, pyqNote: "CDS (II) 2021 — English" },
  "2020-1": { id: "2020-1", sourceFile: "Eng_CDS_2020_1.pdf", pdf: join(SOURCE_ROOT, "Eng_CDS_2020_1.pdf"), pyqYear: 2020, pyqNote: "CDS (I) 2020 — English" },
  "2020-2": { id: "2020-2", sourceFile: "Eng_CDS_2020_2.pdf", pdf: join(SOURCE_ROOT, "Eng_CDS_2020_2.pdf"), pyqYear: 2020, pyqNote: "CDS (II) 2020 — English" },
  "2019-1": { id: "2019-1", sourceFile: "Eng_CDS_2019_1.pdf", pdf: join(SOURCE_ROOT, "Eng_CDS_2019_1.pdf"), pyqYear: 2019, pyqNote: "CDS (I) 2019 — English" },
  "2019-2": { id: "2019-2", sourceFile: "Eng_CDS_2019_2.pdf", pdf: join(SOURCE_ROOT, "Eng_CDS_2019_2.pdf"), pyqYear: 2019, pyqNote: "CDS (II) 2019 — English" },
  "2018-1": { id: "2018-1", sourceFile: "Eng_CDS_2018_1.pdf", pdf: join(SOURCE_ROOT, "Eng_CDS_2018_1.pdf"), pyqYear: 2018, pyqNote: "CDS (I) 2018 — English" },
  "2018-2": { id: "2018-2", sourceFile: "Eng_CDS_2018_2.pdf", pdf: join(SOURCE_ROOT, "Eng_CDS_2018_2.pdf"), pyqYear: 2018, pyqNote: "CDS (II) 2018 — English" },
  "2017-1": { id: "2017-1", sourceFile: "Eng_CDS_2017_1.pdf", pdf: join(SOURCE_ROOT, "Eng_CDS_2017_1.pdf"), pyqYear: 2017, pyqNote: "CDS (I) 2017 — English" },
  "2017-2": { id: "2017-2", sourceFile: "Eng_CDS_2017_2.pdf", pdf: join(SOURCE_ROOT, "Eng_CDS_2017_2.pdf"), pyqYear: 2017, pyqNote: "CDS (II) 2017 — English" },
};

export function requirePaper(id: string | undefined): Paper {
  if (!id || !PAPERS[id]) throw new Error(`unknown paper "${id}". Known: ${Object.keys(PAPERS).join(", ")}`);
  return PAPERS[id];
}

// ── Section-type catalog (the durable CDS knowledge) ───────────────────────────
// Each CDS section maps onto the NDA-English taxonomy. `underline`/`inlineStimulus`/
// `passage`/`perQuestionSubtopic` flags drive how buildRecords assembles the row.
//  - underline 'single'  : one tested word, wrapped \(\underline{\text{w}}\) (from underlines.json[n])
//  - underline 'triple'  : homophone — the word in each of 3 numbered sentences (underlines.json[n] = {1,2,3})
//  - underline 'errorParts': the stem is the 3 labelled parts (= options A,B,C); each wrapped, options = parts + "No error"
//  - inlineStimulus true  : per-question stimulus (Match List / S1-S2) lives IN the stem (so content_hash is unique)
//  - passage true         : shared passage (RC / Cloze) lives in the SET context, rendered once
//  - perQuestionSubtopic  : the transcriber assigns the subtopic per question (Grammar blanks, Spotting Errors, RC)
export type SectionType = {
  chapter: string;
  subtopic: string; // default; overridden per-question when perQuestionSubtopic
  perQuestionSubtopic?: boolean;
  underline?: "single" | "triple" | "errorParts";
  inlineStimulus?: boolean;
  passage?: boolean;
};

export const SECTION_CATALOG: Record<string, SectionType> = {
  "word-pair-meaning":        { chapter: "Vocabulary", subtopic: "Word Definition" },
  "single-word-meaning":      { chapter: "Vocabulary", subtopic: "Word Definition" },
  "synonyms":                 { chapter: "Vocabulary", subtopic: "Synonyms", underline: "single" },
  "antonyms":                 { chapter: "Vocabulary", subtopic: "Antonyms", underline: "single" },
  "homophones":               { chapter: "Vocabulary", subtopic: "Confusable Word Pairs", underline: "triple" },
  // one word reused across 3 numbered sentences, "how many are used correctly" (homophone-format, single word)
  "word-usage-count":         { chapter: "Grammar", subtopic: "Correct Sentence Identification", underline: "triple" },
  // a word + four sentences as options; pick the one sentence using it correctly
  "word-usage-select":        { chapter: "Grammar", subtopic: "Correct Sentence Identification" },
  "match-list":               { chapter: "Vocabulary", subtopic: "Word Definition", inlineStimulus: true },
  "idioms":                   { chapter: "Idioms and Phrases", subtopic: "Idiom Meaning" },
  "paragraph-rearrangement":  { chapter: "Sentence Rearrangement", subtopic: "Paragraph Sequencing (S1–S6)", inlineStimulus: true },
  "sentence-part-rearrangement": { chapter: "Sentence Rearrangement", subtopic: "Sentence Part Rearrangement (PQRS)", inlineStimulus: true },
  "word-class":               { chapter: "Grammar", subtopic: "Parts of Speech", underline: "single" },
  "fill-blank-grammar":       { chapter: "Grammar", subtopic: "Preposition Usage", perQuestionSubtopic: true },
  "sentence-completion":      { chapter: "Grammar", subtopic: "Sentence Completion" },
  "voice-transformation":     { chapter: "Grammar", subtopic: "Active and Passive Voice" },
  // a word + two numbered candidate meanings + a code (1 only / 2 only / Both / Neither)
  "word-meaning-statements":  { chapter: "Vocabulary", subtopic: "Word Definition", inlineStimulus: true },
  // two numbered sentences testing confusable-pair USAGE + a code (1 only / 2 only / Both / Neither)
  "usage-statements":         { chapter: "Grammar", subtopic: "Correct Sentence Identification", inlineStimulus: true },
  // "Spelling Mistakes" — pick the correctly-spelt word from 4 options (spelling-confusion)
  "spelling-select":          { chapter: "Vocabulary", subtopic: "Confusable Word Pairs" },
  // "Transformation of Sentences" — combine/rewrite two sentences into one; pick the correct version
  "sentence-transformation":  { chapter: "Grammar", subtopic: "Correct Sentence Identification", inlineStimulus: true },
  // "Reported Speech" — convert direct↔indirect speech
  "reported-speech":          { chapter: "Grammar", subtopic: "Direct and Indirect Speech" },
  "discourse-markers":        { chapter: "Grammar", subtopic: "Discourse Markers and Connectors" },
  "sentence-relationship":    { chapter: "Reading Comprehension", subtopic: "Inferential Comprehension", inlineStimulus: true },
  "spotting-errors":          { chapter: "Spotting Errors", subtopic: "Mixed Error Detection", perQuestionSubtopic: true, underline: "errorParts" },
  "sentence-improvement":     { chapter: "Spotting Errors", subtopic: "Sentence Improvement", underline: "single" },
  "fill-blank-contextual":    { chapter: "Fill in the Blanks", subtopic: "Contextual Fill-in-Blank" },
  "cloze":                    { chapter: "Cloze Test", subtopic: "Word Selection in Passage", passage: true },
  "reading-comprehension":    { chapter: "Reading Comprehension", subtopic: "Literal Comprehension", perQuestionSubtopic: true, passage: true },
};

export const dataPath = (id: string, kind: string) => join(DATA, `${id}.${kind}.json`);
