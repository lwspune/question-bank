/**
 * MPSC Group B & C combined preliminary papers — the paper registry.
 *
 * SOURCE: one merged scan, `Group B & C Pre Papers 2017 to 2024.pdf` (557 pages,
 * iLovePDF), holding 14 Set-A booklets of the "सामान्य क्षमता चाचणी" (General
 * Ability Test) — 100 questions, 100 marks, 1 hour, −¼ per wrong answer
 * (booklet instruction 7) — each followed by the Commission's FINAL answer key
 * (published after the objection round). Page numbers below are 1-based PDF
 * pages, located by the booklet cover's black banner and read from each key's
 * header.
 *
 * TWO TRAPS IN THE FILE:
 *  - The 2020 Group B key (pp.127-128) sits BEFORE its paper (pp.129-168),
 *    immediately after the 2019 key — so "the key follows the paper" is not a rule.
 *  - The 2019 Group C key (pp.362-363) has NO text layer; it is transcribed by
 *    hand into data/2019-c.keytokens.json rather than extracted.
 *
 * `pyqYear` is MPSC's EXAM-YEAR label, not the sitting date: the "2020" Group B
 * exam sat on 4 Sep 2021 and both "2024" exams in 2025. The sitting date is in
 * `pyqNote`, which is what a student recognises.
 *
 * `sourceFile` is a per-paper label, not the PDF name — all 14 papers share one
 * PDF, and `source_file` is the rollback + mock-sitting key, so it must name ONE
 * paper.
 */
import { join } from "node:path";
import { SUBJECT_CHAPTERS as MAINS_CHAPTERS } from "../mpsc-mains/lib";
import { KEY_DOUBT_NOTICES } from "./keyDoubtNotices";
import type { KeyFix } from "./lib";
import { notice } from "./notice";

export const SOURCE_PDF = "C:/Users/vilas/Downloads/Group B & C Pre Papers 2017 to 2024.pdf";
/**
 * The State Services (Rajyaseva) Prelims scan: 10 GS Paper I booklets, Set A,
 * 2013-2022, compiled by a coaching institute (THE ACHIEVERS MENTORSHIP header on
 * every page — never crop it into a figure). Its hand-drawn answer boxes are NOT
 * the key: each paper's key is the Commission's own FINAL key, a separate PDF
 * (mpscmaterial.com mirrors of the mpsc.gov.in files) in SSP_KEY_DIR.
 */
export const SSP_SOURCE_PDF = "C:/Users/vilas/Downloads/MPSC Rajyaseva PYQ by ACHIEVERS MENTORSHIP.pdf";
export const SSP_KEY_DIR = "C:/Users/vilas/Downloads/mpsc-ssp-final-keys";
/**
 * CSAT Paper II: each year's booklet and final key are their own PDFs from
 * mpscmaterial.com (paper-<year>.pdf, key-<year>.pdf). The 2017 booklet (X08,
 * 2 Apr 2017) came on 2026-12-08 (SSP_2017_P2.pdf); until then the 2018 booklet
 * had sat in paper-2017.pdf, and it is now paper-2018.pdf.
 */
export const SSP_CSAT_DIR = "C:/Users/vilas/Downloads/mpsc-ssp-csat";
/**
 * State Services 2023-2025, both papers: MPSC's booklets and keys as posted on
 * Google Drive by Physics Wallah (2026-11-03). paper-<gs|csat>-<year>.pdf and
 * key-<gs|csat>-<year>.pdf. The 2024 booklets are a candidate's used copies,
 * photographed (ticks and circles on options, an "@SPOTLESS_MPSC" mark, some
 * pages sideways): the marks are a cross-check at most, never the key. The 2025
 * papers shipped on MPSC's FIRST keys and moved to the FINAL keys on 2026-11-04
 * (MPSC_2026_DIR).
 */
export const SSP_2023_DIR = "C:/Users/vilas/Downloads/mpsc-ssp-2023-2025";
/**
 * MPSC's own files from mpsc.gov.in (2026-11-04): the 2026 sittings' booklets and
 * FINAL keys, and the FINAL keys of both 2025 State Services papers (published
 * 2 Jan 2026), which replaced the first keys those papers shipped on. The site's
 * file links only work through its own pages; see README "Sources".
 */
export const MPSC_2026_DIR = "C:/Users/vilas/Downloads/mpsc-2026";

/**
 * Group B & C prelims 2015-2017 (2026-12-07): MPSC's booklets and revised keys as
 * posted on mpscmaterial.com, `paper-<post>-<year>.pdf` / `key-<post>-<year>.pdf`.
 * The booklets are scans with the site's address in the bottom margin, outside
 * every question: never crop it into a figure.
 */
export const MPSC_2015_DIR = "C:/Users/vilas/Downloads/mpsc-2015-2017";

/**
 * The fixed chapter list for Group B & C papers added from 2026-12-07 (merge
 * refuses anything else). The first fourteen papers were transcribed with no list,
 * and the live bank picked up near-duplicates ("Local Self Government" beside
 * "Local Self-Government", "Maharashtra Economy" beside "Economy of Maharashtra",
 * "Awards and Honours" beside "Books, Awards and Persons"); this list keeps the
 * main live name of each and adds only what an older paper may need.
 */
export const GBC_CHAPTERS: Record<string, readonly string[]> = {
  History: [
    "Ancient India", "Medieval India", "Modern India: British Rule", "Socio-Religious Reform Movements",
    "Indian National Movement", "History of Maharashtra", "Post-Independence India", "Art and Culture", "World History",
  ],
  Geography: ["Physical Geography", "Geography of India", "Geography of Maharashtra", "World Geography", "Human Geography"],
  Polity: ["Indian Constitution", "Local Self-Government", "Centre-State Relations", "Maharashtra Administration", "Political Theory"],
  Economics: ["Indian Economy", "Economy of Maharashtra", "Government Schemes and Programmes", "Commerce and Accounts"],
  "General Science": ["Physics", "Chemistry", "Biology", "Health and Diseases", "Environment"],
  "Current Affairs": [
    "National Affairs", "International Affairs", "Maharashtra Affairs", "Books, Awards and Persons", "Sports",
    "Science, Technology and Space", "Defence and Security", "Economy in News", "Important Days", "Environment in News",
  ],
  "Reasoning and Aptitude": [
    "Logical Reasoning", "Arithmetic", "Quantitative Aptitude", "Data Interpretation", "Non-Verbal Reasoning", "Verbal Reasoning",
  ],
};

/** The 2017 Group C booklets: GS and aptitude plus a Marathi and an English section (the Mains lists). */
export const GBC_C_2017_CHAPTERS: Record<string, readonly string[]> = {
  ...GBC_CHAPTERS,
  Marathi: MAINS_CHAPTERS.Marathi as readonly string[],
  English: MAINS_CHAPTERS.English as readonly string[],
};

/**
 * The single-stage Group C papers of 2015-2016 (200 questions, 2 hours): the 2017
 * list, and for the Tax Assistant papers their Book-keeping and Accountancy section.
 */
export const GBC_C_200_CHAPTERS: Record<string, readonly string[]> = {
  ...GBC_C_2017_CHAPTERS,
  "Book-keeping and Accountancy": [
    "Basics of Accounting", "Journal and Ledger", "Subsidiary Books and Cash Book", "Bank Reconciliation",
    "Trial Balance and Errors", "Final Accounts", "Depreciation", "Bills of Exchange", "Partnership Accounts",
    "Company Accounts", "Accounts of Non-Profit Organisations", "Single Entry and Other Topics",
  ],
};
const FINAL_KEY_2025: Record<string, string> = {
  gs: `${MPSC_2026_DIR}/key-gs-2025-final.pdf`,
  csat: `${MPSC_2026_DIR}/key-csat-2025-final.pdf`,
};

/** The exams this pipeline writes to. Ids are printed by seed.ts --apply. */
export type ExamKey = "gbc" | "ssp" | "fsp" | "asp" | "gbm" | "psim" | "stim" | "asom" | "gcm";
export const EXAMS: Record<ExamKey, { name: string; id: string | null }> = {
  gbc: { name: "MPSC Group B & C Prelims", id: "583f914f-f323-42ed-ae7c-5e445ed796c3" },
  ssp: { name: "MPSC State Services Prelims", id: "a61ef55d-baf5-4e15-a4c2-2ac599519229" }, // seed.ts ssp --apply, 2026-09-27
  fsp: { name: "MPSC Forest Service Prelims", id: "646ced4c-5ec8-4896-b4f6-5bd141bb3926" }, // seed.ts fsp --apply, 2026-10-16
  asp: { name: "MPSC Agriculture Service Prelims", id: "2e99a09c-6422-4360-a33c-8e13aeb231ec" }, // seed.ts asp --apply, 2026-11-02
  // The Mains rows, created by scripts/mpsc-mains for the 2009-2018 language papers.
  // From 2019 this pipeline adds Paper 1 (joint) and Paper 2 (per post) to them (2026-12-16).
  gbm: { name: "MPSC Group B Combined Mains", id: "206efe90-c253-48e8-98c7-d23ab29835ea" },
  psim: { name: "MPSC PSI Mains", id: "ffbcdd97-4a7e-4dc9-9e13-591661060926" },
  stim: { name: "MPSC STI Mains", id: "c77247f1-1c0e-4106-aec8-759bd8675e78" },
  asom: { name: "MPSC ASO Mains", id: "a4f30948-9332-426d-b780-fcc5502e9707" },
  // Group C Mains, its own row: Paper 1 (Marathi & English) and, from 2023, the common Paper 2.
  gcm: { name: "MPSC Group C Combined Mains", id: "107c17d9-65fa-4c20-9dd0-8be9551d653a" },
};
/** Kept for the Group B & C callers that predate EXAMS. */
export const EXAM_NAME = EXAMS.gbc.name;
export const EXAM_ID = EXAMS.gbc.id!;

/** A paper's exam row id — refuses an exam seed.ts has not created yet. */
export function examIdFor(paper: Paper): string {
  const id = EXAMS[paper.exam].id;
  if (!id) throw new Error(`exam "${EXAMS[paper.exam].name}" has no id yet — run seed.ts --apply and paste it into EXAMS`);
  return id;
}
/** Founding tenant org + the superadmin who owns ingested content (same as every pipeline). */
export const ORG_ID = "5d528776-1263-4d77-bc12-f2836fd6073f";
export const CREATED_BY = "28528215-c968-40bf-abac-acdc19cc306f";

export type Group = "B" | "C" | "B+C";

export type Paper = {
  id: string;
  exam: ExamKey;
  /** Group B & C only. */
  group?: Group;
  /** The scan holding the booklet. */
  sourcePdf: string;
  /** The key's own PDF, when it is not inside `sourcePdf` (then `keyPages` are its pages). */
  keyPdf?: string;
  pyqYear: number;
  /** Sitting date, ISO. */
  date: string;
  /** Printed booklet code (series + number). */
  code: string;
  /** First and last PDF page of the booklet (cover included). */
  pages: [number, number];
  keyPages: [number, number];
  /** Questions in the booklet; absent means QUESTIONS_PER_PAPER. */
  questions?: number;
  /** The fixed subject -> chapter list merge.ts holds this paper to (absent: none). */
  chapters?: Record<string, readonly string[]>;
  /** Key has no text layer — tokens are hand-transcribed. */
  keyImageOnly?: boolean;
  /**
   * The key on file is the Commission's FIRST (provisional) key — its header
   * invites objections — not the final one. Every answer is checked against the
   * transcriber's own (boxes.json) before commit.
   */
  provisionalKey?: boolean;
  /**
   * Questions left out of the bank on purpose, number -> why. merge.ts and
   * commit.ts expect every OTHER number; a paper with an omission is never a
   * whole-paper mock.
   */
  omitted?: Record<number, string>;
  /**
   * Questions whose MPSC key the owner judged doubtful (2026-11-02): the key is
   * KEPT, this notice heads the solution in both languages, and the mock awards
   * the question to every candidate (scripts/mocks/mpscSittings.ts).
   */
  notices?: Record<number, { en: string; mr: string }>;
  /**
   * Final keys the owner ruled wrong with the answer certain (2026-12-16, the
   * defective-question policy's case 2): the corrected letter is stored, the
   * notice heads the solution, and the question is NOT graced (lib.ts applyKeyFixes).
   */
  keyFixes?: Record<number, KeyFix>;
  /**
   * Questions flip-public.ts leaves PRIVATE, with the reason (owner 2026-12-16):
   * a figure the scan itself has lost, so the question cannot be answered as shown.
   */
  holdPrivate?: Record<number, string>;
  /** Marks per question where the year rule (up to 2019: 1, later: 2) does not hold. Mains only. */
  marksPerQuestion?: 1 | 2;
  /**
   * Questions MPSC's final key exempts from negative marking beyond the
   * decision-making ones. CSAT 2015 only: sets B and C printed the five
   * decision-making questions in another set's place, so MPSC waived the penalty
   * on the fifteen questions that moved, in every set (key-2015.pdf p.3). For
   * the mock's marking; not used by the bank.
   */
  noPenalty?: number[];
  /** The booklet's set (संच), whose column of the 4-set key applies. Absent: A. */
  bookletSet?: "A" | "B" | "C" | "D";
  pyqNote: string;
  sourceFile: string;
};

const paper = (
  id: string,
  group: Group,
  pyqYear: number,
  date: string,
  code: string,
  pages: [number, number],
  keyPages: [number, number],
  label: string,
  extra: Partial<Paper> = {}
): Paper => ({
  id,
  exam: "gbc",
  group,
  sourcePdf: SOURCE_PDF,
  pyqYear,
  date,
  code,
  pages,
  keyPages,
  pyqNote: label,
  sourceFile: `MPSC-${id}-${code}`,
  ...extra,
});

/**
 * The 2015-2017 papers' doubtful keys and defective questions (owner, 2026-12-07:
 * notice + grace, MPSC's key kept, as for Forest and Agriculture on 2026-11-02).
 */
const MPSC_2015_NOTICES: Record<string, Record<number, { en: string; mr: string }>> = {
  "2015-aso": {
    62: notice(
      "As printed the question says rural and urban families, but the Employment Guarantee Act 2005 (MGNREGA) guarantees work to rural households only. MPSC's key gives option B, the Act read as if the question said rural.",
      "प्रश्नात ग्रामीण व शहरी कुटुंबे असे छापले आहे, परंतु रोजगार हमी कायदा 2005 (मनरेगा) फक्त ग्रामीण कुटुंबांनाच रोजगाराची हमी देतो. आयोगाच्या उत्तरतालिकेत पर्याय B, हा कायदा, दिला आहे; प्रश्न ग्रामीण कुटुंबांविषयी आहे असे समजून."
    ),
    72: notice(
      "MPSC's key gives option B, that the series combination consumes more power. Across the same voltage V, two equal resistances R in series draw V²/2R and in parallel 2V²/R, so the series combination consumes less power, option C.",
      "आयोगाच्या उत्तरतालिकेत पर्याय B, सरळ जोडणीत जास्त पॉवर खर्च होईल, बरोबर दिला आहे. समान V विद्युत दाबाला दोन समान रोधक R सरळ जोडणीत V²/2R तर समांतर जोडणीत 2V²/R पॉवर खर्च करतात, म्हणून सरळ जोडणीत कमी पॉवर खर्च होते, म्हणजे पर्याय C."
    ),
  },
  "2016-sti": {
    90: notice(
      "The examples contradict each other: in 'birdhouse' the two codes come in reverse order, while 'bluebird' and 'bluebell' keep the order of the words. MPSC's key, option B, follows the order of 'bluebird' and 'bluebell'; the order of 'birdhouse' gives option A.",
      "दिलेली उदाहरणे परस्परविरोधी आहेत: 'birdhouse' मध्ये दोन सांकेतिक भाग उलट क्रमाने येतात, तर 'bluebird' व 'bluebell' मध्ये शब्दांच्या क्रमानेच येतात. आयोगाचे उत्तर, पर्याय B, 'bluebird' व 'bluebell' चा क्रम पाळते; 'birdhouse' चा क्रम पर्याय A देतो."
    ),
    96: notice(
      "MPSC's key gives option 2. The folded quarter shows a tall, narrow rectangle against the centre fold; folding never turns a shape through 90 degrees, so the horizontal bars of option 2 cannot give it. Option 4 folds onto the quarter shown exactly.",
      "आयोगाच्या उत्तरतालिकेत पर्याय 2 बरोबर दिला आहे. घडी घातलेल्या भागात मधल्या घडीला लागून उभा, अरुंद आयत दिसतो; घडी घातल्याने आकृती 90 अंशांनी फिरत नाही, म्हणून पर्याय 2 मधील आडव्या पट्ट्यांपासून तो मिळत नाही. पर्याय 4 ची घडी घातल्यास दाखवलेली आकृती तंतोतंत मिळते."
    ),
  },
  "2015-c-clerk": {
    128: notice(
      "No option is correct. A watch that gains 15 seconds an hour shows 104 hours from Tuesday 10:00 am to Saturday 6:00 pm while only 104 × 240/241 ≈ 103.57 hours pass, so it is about 26 minutes fast and the true time is about 5:34 pm. MPSC's key, option 3 (6:26 pm), adds the 26 minutes instead of taking them away.",
      "एकही पर्याय बरोबर नाही. तासाला 15 सेकंद पुढे पळणारे घड्याळ मंगळवारी सकाळी 10·00 ते शनिवारी संध्याकाळी 6·00 असे 104 तास दाखवते, तेव्हा प्रत्यक्षात फक्त 104 × 240/241 ≈ 103.57 तास झालेले असतात; म्हणजे घड्याळ सुमारे 26 मिनिटे पुढे आहे आणि प्रत्यक्ष वेळ सुमारे संध्याकाळी 5·34 आहे. आयोगाच्या उत्तरतालिकेतील पर्याय 3 (6·26 pm) ही 26 मिनिटे वजा करण्याऐवजी मिळवते."
    ),
    165: notice(
      "No option is correct. If each student got as many notebooks as 20% of the students present, then n × n/5 = 125, so n = 25 students and each got 5 notebooks. MPSC's key, option 2 (25), is the number of students, not the notebooks each one got.",
      "एकही पर्याय बरोबर नाही. प्रत्येकाला उपस्थित विद्यार्थी संख्येच्या 20% एवढ्या वह्या मिळाल्या, तर n × n/5 = 125, म्हणून n = 25 विद्यार्थी आणि प्रत्येकाला 5 वह्या मिळाल्या. आयोगाच्या उत्तरतालिकेतील पर्याय 2 (25) ही विद्यार्थ्यांची संख्या आहे, प्रत्येकाला मिळालेल्या वह्यांची नाही."
    ),
  },
  "2015-c-ta": {
    50: notice(
      "MPSC's key gives option 3, but as printed it asks the listener to use their own bike, so it is not a request to borrow it. Option 1, 'I shall be grateful if you allow me to use your bike for five minutes', is the polite request.",
      "आयोगाच्या उत्तरतालिकेत पर्याय 3 बरोबर दिला आहे, परंतु छापल्याप्रमाणे तो ऐकणाऱ्यालाच स्वतःची दुचाकी वापरायला सांगतो, म्हणून ती दुचाकी मागण्याची विनंती नाही. पर्याय 1, 'I shall be grateful if you allow me to use your bike for five minutes', ही नम्र विनंती आहे."
    ),
  },
  "2017-c-clerk": {
    32: notice(
      "MPSC's key gives option 3 (a-ii, b-iv, c-iii, d-i). 'Give off' means emit and 'give out' means distribute, so the matching is a-ii, b-iv, c-i, d-iii, option 2.",
      "आयोगाच्या उत्तरतालिकेत पर्याय 3 (a-ii, b-iv, c-iii, d-i) बरोबर दिला आहे. 'Give off' म्हणजे emit (बाहेर सोडणे) आणि 'give out' म्हणजे distribute (वाटणे), म्हणून योग्य जोड्या a-ii, b-iv, c-i, d-iii, म्हणजे पर्याय 2."
    ),
  },
  "2017-c-ta": {
    40: notice(
      "MPSC's key gives option 2, 'Solution'. Turbid means cloudy or thick with sediment; 'Solution' is not a synonym, and the nearest option is 'Thick', option 3.",
      "आयोगाच्या उत्तरतालिकेत पर्याय 2, 'Solution', बरोबर दिला आहे. Turbid म्हणजे गढूळ, घट्ट; 'Solution' हा समानार्थी शब्द नाही, आणि सर्वात जवळचा पर्याय 'Thick', म्हणजे पर्याय 3."
    ),
  },
};

export const PAPERS: Paper[] = [
  paper("2017-b", "B", 2017, "2017-07-16", "NO9", [1, 32], [33, 34], "Group B · 16 Jul 2017"),
  paper("2018-b", "B", 2018, "2018-05-13", "H11", [35, 82], [83, 84], "Group B · 13 May 2018"),
  paper("2019-b", "B", 2019, "2019-03-24", "V12", [85, 124], [125, 126], "Group B · 24 Mar 2019"),
  paper("2020-b", "B", 2020, "2021-09-04", "A14", [129, 168], [127, 128], "Group B · 4 Sep 2021"),
  paper("2021-b", "B", 2021, "2022-02-26", "U14", [169, 208], [209, 210], "Group B · 26 Feb 2022"),
  paper("2022-b", "B", 2022, "2022-10-08", "A16", [211, 250], [251, 252], "Group B · 8 Oct 2022"),
  paper("2017-c", "C", 2017, "2017-05-28", "B09", [253, 288], [289, 290], "Group C (Excise SI) · 28 May 2017"),
  paper("2018-c", "C", 2018, "2018-06-10", "J11", [292, 323], [324, 325], "Group C · 10 Jun 2018"),
  paper("2019-c", "C", 2019, "2019-06-16", "Y12", [326, 361], [362, 363], "Group C · 16 Jun 2019", {
    keyImageOnly: true,
  }),
  paper("2021-c", "C", 2021, "2022-04-03", "Y14", [364, 395], [396, 397], "Group C · 3 Apr 2022"),
  paper("2022-c", "C", 2022, "2022-11-05", "F16", [398, 429], [430, 431], "Group C · 5 Nov 2022"),
  paper("2023-bc", "B+C", 2023, "2023-04-30", "J17", [432, 471], [472, 473], "Group B & C · 30 Apr 2023"),
  paper("2024-b", "B", 2024, "2025-02-02", "H19", [474, 513], [514, 515], "Group B · 2 Feb 2025"),
  paper("2024-c", "C", 2024, "2025-06-01", "R19", [516, 555], [556, 557], "Group C · 1 Jun 2025"),
  // From mpsc.gov.in (2026-11-04): each booklet and final key its own file in MPSC_2026_DIR.
  ...([
    ["2025-b", "B", 2025, "2026-01-04", "M21", "gb-2025", "Group B · 4 Jan 2026"],
    ["2025-c", "C", 2025, "2026-01-11", "P21", "gc-2025", "Group C · 11 Jan 2026"],
    ["2026-b", "B", 2026, "2026-06-14", "H25", "gb-2026", "Group B · 14 Jun 2026"],
  ] as const).map(([id, group, year, date, code, file, label]) =>
    paper(id, group, year, date, code, [1, 40], [1, 2], label, {
      sourcePdf: `${MPSC_2026_DIR}/paper-${file}.pdf`,
      keyPdf: `${MPSC_2026_DIR}/key-${file}.pdf`,
      bookletSet: "A",
    })
  ),
  // From mpscmaterial.com (2026-12-07): the post-wise prelims before the combined
  // exam, and the 2017 Group C papers that sat apart from 2017-c. Each booklet and
  // MPSC's revised (final) key its own file in MPSC_2015_DIR, all Set A, +1/-1/4.
  ...([
    ["2015-aso", "B", 2015, "2015-07-05", "B06", "aso-2015", 44, "Group B (Assistant) · 5 Jul 2015"],
    ["2015-sti", "B", 2015, "2016-06-19", "T07", "sti-2015", 48, "Group B (STI) · 19 Jun 2016"],
    ["2016-aso", "B", 2016, "2016-07-31", "V07", "aso-2016", 48, "Group B (ASO) · 31 Jul 2016"],
    ["2016-sti", "B", 2016, "2017-01-29", "U08", "sti-2016", 48, "Group B (STI) · 29 Jan 2017"],
    ["2016-psi", "B", 2016, "2017-03-12", "V08", "psi-2016", 44, "Group B (PSI) · 12 Mar 2017"],
    ["2017-c-clerk", "C", 2017, "2017-06-11", "G09", "clerk-2017", 16, "Group C (Clerk-Typist) · 11 Jun 2017"],
    ["2017-c-ta", "C", 2017, "2017-08-20", "U09", "ta-2017", 16, "Group C (Tax Assistant) · 20 Aug 2017"],
  ] as const).map(([id, group, year, date, code, file, pages, label]) =>
    paper(id, group, year, date, code, [1, pages], [1, 2], label, {
      sourcePdf: `${MPSC_2015_DIR}/paper-${file}.pdf`,
      keyPdf: `${MPSC_2015_DIR}/key-${file}.pdf`,
      bookletSet: "A",
      // The 2017 Group C booklets add a Marathi section (Marathi only) and an
      // English section (English only) to GS and aptitude printed in Marathi only.
      chapters: group === "C" ? GBC_C_2017_CHAPTERS : GBC_CHAPTERS,
      ...(MPSC_2015_NOTICES[id] ? { notices: MPSC_2015_NOTICES[id] } : {}),
    })
  ),
  // The single-stage Group C papers (2026-12-08): 200 questions, 400 marks, 2 hours,
  // -1/4 of a question's marks per wrong answer (cover clause 7), each with MPSC's
  // revised key (4 pages). Clerk-Typist prints GS in Marathi only; the Tax Assistant
  // papers print GS in both languages and add Book-keeping and Accountancy.
  ...([
    ["2015-c-clerk", 2015, "2015-10-11", "R06", "clerk-2015", 44, "Group C (Clerk-Typist) · 11 Oct 2015"],
    ["2015-c-ta", 2015, "2015-06-07", "Z05", "ta-2015", 72, "Group C (Tax Assistant) · 7 Jun 2015"],
    ["2016-c-ta", 2016, "2016-08-28", "A08", "ta-2016", 64, "Group C (Tax Assistant) · 28 Aug 2016"],
  ] as const).map(([id, year, date, code, file, pages, label]) =>
    paper(id, "C", year, date, code, [1, pages], [1, 4], label, {
      sourcePdf: `${MPSC_2015_DIR}/paper-${file}.pdf`,
      keyPdf: `${MPSC_2015_DIR}/key-${file}.pdf`,
      bookletSet: "A",
      questions: 200,
      chapters: GBC_C_200_CHAPTERS,
      ...(MPSC_2015_NOTICES[id] ? { notices: MPSC_2015_NOTICES[id] } : {}),
    })
  ),
];

/**
 * The ONLY subject/chapter pairs a State Services Prelims transcription may use
 * (merge.ts refuses anything else). Fixed up front so ten papers transcribed
 * over many sessions land on one taxonomy. Subjects mirror seed.ts SUBJECTS.ssp.
 */
export const SSP_CHAPTERS: Record<string, readonly string[]> = {
  History: [
    "Ancient India", "Medieval India", "Modern India: British Rule", "Socio-Religious Reform Movements",
    "Indian National Movement", "History of Maharashtra", "Post-Independence India", "Art and Culture", "World History",
  ],
  Geography: ["Physical Geography", "Geography of India", "Geography of Maharashtra", "World Geography", "Human and Economic Geography"],
  Polity: [
    "Indian Constitution", "Union and State Government", "Judiciary", "Local Self-Government",
    "Constitutional and Statutory Bodies", "Rights, Laws and Policy",
  ],
  Economics: [
    "Indian Economy", "Economy of Maharashtra", "Planning and Development", "Money, Banking and Finance",
    "Agriculture and Rural Development", "Government Schemes and Programmes", "International Economy",
  ],
  "General Science": ["Physics", "Chemistry", "Biology", "Health and Diseases", "Science and Technology"],
  Environment: ["Ecology and Ecosystems", "Biodiversity and Conservation", "Climate Change and Pollution", "Environmental Laws and Institutions"],
  "Current Affairs": [
    "National Affairs", "International Affairs", "Maharashtra Affairs", "Awards and Honours", "Sports",
    "Science, Technology and Space", "Defence and Security", "Economy in News", "Books and Persons",
  ],
};

/**
 * State Services Prelims, GS Paper I — 100 questions, 200 marks, 2 hours, -1/4 of
 * a question's marks per wrong answer (booklet instruction 7). Page ranges are
 * 1-based pages of SSP_SOURCE_PDF, read from each booklet's cover; the scan is NOT
 * in year order (2017 precedes 2018, 2013 precedes 2014). `pyqYear` is the
 * exam-year label: the "2020" paper sat on 21 Mar 2021 and "2021" on 23 Jan 2022.
 * Dates are the final key's "परीक्षेचा दिनांक".
 */
const ssp = (pyqYear: number, date: string, code: string, pages: [number, number], label: string): Paper => ({
  id: `ssp-${pyqYear}`,
  exam: "ssp",
  pyqYear,
  date,
  code,
  pages,
  sourcePdf: SSP_SOURCE_PDF,
  keyPdf: `${SSP_KEY_DIR}/${pyqYear}.pdf`,
  keyPages: [1, 2],
  pyqNote: `GS Paper I · ${label}`,
  sourceFile: `MPSC-ssp-${pyqYear}-${code}`,
  chapters: SSP_CHAPTERS,
});

/**
 * The owner's 2026-11-03 ruling on the doubtful keys in the State Services
 * 2023-2025 papers: notice + grace, MPSC's key kept (the 2026-11-02 Forest and
 * Agriculture ruling).
 */
const SSP_2023_2025_NOTICES: Record<string, Record<number, { en: string; mr: string }>> = {
  "ssp-2023": {
    17: notice(
      "MPSC's key gives option C, nitrogen trioxide. When soil bacteria break down nitrogen fertilisers (nitrification and denitrification), the gas they release is nitrous oxide, \\(\\mathrm{N_2O}\\), option B.",
      "आयोगाच्या उत्तरतालिकेत पर्याय C, नायट्रोजन ट्रायऑक्साइड, बरोबर दिला आहे. मातीतील जिवाणू नायट्रोजन खतांचे विघटन करतात (नायट्रीकरण व विनायट्रीकरण) तेव्हा मुक्त होणारा वायू नायट्रस ऑक्साइड, \\(\\mathrm{N_2O}\\), म्हणजे पर्याय B आहे."
    ),
    50: notice(
      "MPSC's key gives option C. AMRUT's first aim is a tap and sewerage connection for every household, so statement C is correct. The incorrect statement is more likely B: AMRUT was launched in 2015 by the Ministry of Urban Development, which became the Ministry of Housing and Urban Affairs only in 2017.",
      "आयोगाच्या उत्तरतालिकेत पर्याय C बरोबर दिला आहे. प्रत्येक घराला नळजोडणी व मलनिःसारण जोडणी देणे हे अमृत योजनेचे पहिले उद्दिष्ट आहे, म्हणून विधान C बरोबर आहे. चुकीचे विधान बहुधा B आहे: अमृत योजना 2015 मध्ये नगरविकास मंत्रालयाने सुरू केली; त्याचे गृहनिर्माण व नागरी व्यवहार मंत्रालय 2017 मध्ये झाले."
    ),
  },
  // ssp-2025 Q84's notice (key 1990 vs 1992) was dropped 2026-11-04: MPSC's
  // FINAL key gives C, 1992.
  "ssp-csat-2024": {
    64: notice(
      "MPSC's key gives option B. The passage says we are surrounded by people who enjoy the suffering of others; it does not say that most people become happy that way. Option A follows the whole paragraph: empathy brings kind acts and happiness, while jealousy and greed poison social life and lower the self-esteem of others.",
      "आयोगाच्या उत्तरतालिकेत पर्याय B बरोबर दिला आहे. इतरांच्या दुःखात आनंद मानणारे लोक आपल्याभोवती असतात एवढेच उताऱ्यात म्हटले आहे; बहुतेक लोक त्यातून आनंदी होतात असे म्हटलेले नाही. पर्याय A संपूर्ण उताऱ्याचा आशय मांडतो: सहानुभूतीमुळे दयाळू कृती व आनंद मिळतो, तर मत्सर व लोभ सामाजिक जीवन विषारी करतात आणि इतरांचा आत्मसन्मान कमी करतात."
    ),
  },
  "ssp-csat-2025": {
    58: notice(
      "No option is right as printed. Three of the 13 balls are red, so the probability that all three balls drawn are red is \\(\\frac{1}{\\binom{13}{3}} = \\frac{1}{286}\\), which is not an option. MPSC's key gives option C, \\(\\frac{2}{91}\\).",
      "छापलेल्या स्वरूपात कोणताही पर्याय बरोबर नाही. 13 बॉलपैकी 3 लाल आहेत, म्हणून काढलेले तिन्ही बॉल लाल असण्याची शक्यता \\(\\frac{1}{\\binom{13}{3}} = \\frac{1}{286}\\) आहे; हे उत्तर पर्यायांमध्ये नाही. आयोगाच्या उत्तरतालिकेत पर्याय C, \\(\\frac{2}{91}\\), दिला आहे."
    ),
  },
};
const notices2023 = (id: string) => (SSP_2023_2025_NOTICES[id] ? { notices: SSP_2023_2025_NOTICES[id] } : {});

export const SSP_PAPERS: Paper[] = [
  ssp(2022, "2022-08-21", "H15", [1, 40], "21 Aug 2022"),
  ssp(2021, "2022-01-23", "O14", [41, 88], "23 Jan 2022"),
  ssp(2020, "2021-03-21", "Y13", [89, 136], "21 Mar 2021"),
  ssp(2019, "2019-02-17", "T12", [137, 184], "17 Feb 2019"),
  ssp(2017, "2017-04-02", "W08", [185, 232], "2 Apr 2017"),
  ssp(2018, "2018-04-08", "F11", [233, 276], "8 Apr 2018"),
  ssp(2016, "2016-04-10", "N07", [277, 316], "10 Apr 2016"),
  ssp(2015, "2015-04-05", "V05", [317, 364], "5 Apr 2015"),
  ssp(2013, "2013-05-18", "X01", [365, 412], "18 May 2013"),
  ssp(2014, "2014-02-02", "G03", [413, 460], "2 Feb 2014"),
  ...([
    [2023, "2023-06-04", "Q17", 46, "4 Jun 2023", "A"],
    [2024, "2024-12-01", "W18", 45, "1 Dec 2024", "D"],
    [2025, "2025-11-09", "E21", 46, "9 Nov 2025", "C"],
  ] as const).map(([y, date, code, n, label, set]): Paper => ({
    ...ssp(y, date, code, [1, n], label),
    ...notices2023(`ssp-${y}`),
    sourcePdf: `${SSP_2023_DIR}/paper-gs-${y}.pdf`,
    keyPdf: y === 2025 ? FINAL_KEY_2025.gs : `${SSP_2023_DIR}/key-gs-${y}.pdf`,
    bookletSet: set,
  })),
  {
    ...ssp(2026, "2026-05-31", "D25", [1, 48], "31 May 2026"),
    sourcePdf: `${MPSC_2026_DIR}/paper-gs-2026.pdf`,
    keyPdf: `${MPSC_2026_DIR}/key-gs-2026.pdf`,
    bookletSet: "A",
  },
];

/**
 * CSAT Paper II's fixed list. Comprehension has two skill chapters since the
 * 2026-12-15 notes re-cut (scripts/mpsc/notes/plans/ssp/reading-comprehension.ts):
 * Reading Comprehension (the five passage-theme chapters merged) and Language
 * Comprehension (Marathi and English language passages); subtopics are question
 * skills, and a passage's questions are joined by their shared context;
 * the aptitude heads follow the syllabus; decision-making questions carry their
 * own marking rule (no penalty), so they are their own subject.
 */
export const SSP_CSAT_CHAPTERS: Record<string, readonly string[]> = {
  Comprehension: [
    "Reading Comprehension", "Language Comprehension",
  ],
  "Reasoning and Aptitude": ["Logical Reasoning", "Analytical Ability", "General Mental Ability", "Basic Numeracy", "Data Interpretation"],
  "Decision Making": ["Decision Making and Problem Solving", "Interpersonal and Communication Skills"],
};

/**
 * State Services Prelims, CSAT Paper II — 80 questions, 200 marks, 2 hours.
 * Each booklet and key is its own PDF in SSP_CSAT_DIR; `file` is the year in
 * the booklet's file name (see SSP_CSAT_DIR for the 2018 mislabel). The key's
 * page range is its whole file (2015's runs to 3 pages).
 */
const csat = (pyqYear: number, date: string, code: string, pageCount: number, label: string, file = pyqYear): Paper => ({
  id: `ssp-csat-${pyqYear}`,
  exam: "ssp",
  pyqYear,
  date,
  code,
  pages: [1, pageCount],
  sourcePdf: `${SSP_CSAT_DIR}/paper-${file}.pdf`,
  keyPdf: `${SSP_CSAT_DIR}/key-${pyqYear}.pdf`,
  keyPages: [1, pyqYear === 2015 ? 3 : 2],
  questions: 80,
  chapters: SSP_CSAT_CHAPTERS,
  pyqNote: `CSAT Paper II · ${label}`,
  sourceFile: `MPSC-ssp-csat-${pyqYear}-${code}`,
});

export const SSP_CSAT_PAPERS: Paper[] = [
  csat(2022, "2022-08-21", "I15", 64, "21 Aug 2022"),
  csat(2021, "2022-01-23", "P14", 56, "23 Jan 2022"),
  csat(2020, "2021-03-21", "Z13", 64, "21 Mar 2021"),
  csat(2019, "2019-02-17", "U12", 56, "17 Feb 2019"),
  csat(2018, "2018-04-08", "G11", 56, "8 Apr 2018"),
  csat(2017, "2017-04-02", "X08", 64, "2 Apr 2017"),
  csat(2016, "2016-04-10", "O07", 56, "10 Apr 2016"),
  { ...csat(2015, "2015-04-05", "W05", 56, "5 Apr 2015"), noPenalty: [46, 47, 48, 49, 50, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80] },
  csat(2014, "2014-02-02", "H03", 48, "2 Feb 2014"),
  csat(2013, "2013-05-18", "Y01", 48, "18 May 2013"),
  ...([
    [2023, "2023-06-04", "R17", 64, "4 Jun 2023", "D"],
    [2024, "2024-12-01", "X18", 43, "1 Dec 2024", "D"],
    [2025, "2025-11-09", "F21", 52, "9 Nov 2025", "C"],
  ] as const).map(([y, date, code, n, label, set]): Paper => ({
    ...csat(y, date, code, n, label),
    ...notices2023(`ssp-csat-${y}`),
    sourcePdf: `${SSP_2023_DIR}/paper-csat-${y}.pdf`,
    keyPdf: y === 2025 ? FINAL_KEY_2025.csat : `${SSP_2023_DIR}/key-csat-${y}.pdf`,
    keyPages: [1, 2],
    bookletSet: set,
  })),
  {
    ...csat(2026, "2026-05-31", "E25", 40, "31 May 2026"),
    sourcePdf: `${MPSC_2026_DIR}/paper-csat-2026.pdf`,
    keyPdf: `${MPSC_2026_DIR}/key-csat-2026.pdf`,
    keyPages: [1, 2],
    bookletSet: "A",
  },
];

/**
 * Forest Service (महाराष्ट्र वन सेवा) and Agriculture Service (महाराष्ट्र कृषि सेवा)
 * Prelims sit in the back of the merged MAINS scan (`All PYQ mar eng.pdf`, the
 * source of scripts/mpsc-mains), pp.741-1081, each booklet followed by its key.
 * Both are "मराठी, इंग्रजी व सामान्य अध्ययन": a Marathi grammar section printed in
 * Marathi only, an English section in English only, then GS and aptitude printed
 * in both — Agriculture adds an agriculture head ("कृषि विषयक घटक").
 *
 * The language sections reuse the Mains chapter lists, so an MPSC grammar
 * question lands on one taxonomy whichever paper it came from.
 */
export const MERGED_MAINS_PDF = "C:/Vilas/PYQVault/PYQs/MPSC/All PYQ mar eng (1).pdf";

const languageChapters = {
  Marathi: MAINS_CHAPTERS.Marathi as readonly string[],
  English: MAINS_CHAPTERS.English as readonly string[],
};
export const FSP_CHAPTERS: Record<string, readonly string[]> = {
  ...languageChapters,
  ...SSP_CHAPTERS,
  "Reasoning and Aptitude": SSP_CSAT_CHAPTERS["Reasoning and Aptitude"],
};
export const ASP_CHAPTERS: Record<string, readonly string[]> = {
  ...FSP_CHAPTERS,
  Agriculture: [
    "Agronomy and Field Crops", "Soil Science and Fertilisers", "Irrigation and Water Management",
    "Horticulture", "Plant Protection", "Animal Husbandry, Dairy and Fisheries",
    "Agricultural Economics and Schemes", "Agricultural Research and Extension",
  ],
};

const prelims = (
  exam: "fsp" | "asp",
  pyqYear: number,
  date: string,
  code: string,
  pages: [number, number],
  keyPages: [number, number],
  label: string,
  extra: Partial<Paper> = {}
): Paper => ({
  id: `${exam}-${pyqYear}`,
  exam,
  pyqYear,
  date,
  code,
  pages,
  keyPages,
  sourcePdf: MERGED_MAINS_PDF,
  chapters: exam === "fsp" ? FSP_CHAPTERS : ASP_CHAPTERS,
  pyqNote: label,
  sourceFile: `MPSC-${exam}-${pyqYear}-${code}`,
  ...extra,
});


/** The owner's 2026-11-02 ruling on every doubtful key in these papers: notice + grace, key kept. */
const FSP_2014_NOTICES = {
  55: notice(
    "MPSC's key gives option A, (a) or (d). The woman's words show only that the person is her brother or sister, or herself; nothing says the person is a woman, so option C fits better.",
    "आयोगाच्या उत्तरतालिकेत पर्याय A, (a) किंवा (d), बरोबर दिला आहे. स्त्रीच्या विधानावरून ती व्यक्ती तिचा भाऊ किंवा बहीण किंवा ती स्वतः आहे एवढेच कळते; ती व्यक्ती स्त्री आहे असे कुठेही म्हटलेले नाही, म्हणून पर्याय C अधिक योग्य ठरतो."
  ),
  63: notice(
    "MPSC's key gives option C. Reading the three dots clockwise, options A, C and D are mirror images of the first figure and only B is a rotation of it, so B is the odd one out.",
    "आयोगाच्या उत्तरतालिकेत पर्याय C बरोबर दिला आहे. तीन ठिपके घड्याळाच्या दिशेने वाचल्यास पर्याय A, C व D हे पहिल्या आकृतीचे आरशातील प्रतिबिंब आहेत आणि फक्त B हा त्याच आकृतीचा फिरवलेले रूप आहे, म्हणून B वेगळा आहे."
  ),
  67: notice(
    "No option is exactly right as printed. If \\(t\\) minutes remain until noon, then \\(145 - t = 2t\\), so \\(t = 48\\tfrac{1}{3}\\); MPSC's key gives option C, 47.",
    "छापलेल्या स्वरूपात कोणताही पर्याय अचूक नाही. दुपारी 12 वाजण्यास \\(t\\) मिनिटे बाकी असल्यास \\(145 - t = 2t\\), म्हणजे \\(t = 48\\tfrac{1}{3}\\); आयोगाच्या उत्तरतालिकेत पर्याय C, 47, दिला आहे."
  ),
  74: notice(
    "No option is right as printed. Two days after Monday is Wednesday, the day immediately after is Thursday, two days after that is Saturday, and three days after Saturday is Tuesday, which is not an option. MPSC's key gives option B, Friday.",
    "छापलेल्या स्वरूपात कोणताही पर्याय बरोबर नाही. सोमवारनंतर दोन दिवसांनी बुधवार, त्यानंतरचा दिवस गुरुवार, त्यानंतर दोन दिवसांनी शनिवार आणि शनिवारनंतर तीन दिवसांनी मंगळवार येतो; मंगळवार पर्यायांमध्ये नाही. आयोगाच्या उत्तरतालिकेत पर्याय B, शुक्रवार, दिला आहे."
  ),
};
const ASP_2011_NOTICES = {
  41: notice(
    "MPSC's key gives option D, no article. The sentence needs the definite article, \"The Himalaya is the biggest mountain in India\", option C.",
    "आयोगाच्या उत्तरतालिकेत पर्याय D (आर्टिकल नाही) बरोबर दिला आहे. या वाक्याला निश्चित आर्टिकल हवे: \"The Himalaya is the biggest mountain in India\", म्हणजे पर्याय C."
  ),
  42: notice(
    "MPSC's key gives option B, \"go\". With \"neither ... nor\" the verb agrees with the nearer subject, \"his sister\", which is singular: \"Neither the boy nor his sister goes to school\", option C.",
    "आयोगाच्या उत्तरतालिकेत पर्याय B, \"go\", बरोबर दिला आहे. \"neither ... nor\" मध्ये क्रियापद जवळच्या कर्त्याशी जुळते; \"his sister\" एकवचनी आहे, म्हणून \"Neither the boy nor his sister goes to school\", म्हणजे पर्याय C."
  ),
  109: notice(
    "MPSC's key gives option A, Sahyadri. The range between the Narmada and Tapi valleys is the Satpuda, option B.",
    "आयोगाच्या उत्तरतालिकेत पर्याय A, सह्याद्री, बरोबर दिला आहे. नर्मदा व तापी खोऱ्यांमधील जलविभाजक सातपुडा पर्वतरांग आहे, म्हणजे पर्याय B."
  ),
};
const ASP_2012_NOTICES = {
  117: notice(
    "MPSC's key gives option A, the law of constant returns. The standard textbook answer is that manufacturing follows the law of increasing returns, option B, so the key is doubtful.",
    "आयोगाच्या उत्तरतालिकेत पर्याय A, स्थिर उत्पत्तीचा नियम, बरोबर दिला आहे. पाठ्यपुस्तकानुसार निर्मिती उद्योगाला वाढत्या उत्पत्तीचा नियम (पर्याय B) लागू होतो, म्हणून हे उत्तर संशयास्पद आहे."
  ),
  150: notice(
    "MPSC's key gives option C, opening branches in rural areas. A Regional Rural Bank's main function is credit to small farmers and other weaker sections, option A, so the key is doubtful.",
    "आयोगाच्या उत्तरतालिकेत पर्याय C, ग्रामीण भागात शाखा उघडणे, बरोबर दिला आहे. प्रादेशिक ग्रामीण बँकेचे मुख्य कार्य लहान शेतकरी व इतर दुर्बल घटकांना कर्जपुरवठा करणे हे आहे (पर्याय A), म्हणून हे उत्तर संशयास्पद आहे."
  ),
};
const ASP_2016_NOTICES = {
  38: notice(
    "MPSC's key gives option A, a and b. Statement a is not correct: the rules on Indian citizenship applied in Jammu and Kashmir too. Statements c and d are not correct either (registration needed seven years' residence, naturalisation twelve), so no option is fully right.",
    "आयोगाच्या उत्तरतालिकेत पर्याय A, अ आणि ब, बरोबर दिला आहे. विधान अ बरोबर नाही: भारतीय नागरिकत्वाचे नियम जम्मू व काश्मीरलाही लागू होते. विधाने क व ड देखील बरोबर नाहीत (नोंदणीसाठी सात वर्षांचे, तर देशीयीकरणासाठी बारा वर्षांचे वास्तव्य आवश्यक), म्हणून कोणताही पर्याय पूर्णपणे बरोबर नाही."
  ),
  75: notice(
    "MPSC's key gives option B, that farmers pay very small charges. Kisan Call Centres are a free, toll-free service run at the government's cost, so the key is doubtful.",
    "आयोगाच्या उत्तरतालिकेत पर्याय B, शेतकऱ्यांना फार अल्प खर्च सहन करावा लागतो, बरोबर दिला आहे. किसान कॉल सेंटर ही सरकारी खर्चाने चालणारी मोफत (टोल-फ्री) सेवा आहे, म्हणून हे उत्तर संशयास्पद आहे."
  ),
};

/** Dates are each key's "परीक्षेचा दिनांक". */
export const FSP_PAPERS: Paper[] = [
  prelims("fsp", 2014, "2014-04-27", "D04", [741, 772], [773, 774], "Forest Service Prelims · 27 Apr 2014", {
    notices: FSP_2014_NOTICES,
  }),
  prelims("fsp", 2016, "2016-04-03", "M07", [775, 814], [815, 816], "Forest Service Prelims · 3 Apr 2016", {
    omitted: { 7: "Each pair differs only in how a conjunct is drawn (half-form vs stacked), which plain text cannot show; left out at the user's call, 2026-10-16." },
  }),
  prelims("fsp", 2017, "2017-06-04", "E09", [817, 856], [857, 858], "Forest Service Prelims · 4 Jun 2017"),
  prelims("fsp", 2018, "2018-06-24", "K11", [859, 890], [891, 892], "Forest Service Prelims · 24 Jun 2018"),
];

/** 2011 and 2012 are 200 questions in 2 hours; from 2016 the "सामान्य क्षमता चाचणी", 100 questions. */
export const ASP_PAPERS: Paper[] = [
  prelims("asp", 2011, "2011-07-31", "RSM", [893, 939], [940, 943], "Agriculture Service Prelims · 31 Jul 2011", {
    questions: 200,
    provisionalKey: true,
    notices: ASP_2011_NOTICES,
  }),
  prelims("asp", 2012, "2012-08-05", "EOO", [944, 983], [984, 987], "Agriculture Service Prelims · 5 Aug 2012", {
    questions: 200,
    notices: ASP_2012_NOTICES,
  }),
  prelims("asp", 2016, "2016-07-10", "U07", [988, 1019], [1020, 1021], "Agriculture Service Prelims · 10 Jul 2016", {
    notices: ASP_2016_NOTICES,
  }),
  prelims("asp", 2017, "2017-07-30", "Q09", [1022, 1045], [1046, 1047], "Agriculture Service Prelims · 30 Jul 2017"),
  prelims("asp", 2018, "2018-05-20", "I11", [1048, 1079], [1080, 1081], "Agriculture Service Prelims · 20 May 2018"),
];

/**
 * Group B Mains 2019-2023 (2026-12-16): MPSC's booklets and FINAL keys as posted on
 * mpscmaterial.com, each its own file under the site's own name. Scans with no text
 * layer and the site's address in the bottom margin (never crop it into a figure);
 * some covers carry a handwritten note at the top. Every booklet is Set A.
 *
 * Paper 1 ("मराठी, इंग्रजी व सामान्य ज्ञान"; 2023: "मराठी व इंग्रजी") is one joint paper
 * for every Group B post, so it files under the Group B Combined Mains row beside
 * the 2018 paper. Paper 2 was set per post until 2022 ("सामान्य क्षमता चाचणी व
 * पदाच्या कर्तव्यासाठी आवश्यक ज्ञान") and files under that post's Mains row; from
 * 2023 it is one common paper ("सामान्य अध्ययन व बुद्धिमत्ता चाचणी") and files under
 * the combined row. 100 questions, 1 hour, -1/4 per wrong; 2019 papers carry 100
 * marks, later ones 200.
 */
export const MAINS_2019_DIR = "C:/Vilas/PYQVault/PYQs/MPSC/Group B Mains 2019-2023";
/** The PSI, STI and ASO Paper 2 booklets of 2011-2018 (mpscmaterial.com, 2026-12-16). */
/**
 * Group C Mains (clerk-typist, sub-inspector, tax assistant), mpscmaterial.com 2026-12-16:
 * Paper 1 "मराठी व इंग्रजी" is joint for every Group C post; Paper 2 was set per post until
 * 2022 (not collected) and is one common "सामान्य अध्ययन व बुद्धिमत्ता चाचणी" from 2023.
 * 100 questions, 1 hour, -1/4 per wrong; 100 marks to 2022, 200 from 2023 (covers).
 */
export const MAINS_GROUP_C_DIR = "C:/Vilas/PYQVault/PYQs/MPSC/Group C Mains 2018-2025";
/** Papers after 2019 that still carry 100 marks (their covers). */
const MAINS_ONE_MARK = new Set(["gcm-p1-2021", "gcm-p1-2022"]);
export const MAINS_P2_OLD_DIR = "C:/Vilas/PYQVault/PYQs/MPSC/Mains Paper 2 2011-2018";

/** Paper 1: the language sections (the Mains lists already live) and General Knowledge. */
export const MAINS_P1_CHAPTERS: Record<string, readonly string[]> = {
  Marathi: MAINS_CHAPTERS.Marathi as readonly string[],
  English: MAINS_CHAPTERS.English as readonly string[],
  // The 2018 paper's four chapters (live) first, then what the later papers need.
  "General Knowledge": [
    "Current Affairs", "Computers and IT", "Indian Polity", "Maharashtra",
    "History", "Geography", "General Science", "Economy",
  ],
};

/** Paper 2, GS and aptitude: the Group B & C prelims list with the wider polity and economy a Mains paper asks. */
/** Group C Mains Paper 1 is "मराठी व इंग्रजी" alone: no General Knowledge section. */
export const GCM_P1_CHAPTERS: Record<string, readonly string[]> = {
  Marathi: MAINS_P1_CHAPTERS.Marathi,
  English: MAINS_P1_CHAPTERS.English,
};
export const MAINS_P2_CHAPTERS: Record<string, readonly string[]> = {
  History: GBC_CHAPTERS.History,
  Geography: GBC_CHAPTERS.Geography,
  Polity: [
    "Indian Constitution", "Union and State Government", "Judiciary", "Local Self-Government",
    "Constitutional and Statutory Bodies", "Rights, Laws and Policy", "Maharashtra Administration",
  ],
  Economics: [
    "Indian Economy", "Economy of Maharashtra", "Public Finance and Taxation", "Money, Banking and Finance",
    "Planning and Development", "Agriculture and Rural Development", "Government Schemes and Programmes",
    "International Economy",
  ],
  "General Science": ["Physics", "Chemistry", "Biology", "Health and Diseases", "Environment", "Science and Technology"],
  "Current Affairs": GBC_CHAPTERS["Current Affairs"],
  "Reasoning and Aptitude": GBC_CHAPTERS["Reasoning and Aptitude"],
};

/** PSI Paper 2 adds the law a police sub-inspector needs. */
export const PSI_P2_CHAPTERS: Record<string, readonly string[]> = {
  ...MAINS_P2_CHAPTERS,
  Law: [
    "Indian Penal Code", "Code of Criminal Procedure", "Indian Evidence Act", "Maharashtra Police Act",
    "Other Acts",
  ],
};

const MAINS_LABEL: Record<"gbm" | "psim" | "stim" | "asom" | "gcm", string> = {
  gbm: "Group B Mains",
  psim: "PSI Mains",
  stim: "STI Mains",
  asom: "ASO Mains",
  gcm: "Group C Mains",
};
const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const mains = (
  id: string,
  exam: "gbm" | "psim" | "stim" | "asom" | "gcm",
  paperNo: 1 | 2,
  pyqYear: number,
  date: string,
  code: string,
  pages: number,
  file: string,
  key: string,
  dir: string = MAINS_2019_DIR
): Paper => {
  const [y, m, d] = date.split("-").map(Number);
  return {
    id,
    exam,
    pyqYear,
    date,
    code,
    pages: [1, pages],
    keyPages: [1, 2],
    sourcePdf: `${dir}/${file}.pdf`,
    keyPdf: `${dir}/${key}.pdf`,
    bookletSet: "A",
    chapters: paperNo === 1 ? (exam === "gcm" ? GCM_P1_CHAPTERS : MAINS_P1_CHAPTERS) : exam === "psim" ? PSI_P2_CHAPTERS : MAINS_P2_CHAPTERS,
    pyqNote: `${MAINS_LABEL[exam]} ${pyqYear} · Paper ${paperNo} · ${d} ${MONTHS_SHORT[m - 1]} ${y}`,
    sourceFile: `MPSC-${id}-${code}`,
    ...(MAINS_NOTICES[id] ? { notices: MAINS_NOTICES[id] } : {}),
    ...(MAINS_KEY_FIXES[id] ? { keyFixes: MAINS_KEY_FIXES[id] } : {}),
    ...(MAINS_HOLDS[id] ? { holdPrivate: MAINS_HOLDS[id] } : {}),
    ...(MAINS_ONE_MARK.has(id) ? { marksPerQuestion: 1 as const } : {}),
  };
};

const SS = "MPSC-Subordinate-Services-Mains";
/**
 * The owner's 2026-12-16 ruling on the Group B Mains key doubts (README "Key
 * doubts (Group B Mains)"): six final keys wrong with the answer certain are
 * corrected with a notice; two questions defective as printed keep MPSC's key,
 * with a notice and grace. Every row re-read against its printed page.
 */
const fix = (from: KeyFix["from"], to: KeyFix["to"], en: string, mr: string): KeyFix => ({ from, to, en, mr });
/** Held PRIVATE at the flip (Paper.holdPrivate). */
const MAINS_HOLDS: Record<string, Record<number, string>> = {
  // Empty since 2026-12-20: psim-2020 Q79 and asom-2014 Q21 went public with a notice (MAINS_NOTICES).
};

const MAINS_KEY_FIXES: Record<string, Record<number, KeyFix>> = {
  "gbm-p1-2019": {
    43: fix("D", "C",
      "MPSC's final key gives option D, that all three statements are wrong. Statement ब is the standard definition of tatsam (तत्सम) words, so it is correct. Statement अ gives that same definition for tadbhav words, and statement क is reversed: चक्र is the Sanskrit word and चाक the Marathi one. Only अ and क are wrong: option C.",
      "आयोगाच्या अंतिम उत्तरतालिकेत पर्याय D (तिन्ही विधाने चुकीची) दिला आहे. विधान ब ही तत्सम शब्दांची प्रमाण व्याख्या आहे, म्हणून ते बरोबर आहे. विधान अ मध्ये तीच व्याख्या तद्भव शब्दांसाठी दिली आहे, आणि विधान क उलटे आहे: 'चक्र' हा संस्कृत शब्द असून 'चाक' हा मराठी. म्हणून फक्त अ आणि क चुकीची: पर्याय C."),
  },
  "gbm-p1-2020": {
    29: fix("B", "C",
      "MPSC's final key gives option B (common noun). भक्ती names a feeling, not a person or a thing, so it is an abstract noun (भाववाचक नाम): option C.",
      "आयोगाच्या अंतिम उत्तरतालिकेत पर्याय B (सामान्यनाम) दिला आहे. 'भक्ती' हे व्यक्ती किंवा वस्तूचे नाव नसून भावनेचे नाव आहे, म्हणून ते भाववाचक नाम आहे: पर्याय C."),
  },
  "psim-2019": {
    93: fix("B", "C",
      "MPSC's final key gives option B (the DNA and fingerprint experts). Under the Indian Evidence Act an expert's opinion, on DNA, medicine or fingerprints alike (section 45), and an opinion in a specialist's textbook are relevant facts that the court weighs, never conclusive proof: option C.",
      "आयोगाच्या अंतिम उत्तरतालिकेत पर्याय B (डीएनए व बोटांच्या ठशांचे तज्ज्ञ) दिला आहे. भारतीय साक्षी पुरावा कायद्यानुसार तज्ज्ञाचे मत, मग ते डीएनए, वैद्यकीय किंवा बोटांच्या ठशांविषयी असो (कलम 45), आणि तज्ज्ञ लेखकाच्या पुस्तकातील मत हे न्यायालयाने तोलायचे संबंधित पुरावे असतात, निर्णायक पुरावा नव्हे: पर्याय C."),
  },
  "psim-2020": {
    88: fix("D", "C",
      "MPSC's final key gives option D (8t). X covers 2 plants in each t and Y 3, starting one plant ahead of X in the same direction, so Y gains one plant in each t and reaches X after gaining 7: at 7t both are at U. At 8t X is back at O and Y at P. Option C.",
      "आयोगाच्या अंतिम उत्तरतालिकेत पर्याय D (8t) दिला आहे. X प्रत्येक t मध्ये 2 झाडे तर Y 3 झाडे अंतर जातो, आणि Y त्याच दिशेने X च्या एक झाड पुढून सुरुवात करतो. त्यामुळे Y प्रत्येक t मध्ये एक झाड पुढे सरकतो आणि 7 झाडांचे अंतर भरून काढल्यावर X पाशी पोहोचतो: 7t ला दोघे U पाशी असतात. 8t ला X पुन्हा O पाशी तर Y P पाशी असतो. पर्याय C."),
  },
  "stim-2020": {
    11: fix("A", "D",
      "MPSC's final key gives option A. (a) and (d) follow. (b) 'Some stars are kites' and (c) 'No star is kite' speak of the same two terms and exactly one of them must be true, so 'either (b) or (c)' follows as well: option D.",
      "आयोगाच्या अंतिम उत्तरतालिकेत पर्याय A दिला आहे. (a) व (d) हे निष्कर्ष निघतात. (b) 'काही तारे पतंग आहेत' व (c) 'एकही तारा पतंग नाही' ही एकाच दोन पदांविषयीची विधाने असून त्यांपैकी नेमके एक सत्य असलेच पाहिजे, म्हणून '(b) किंवा (c)' हा निष्कर्षही निघतो: पर्याय D."),
  },
  "stim-2021": {
    95: fix("B", "D",
      "MPSC's final key gives option B (13). 13 is the number of members who do not eat at least one of the three fruits (8 + 7 + 6 − 5 − 2 − 3 + 2). The question never says how many members eat all three fruits, so the family's total cannot be found: option D.",
      "आयोगाच्या अंतिम उत्तरतालिकेत पर्याय B (13) दिला आहे. 13 ही तीनपैकी किमान एक फळ न खाणाऱ्या सदस्यांची संख्या आहे (8 + 7 + 6 − 5 − 2 − 3 + 2). तिन्ही फळे खाणारे सदस्य किती आहेत हे प्रश्नात दिलेले नाही, म्हणून कुटुंबाची एकूण संख्या काढता येत नाही: पर्याय D."),
  },
  "stim-2018": {
    49: fix("A", "C",
      "MPSC's final key gives option A (only a). The World Bank was set up at the Bretton Woods conference in 1944 and opened for business on 25 June 1946, so both statements are correct: option C.",
      "आयोगाच्या अंतिम उत्तरतालिकेत पर्याय A (फक्त अ) दिला आहे. जागतिक बँकेची स्थापना 1944 मधील ब्रेटन वुड्स परिषदेत झाली आणि तिचे कामकाज 25 जून 1946 रोजी सुरू झाले, म्हणून दोन्ही विधाने बरोबर आहेत: पर्याय C."),
    88: fix("C", "B",
      "MPSC's final key gives option C (both false). If x × x = y × y, x can be the negative of y (3 × 3 = (−3) × (−3)), so S1 is false. A number has only one real cube root, so x × x × x = y × y × y does give x = y, and S2 is true: option B.",
      "आयोगाच्या अंतिम उत्तरतालिकेत पर्याय C (दोन्ही असत्य) दिला आहे. x × x = y × y असल्यास x हा y चा ऋण असू शकतो (3 × 3 = (−3) × (−3)), म्हणून S1 असत्य आहे. कोणत्याही संख्येचे एकच वास्तव घनमूळ असते, म्हणून x × x × x = y × y × y असल्यास x = y येतो आणि S2 सत्य आहे: पर्याय B."),
  },
  "asom-2017": {
    16: fix("D", "C",
      "MPSC's final key gives option D (cannot be calculated). They reached home 20 minutes early, so the brother saved 10 minutes each way and met her 10 minutes before 5.56 p.m., at 5.46 p.m. She had started walking at 4.50 p.m., so she walked 56 minutes: option C.",
      "आयोगाच्या अंतिम उत्तरतालिकेत पर्याय D (गणन करता येणार नाही) दिला आहे. ते 20 मिनिटे आधी घरी पोहोचले, म्हणजे भावाचा जाण्या-येण्यात प्रत्येकी 10 मिनिटे वेळ वाचला आणि तो तिला संध्याकाळी 5.56 च्या 10 मिनिटे आधी, 5.46 वाजता भेटला. ती 4.50 वाजता चालू लागली होती, म्हणून ती 56 मिनिटे चालली: पर्याय C."),
  },
};
const MAINS_NOTICES: Record<string, Record<number, { en: string; mr: string }>> = {
  "gbm-p1-2020": {
    97: notice(
      "Gail Omvedt wrote all four books, but the third title is printed as 'We shall Smash the Prison'; her 1980 book is 'We Will Smash This Prison!'. MPSC's key, option B, treats the title as printed as not hers; read as her book, the answer is option A.",
      "गेल ऑम्वेट यांनी चारही पुस्तके लिहिली आहेत, परंतु तिसरे शीर्षक 'We shall Smash the Prison' असे छापले आहे; त्यांच्या 1980 च्या पुस्तकाचे नाव 'We Will Smash This Prison!' आहे. आयोगाचे उत्तर, पर्याय B, छापलेले शीर्षक त्यांचे नाही असे मानते; ते त्यांचेच पुस्तक मानल्यास उत्तर पर्याय A येते."
    ),
  },
  // Owner 2026-12-20: public with a notice. The figure is blank in MPSC's own posted copy too (prev_que_papers, read 2026-12-20).
  "asom-2014": {
    21: notice(
      "The figure this question asks about is missing from the paper as MPSC published it: the space under the question is blank in both languages, so the triangles cannot be counted. MPSC's key gives option A, 25.",
      "हा प्रश्न ज्या आकृतीविषयी आहे ती आयोगाने प्रसिद्ध केलेल्या प्रश्नपत्रिकेतच नाही: प्रश्नाखालील जागा दोन्ही भाषांत रिकामी आहे, म्हणून त्रिकोण मोजता येत नाहीत. आयोगाच्या उत्तरतालिकेत पर्याय A, 25, दिला आहे."
    ),
  },
  "asom-2013": {
    20: notice(
      "None of the printed times is correct. The first friend is 15 km ahead when the second starts at 5.15 am, and the second gains 5 km an hour, so they are together 3 hours later, at 8.15 am. MPSC's key gives option A, 8.00 am.",
      "छापलेल्या वेळांपैकी एकही बरोबर नाही. दुसरा मित्र सकाळी 5.15 वाजता धावू लागतो तेव्हा पहिला 15 कि.मी. पुढे असतो, आणि दुसरा दर तासाला 5 कि.मी. अंतर भरून काढतो, म्हणून ते 3 तासांनी, सकाळी 8.15 वाजता एकत्र येतात. आयोगाच्या उत्तरतालिकेत पर्याय A, सकाळी 8 वाजता, दिला आहे."
    ),
  },
  // Owner 2026-12-20: public with a notice. MPSC's own posted copy is the same faint print, so the
  // figure cannot be redrawn; the live image is q79-clean.png, both printed copies merged, faint dots darkened.
  "psim-2020": {
    79: notice(
      "Half of each object in this question is printed so faint, in MPSC's own copy as well, that it cannot be read in full, so the odd object cannot be worked out with certainty from the paper. MPSC's key gives option (2).",
      "या प्रश्नातील प्रत्येक आकृतीचा अर्धा भाग इतका फिकट छापला आहे (आयोगाच्या स्वतःच्या प्रतीतही) की तो पूर्ण वाचता येत नाही, म्हणून प्रश्नपत्रिकेवरून विसंगत घटक खात्रीने ठरवता येत नाही. आयोगाच्या उत्तरतालिकेत पर्याय (2) दिला आहे."
    ),
  },
  "stim-2020": {
    60: notice(
      "UDAY, the Ujwal DISCOM Assurance Yojana, was launched in November 2015 to restore the finances and working efficiency of the power distribution companies (DISCOMs). MPSC's key, option C, marks both statements false; read as UDAY, (a) is true and (b) at least partly true.",
      "उदय, म्हणजे उज्ज्वल डिस्कॉम ॲश्युरन्स योजना, नोव्हेंबर 2015 मध्ये वीज वितरण कंपन्यांची (डिस्कॉम) आर्थिक स्थिती व कार्यक्षमता सुधारण्यासाठी सुरू झाली. आयोगाचे उत्तर, पर्याय C, दोन्ही विधाने चूक मानते; उदय योजना समजल्यास विधान (a) बरोबर आणि (b) किमान अंशतः बरोबर ठरते."
    ),
  },
};

/** Dates are each key's "परीक्षेचा दिनांक"; `pyqYear` is MPSC's exam-year label. */
export const MAINS_PAPERS: Paper[] = [
  mains("gbm-p1-2019", "gbm", 1, 2019, "2019-07-28", "G13", 24, `${SS}-2019-Combined-Paper-1`, `${SS}-2019-Combined-Paper-1-Final-Key`),
  mains("gbm-p1-2020", "gbm", 1, 2020, "2022-09-11", "Q14", 28, `${SS}-2020-Combined-Paper-1`, "MPSC-Combined-Mains-2020-Paper-1-Final-Key"),
  mains("gbm-p1-2021", "gbm", 1, 2021, "2022-07-09", "L15", 24, `${SS}-2021-Combined-Paper-1`, `${SS}-2021-Combined-Paper-1-Final-Key`),
  mains("gbm-p1-2022", "gbm", 1, 2022, "2023-10-01", "X17", 32, `${SS}-2022-Combined-Paper-1`, `${SS}-2022-Combined-Paper-1-Final-Key`),
  mains("gbm-p1-2023", "gbm", 1, 2023, "2023-11-05", "C18", 24, "MPSC-Group-B-Mains-2023-Paper-1", "MPSC-Group-B-Mains-2023-Paper-1-Final-Key"),
  mains("gbm-p2-2023", "gbm", 2, 2023, "2023-11-05", "D18", 40, "MPSC-Group-B-Mains-2023-Paper-2", "MPSC-Group-B-Mains-2023-Paper-2-Final-Key"),
  mains("gbm-p1-2024", "gbm", 1, 2024, "2025-06-29", "N20", 32, "MPSC-Group-B-Mains-2024-Paper-1", "MPSC-Group-B-Mains-2024-Paper-1-Final-Key"),
  mains("gbm-p2-2024", "gbm", 2, 2024, "2025-06-29", "O20", 40, "MPSC-Group-B-Mains-2024-Paper-2", "MPSC-Group-B-Mains-2024-Paper-2-Final-Key"),
  mains("gbm-p1-2025", "gbm", 1, 2025, "2026-05-10", "Z24", 24, "MPSC-Group-B-Mains-2025-Paper-1", "MPSC-Group-B-Mains-2025-Paper-1-Final-Key"),
  mains("gbm-p2-2025", "gbm", 2, 2025, "2026-05-10", "A25", 40, "MPSC-Group-B-Mains-2025-Paper-2", "MPSC-Group-B-Mains-2025-Paper-2-Final-Key"),
  mains("psim-2019", "psim", 2, 2019, "2019-08-04", "H13", 48, "MPSC-PSI-Mains-2019-Paper-2", "MPSC-PSI-Mains-2019-Paper-2-Final-Key"),
  mains("psim-2020", "psim", 2, 2020, "2022-09-25", "R14", 44, "MPSC-PSI-Mains-2020-Paper-2", "MPSC-PSI-Mains-2020-Paper-2-Final-Key"),
  mains("psim-2021", "psim", 2, 2021, "2022-07-17", "M15", 40, "MPSC-PSI-Mains-2021-Paper-2", "MPSC-PSI-Mains-2021-Paper-2-Final-Key-"),
  mains("psim-2022", "psim", 2, 2022, "2023-10-29", "B18", 48, "MPSC-PSI-Mains-2022-Paper-2", "MPSC-PSI-Mains-2022-Paper-2-Final-Key"),
  mains("stim-2019", "stim", 2, 2019, "2019-08-24", "I13", 44, "MPSC-STI-Mains-2019-Paper-2", "MPSC-STI-Mains-2019-Paper-2-Final-Key"),
  mains("stim-2020", "stim", 2, 2020, "2022-10-15", "S14", 32, "MPSC-STI-Mains-2020-Paper-2", "MPSC-STI-Mains-2020-Paper-2-Final-Key"),
  mains("stim-2021", "stim", 2, 2021, "2022-07-24", "N15", 52, "MPSC-STI-Mains-2021-Paper-2", "MPSC-STI-Mains-2021-Paper-2-Final-Key"),
  mains("stim-2022", "stim", 2, 2022, "2023-10-14", "Z17", 56, "MPSC-STI-Mains-2022-Paper-2", "MPSC-STI-Mains-2022-Paper-2-Final-Key"),
  mains("asom-2019", "asom", 2, 2019, "2019-08-25", "L13", 48, "MPSC-ASO-Mains-2019-Paper-2", "MPSC-ASO-Mains-2019-Paper-2-Final-Key"),
  mains("asom-2020", "asom", 2, 2020, "2022-10-16", "T14", 40, "MPSC-ASO-Mains-2020-Paper-2", "MPSC-ASO-Mains-2020-Paper-2-Final-Key"),
  mains("asom-2021", "asom", 2, 2021, "2022-07-31", "P15", 48, "ASO-Mains-2021-Paper-2", "MPSC-ASO-Mains-2021-Paper-2-Final-Key"),
  mains("asom-2022", "asom", 2, 2022, "2023-10-22", "A18", 48, "MPSC-ASO-Mains-2022-Paper-2", "MPSC-ASO-Mains-2022-Paper-2-Final-Key"),
  mains("psim-2018", "psim", 2, 2018, "2018-09-02", "X11", 40, "MPSC-PSI-Mains-2018-Paper-2", "MPSC-PSI-Mains-2018-Paper-2-Final-Key", MAINS_P2_OLD_DIR),
  mains("stim-2018", "stim", 2, 2018, "2018-10-20", "C12", 48, "MPSC-STI-Mains-2018-Paper-2", "MPSC-STI-Mains-2018-Paper-2-Final-Key", MAINS_P2_OLD_DIR),
  mains("asom-2018", "asom", 2, 2018, "2018-10-27", "E12", 48, "MPSC-ASO-Mains-2018-Paper-2", "MPSC-ASO-Mains-2018-Paper-2-Final-Key", MAINS_P2_OLD_DIR),
  mains("psim-2017", "psim", 2, 2017, "2017-11-05", "M10", 40, "MPSC-PSI-Mains-2017-Paper-2", "MPSC-PSI-Mains-2017-Paper-2-Final-Key", MAINS_P2_OLD_DIR),
  mains("stim-2017", "stim", 2, 2017, "2018-01-07", "Z10", 48, "MPSC-STI-Mains-2017-Paper-2", "MPSC-STI-Mains-2017-Paper-2-Final-Key", MAINS_P2_OLD_DIR),
  mains("asom-2017", "asom", 2, 2017, "2017-12-10", "P10", 40, "MPSC-ASO-Mains-2017-Paper-2", "MPSC-ASO-Mains-2017-Paper-2-Final-Key", MAINS_P2_OLD_DIR),
  mains("psim-2016", "psim", 2, 2016, "2017-06-25", "L09", 40, "MPSC-PSI-Mains-2016-Paper-2", "MPSC-PSI-Mains-2016-Paper-2-Final-Key", MAINS_P2_OLD_DIR),
  mains("stim-2016", "stim", 2, 2016, "2017-06-03", "D09", 44, "MPSC-STI-Mains-2016-Paper-2", "MPSC-STI-Mains-2016-Paper-2-Final-Key", MAINS_P2_OLD_DIR),
  mains("asom-2016", "asom", 2, 2016, "2016-11-06", "L08", 44, "MPSC-ASO-Mains-2016-Paper-2", "MPSC-ASO-Mains-2016-Paper-2-Final-Key", MAINS_P2_OLD_DIR),
  mains("stim-2015", "stim", 2, 2015, "2016-11-26", "N08", 40, "MPSC-STI-Mains-2015-Paper-2", "MPSC-STI-Mains-2015-Paper-2-Final-Key", MAINS_P2_OLD_DIR),
  mains("asom-2015", "asom", 2, 2015, "2015-11-08", "W06", 48, "MPSC-ASO-Mains-2015-Paper-2", "MPSC-ASO-Mains-2015-Paper-2-First-Key", MAINS_P2_OLD_DIR),
  mains("psim-2014", "psim", 2, 2014, "2014-09-21", "F05", 40, "MPSC-PSI-Mains-2014-Paper-2", "MPSC-PSI-Mains-2014-Paper-2-Final-Key", MAINS_P2_OLD_DIR),
  mains("stim-2014", "stim", 2, 2014, "2015-08-18", "H06", 48, "MPSC-STI-Mains-2014-Paper-2", "MPSC-STI-Mains-2014-Paper-2-Final-Key", MAINS_P2_OLD_DIR),
  mains("asom-2014", "asom", 2, 2014, "2015-01-04", "S05", 40, "MPSC-ASO-Mains-2014-Paper-2", "MPSC-ASO-Mains-2014-Paper-2-Final-Key", MAINS_P2_OLD_DIR),
  mains("psim-2013", "psim", 2, 2013, "2013-12-08", "Z02", 48, "MPSC-PSI-Mains-2013-Paper-2", "MPSC-PSI-Mains-2013-Paper-2-Final-Key", MAINS_P2_OLD_DIR),
  mains("stim-2013", "stim", 2, 2013, "2014-06-05", "M04", 40, "MPSC-STI-Mains-2013-Paper-2", "MPSC-STI-Mains-2013-Paper-2-Final-Key", MAINS_P2_OLD_DIR),
  mains("asom-2013", "asom", 2, 2013, "2014-02-15", "J03", 48, "MPSC-ASO-Mains-2013-Paper-2", "MPSC-ASO-Mains-2013-Paper-2-Final-Key", MAINS_P2_OLD_DIR),
  mains("gcm-p1-2018", "gcm", 1, 2018, "2018-10-14", "B12", 20, "MPSC-Group-C-Mains-2018-Paper-1", "MPSC-Group-C-Mains-2018-Paper-1-Final-Key", MAINS_GROUP_C_DIR),
  mains("gcm-p1-2019", "gcm", 1, 2019, "2019-10-06", "O13", 24, "MPSC-Group-C-Mains-2019-Paper-1", "MPSC-Group-C-Mains-2019-Paper-1-Final-Key", MAINS_GROUP_C_DIR),
  mains("gcm-p1-2021", "gcm", 1, 2021, "2022-08-06", "Q15", 24, "MPSC-Group-C-Mains-2021-Paper-1", "MPSC-Group-C-Mains-2021-Paper-1-Final-Key", MAINS_GROUP_C_DIR),
  mains("gcm-p1-2022", "gcm", 1, 2022, "2023-02-04", "A17", 24, "MPSC-Group-C-Mains-2022-Paper-1", "MPSC-Group-C-Mains-2022-Paper-1-Final-Key", MAINS_GROUP_C_DIR),
  mains("gcm-p1-2023", "gcm", 1, 2023, "2023-12-17", "G18", 20, "MPSC-Group-C-Mains-2023-Paper-1", "MPSC-Group-C-Mains-2023-Paper-1-Final-Key", MAINS_GROUP_C_DIR),
  mains("gcm-p2-2023", "gcm", 2, 2023, "2023-12-17", "H18", 40, "MPSC-Group-C-Mains-2023-Paper-2", "MPSC-Group-C-Mains-2023-Paper-2-Final-Key", MAINS_GROUP_C_DIR),
  mains("gcm-p1-2024", "gcm", 1, 2024, "2025-09-21", "C21", 24, "MPSC-Group-C-Mains-2024-Paper-1", "MPSC-Group-C-Mains-2024-Paper-1-Final-Key", MAINS_GROUP_C_DIR),
  mains("gcm-p2-2024", "gcm", 2, 2024, "2025-09-21", "D21", 40, "MPSC-Group-C-Mains-2024-Paper-2", "MPSC-Group-C-Mains-2024-Paper-2-Final-Key", MAINS_GROUP_C_DIR),
  mains("gcm-p1-2025", "gcm", 1, 2025, "2026-07-12", "F25", 24, "MPSC-Group-C-Mains-2025-Paper-1", "MPSC-Group-C-Mains-2025-Paper-1-Final-Key", MAINS_GROUP_C_DIR),
  mains("gcm-p2-2025", "gcm", 2, 2025, "2026-07-12", "G25", 40, "MPSC-Group-C-Mains-2025-Paper-2", "MPSC-Group-C-Mains-2025-Paper-2-Final-Key", MAINS_GROUP_C_DIR),
];

/** Every paper this pipeline can load. `PAPERS` stays Group B & C only — the mock builder derives its sittings from it. */
export const ALL_PAPERS: Paper[] = [...PAPERS, ...SSP_PAPERS, ...SSP_CSAT_PAPERS, ...FSP_PAPERS, ...ASP_PAPERS, ...MAINS_PAPERS];

/** Every question of one exam that flip-public.ts must leave PRIVATE (Paper.holdPrivate). */
export function heldQuestions(exam: ExamKey): { sourceFile: string; n: number; reason: string }[] {
  return ALL_PAPERS.filter((p) => p.exam === exam).flatMap((p) =>
    Object.entries(p.holdPrivate ?? {}).map(([n, reason]) => ({ sourceFile: p.sourceFile, n: Number(n), reason }))
  );
}

// The owner's 2026-11-03 ruling on the 203 doubts in KEY_DOUBTS.md (notice + grace,
// key kept), folded into each paper's `notices` so every list above carries them.
// A notice on a question that already has one is a mistake, not a merge.
for (const [id, byQ] of Object.entries(KEY_DOUBT_NOTICES)) {
  const p = ALL_PAPERS.find((x) => x.id === id);
  if (!p) throw new Error(`KEY_DOUBT_NOTICES: no paper "${id}"`);
  const twice = Object.keys(byQ).filter((n) => p.notices?.[Number(n)]);
  if (twice.length) throw new Error(`KEY_DOUBT_NOTICES: ${id} Q${twice.join(", Q")} already has a notice`);
  p.notices = { ...p.notices, ...byQ };
}

/** The column of the 4-set key that applies to a paper's booklet (Set A unless `bookletSet` says otherwise). */
export const bookletSetIndex = (p: Paper): number => "ABCD".indexOf(p.bookletSet ?? "A");
export const QUESTIONS_PER_PAPER = 100;
export const questionCount = (p: Paper): number => p.questions ?? QUESTIONS_PER_PAPER;

/** The question numbers a transcription must cover: 1..N less any `omitted`. */
export function expectedNumbers(p: Paper): number[] {
  const out: number[] = [];
  for (let n = 1; n <= questionCount(p); n++) if (!p.omitted?.[n]) out.push(n);
  return out;
}

export function requirePaper(id: string | undefined): Paper {
  const p = ALL_PAPERS.find((x) => x.id === id);
  if (!p) throw new Error(`unknown paper "${id}" — one of: ${ALL_PAPERS.map((x) => x.id).join(", ")}`);
  return p;
}

export const DATA_DIR = join(process.cwd(), "scripts", "mpsc", "data");
export const dataPath = (id: string, kind: string) => join(DATA_DIR, `${id}.${kind}.json`);
