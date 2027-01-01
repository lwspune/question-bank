/**
 * Exam-context registry + pure URL/route resolvers used by the primary nav.
 *
 * The cookie-backed exam picker stores a stable slug (e.g. `"nda"`). UUIDs are
 * resolved at render time against the `exams` table by `loadActiveExam` so the
 * PYQs tab can emit `/browse?examId=<uuid>` without hard-coding ids in TS.
 *
 * Exams that don't have a `/guide` subtree yet fall back to the `/guide`
 * index. Notes route to a per-exam hub (`/notes/<slug>`) that lists every
 * notes subject for that exam (or an honest "coming soon" when none have
 * shipped) — derived from NOTES_CHAPTERS, so a new exam needs no new page.
 */
import type { AltLang, QuestionLang } from "@/lib/i18n/bilingual";

export type ExamSlug =
  | "nda"
  | "mht-cet"
  | "jee-mains"
  | "cds"
  | "foundation-course"
  | "neet"
  | "mh-hsc-12"
  | "cbse-6"
  | "cbse-7"
  | "cbse-8"
  | "cbse-9"
  | "cbse-10"
  | "cbse-11"
  | "cbse-12"
  | "isc-12"
  | "iiser-iat"
  | "icse-10"
  | "up-board-10"
  | "up-board-12"
  | "karnataka-12"
  | "bihar-12"
  | "bihar-10"
  | "mp-12"
  | "rajasthan-12"
  | "rajasthan-10"
  | "mp-10"
  | "karnataka-10"
  | "tamil-nadu-12"
  | "telangana-12"
  | "kerala-12"
  | "mh-sb-9"
  | "mh-sb-11"
  | "mh-ssc-10"
  | "worksheets-11-12"
  | "ipmat-indore"
  | "ipmat-rohtak"
  | "jipmat"
  | "mpsc-group-b-c"
  | "mpsc-state-services-prelims"
  | "mpsc-forest-service-prelims"
  | "mpsc-agriculture-service-prelims"
  | "mpsc-state-services-mains"
  | "mpsc-group-b-combined-mains"
  | "mpsc-group-c-combined-mains"
  | "mpsc-sti-mains"
  | "mpsc-aso-mains"
  | "mpsc-psi-mains"
  | "upsc-cse"
  | "afcat"
  | "ssc-cgl"
  | "ssc-cgl-tier-2"
  | "ssc-chsl"
  | "ssc-cpo"
  | "imat"
  | "enem"
  | "spi"
  | "uceed"
  | "ugc-net"
  | "rrb-ntpc"
  | "rrb-ntpc-undergraduate"
  | "capf-ac"
  | "rpsc-ras"
  | "bpsc-aedo"
  | "cuet-ug"
  | "jee-advanced"
  | "kcet"
  | "ap-eapcet-engineering"
  | "ap-eapcet-agriculture"
  | "ts-eapcet-engineering"
  | "ts-eapcet-agriculture"
  | "keam-engineering"
  | "keam-pharmacy"
  | "wbjee"
  | "nest"
  | "isi-bstat-bmath"
  | "cmi-entrance"
  | "cusat-cat"
  | "bitsat"
  | "gate-cs"
  | "ctet-paper-1"
  | "ctet-paper-2"
  | "clat"
  | "ailet"
  | "aissee-6"
  | "aissee-9"
  | "rms-cet-6"
  | "rms-cet-9"
  | "rimc"
  | "homi-bhabha-6"
  | "homi-bhabha-9"
  | "mh-scholarship-4"
  | "mh-scholarship-5"
  | "mh-scholarship-7"
  | "mh-scholarship-8";

/**
 * School boards the bank carries content for. NOT every exam has one — a
 * coaching/entrance exam (NDA, NEET, the Foundation Course) has no board.
 */
export type Board = "Maharashtra State Board" | "CBSE" | "CISCE" | "UP Board" | "Karnataka Board" | "Bihar Board" | "MP Board" | "Rajasthan Board" | "Tamil Nadu Board" | "Telangana Board" | "Kerala Board";

/** School class. */
export type Std = 6 | 7 | 8 | 9 | 10 | 11 | 12;

/**
 * The three stages a signed-in student's exam feed is built around
 * (EXAM_TIER_SPEC.md). A signed-in student sees their tier's exams first; the
 * rest collapse under "Other exams". Anonymous visitors see everything.
 */
export type ExamTier = "school" | "senior" | "graduate";

export const EXAM_TIERS: readonly ExamTier[] = ["school", "senior", "graduate"];

/**
 * What the student is aiming for (2026-11-09). The /browse landing groups its
 * exam list by it, and each exam card carries it. NOT the same axis as `tier`:
 * SPI is a Class 10 exam (tier "school") whose students are aiming for NDA, so
 * its goal is "defence". Labels and grouping: lib/exam/examGoals.ts.
 *
 * "science" is undergraduate ENGINEERING entrance (JEE, the state CETs; the
 * value kept its old name so stored data did not have to change). Owner,
 * 2026-12-14: it used to hold every Class 12 entrance exam, and the 19-exam
 * lump was split: NEET is "medical", the science institutes and design
 * (IISER, NEST, ISI, CMI, UCEED) are "research", CUET UG is "university".
 * "engineering" is the GRADUATE engineering exams (GATE).
 */
export type ExamGoal =
  | "boards"
  | "science"
  | "medical"
  | "research"
  | "university"
  | "government"
  | "defence"
  | "management"
  | "law"
  | "scholarship"
  | "engineering"
  | "teaching";

export const TIER_LABELS: Record<ExamTier, string> = {
  // From Class 4 (owner, 2026-12-05): the tier also holds the scholarship
  // and Sainik entrance exams (MH Scholarship Class 4, AISSEE Class 6).
  school: "Class 4–10",
  senior: "Class 11–12 & droppers",
  graduate: "Graduation & after",
};

export type ExamEntry = {
  /** URL-safe slug; the value stored in the `qb:exam` cookie. */
  slug: ExamSlug;
  /** Short label for the exam, e.g. on the /browse landing cards. */
  displayName: string;
  /** Canonical name in the `exams` DB table — used to resolve the UUID. */
  examName: string;
  /**
   * The exam's TYPICAL eligibility stage — one value. A student who targets
   * exams in two tiers (CDS + NDA is the common case) is handled by the union
   * rule in `resolveExamFeed`, which always shows a chosen target, NOT by
   * giving an exam a second tier here. Required, so a new exam cannot land
   * without one.
   */
  tier: ExamTier;
  /**
   * What the student is aiming for, one value (see ExamGoal). Every board exam
   * is "boards" and a family's members share one goal; tests/exam-goals.test.ts
   * holds both. Required, so a new exam cannot land without one.
   */
  goal: ExamGoal;
  /** `/guide/<slug>` subtree if shipped; null falls back to `/guide`. */
  guidesPath: string | null;
  /** Per-exam notes hub `/notes/<slug>`; null falls back to the `/notes` index. */
  notesPath: string | null;
  /**
   * Exam has NO past-year corpus — its bank is entirely `question_kind='practice'`
   * (e.g. the Foundation Course worksheets). `/browse` defaults the kind filter to
   * "practice" for it, so the default view isn't an empty PYQ list.
   */
  practiceOnly?: boolean;
  /**
   * The exam's Learn course (`/learn/<course>`): Concept Ladder's step-by-step lessons, copied
   * in (migration 0192, an experiment from 2026-10-27). The Learn tab goes there. Absent: the tab
   * (every visitor has one since 2026-10-28) goes to the /learn hub, which says lessons for the
   * exam are coming (lib/learn/comingSoon).
   */
  learnPath?: string;
  /**
   * A school-board exam (Maharashtra State Board, later CBSE, …) whose corpus is
   * a textbook laid out in book sections (Solved Examples → Exercise → …). These
   * get the `/board` reader — a book-faithful, exercise-by-exercise view keyed on
   * the section_* columns (migration 0043) — and the "Board" nav tab.
   */
  boardExam?: boolean;
  /**
   * Whole board papers on /question-papers WITHOUT a textbook corpus, so no
   * /board reader and no Board tab (`boardExam` gives both). UP Board
   * (2026-11-17) is the first: its papers are in, its textbook is NCERT's and
   * not ingested under it. Read through `hasQuestionPapers`.
   */
  pastPaperPages?: boolean;
  /**
   * A state board on /board WITHOUT textbook rows of its own (2026-12-07). Its
   * hub lists its chapters; `textbook` names the textbook board exam (same
   * class) whose NCERT book it follows, and each chapter page shows that book's
   * chapter (borrowed by name) with this board's past questions. Null = the
   * board prints its own books, so its chapters carry past questions only.
   * Never set beside `boardExam`. See lib/board/stateBoard.ts.
   *
   * `ownBooks`: subjects an NCERT board teaches from its OWN book (Karnataka
   * SSLC's Social Science, 2026-12-08). Those subjects borrow nothing: their
   * chapters carry past questions only, as on an own-books board.
   */
  stateBoard?: { textbook: "cbse-10" | "cbse-12" | null; ownBooks?: readonly string[] };
  /**
   * Exam has published mock tests (real PYQ papers served as timed, auto-graded
   * online tests at `/mock`). Drives the gated "Mocks" primary-nav tab — shown
   * only when the active exam actually has mocks, like Papers is member-gated.
   */
  hasMocks?: boolean;
  /**
   * The exam's PUBLIC corpus holds more than one `question_format` (migrations
   * 0041 + 0061) — MCQ alongside subjective and/or numeric. Drives whether the
   * `/browse` Format control is rendered at all: five exams are 100% MCQ, where
   * it could only ever be a no-op.
   *
   * A REGISTRY FLAG rather than a live count, and that was measured, not
   * assumed. The obvious implementation — one grouped aggregate per render
   * window — is a 49,372-row seq scan (~4.4s, 8,838 buffers) that EXCEEDS the
   * anon role's 3s statement_timeout, and splitting it per exam still leaves
   * JEE Mains at ~3.7s. Serving it would mean either an index on the most
   * heavily written table in the schema or raising a timeout, to decide whether
   * to draw a control. So it is declared here, where `practiceOnly` /
   * `boardExam` / `hasMocks` already live, and `tests/format-mix-registry`
   * re-measures it against the live bank on every prod-contract run so it
   * cannot silently rot. Both drift directions are benign — see
   * shouldShowFormatFilter, which pins the control on whenever the filter is
   * active and so can never strand a viewer with an invisible narrowing.
   */
  mixedFormats?: boolean;
  /**
   * The exam's papers print every question in Marathi AND English, and the bank
   * keeps both (migration 0118). Drives the language choice on the mock
   * instructions screen, which renders before any question is loaded — so it is
   * declared here, like `mixedFormats`, rather than counted per request.
   * Question-level surfaces (/browse, the runner, the review) do not read it:
   * they show the switch wherever a question actually carries a translation.
   */
  bilingual?: boolean;
  /**
   * Which second language a `bilingual` exam prints: Marathi when absent (MPSC,
   * MH SSC), Hindi for SSC (2026-10-20). Read through `examAltLang`.
   */
  secondLang?: AltLang;
  /**
   * The language a `bilingual` exam's questions open in before the reader has
   * chosen one. Absent = the language rule (`defaultLangFor`: a Hindi exam opens
   * in English, a Marathi one in both). UP Board declares "hi": its readers are
   * Hindi-medium (owner, 2026-11-17). Read through `examDefaultLang`; a page
   * passes it to its questions with QuestionLangDefaultProvider.
   * tests/exam-default-lang.test.ts holds it to one of the exam's own languages.
   */
  defaultLang?: QuestionLang;
  /**
   * The exam's PAST PAPERS (published `pyq` + `full` mocks) carry worked
   * solutions, not just answers: nine in ten questions or more. Decides whether
   * its past-paper list (/mock/exam/<slug>/download) is titled "with Solutions"
   * or "with Answers" (2026-10-15). Declared rather than counted per request
   * because counting means reading every question on every paper;
   * tests/past-paper-solutions-registry.test.ts re-measures it daily in BOTH
   * directions. Absent means "answers": a new exam under-claims until checked.
   */
  pastPaperSolutions?: boolean;
  /**
   * How many of the exam's PUBLIC questions carry a worked solution, when not
   * nearly all: "some" (25-90%) or "none" (under 25%). Absent means "all" (90%+).
   * Decides whether its exam page and chapter landing pages promise "worked
   * solutions" (lib/exam/solutionClaim.ts). Declared, because counting means
   * reading the whole bank per request; tests/solution-coverage-registry.test.ts
   * re-measures it daily in both directions. Measured 2026-10-23.
   */
  solutionCoverage?: "some" | "none";
  /**
   * This exam has NO PUBLIC questions — it is ingested-but-private, or not yet
   * ingested at all. It is kept in the registry (so its routes, flags and
   * grouping are declared in one place and the launch is a one-line edit), but
   * it must NOT be offered to a student as a target exam: that choice is
   * persisted to `student_profiles.target_exams` and then steers `/drill`, the
   * mock recommendations and the report email, so picking an empty exam sets a
   * target that resolves to nothing everywhere, with no error to explain it.
   *
   * A LIVE DEFECT, NOT A PRECAUTION: `isc-12` shipped here and rendered as a
   * chip on /welcome + /account while its `examName` resolved to no `exams` row
   * at all. The flag is what removes that chip.
   *
   * HAND-DECLARED, like `mixedFormats` above and for the same reason — the chip
   * list is a module-level const built from static TS, with no request in which
   * to count rows. A declared fact rots, so `tests/exam-registry-content` is
   * the standing probe: it re-measures this against the live bank on every
   * prod-contract run and fails in BOTH directions (flag stale after a PUBLIC
   * flip; flag missing on an exam that has quietly emptied).
   *
   * NOT the same thing as being absent from the registry. `UPSC CSE (Prelims)`
   * is deliberately not here at all, because none of it will ever be
   * student-visible; this flag is for an exam that is on its way in.
   */
  noPublicContent?: boolean;
  /**
   * Keep this exam's figures out of image search: its `/questions` pages carry
   * `noimageindex` (seo/examRobots), and stay indexed otherwise. For papers whose
   * figures include third-party images, such as UCEED's artworks, logos and
   * product photos (owner, 2026-11-03). tests/exam-robots.test.ts holds every
   * page that shows questions to it.
   */
  noImageIndex?: boolean;
  /**
   * `"intl"`: an international exam, served only on intl.pyqvault.com (2026-10-30,
   * NICHE_SITES_SPEC.md). Absent = a PYQ Vault exam on www. Lookups by slug or
   * name still find an intl exam (its own pages and the mock engine need it);
   * every LIST shown on www reads `PYQVAULT_EXAMS`, which leaves it out.
   */
  site?: "intl";
  /**
   * An intl exam with published daily homework plans (2026-11-17, IMAT first):
   * the intl header shows a Homework tab and /homework on intl goes to this
   * exam's homework page. Read by intl only, because its header renders from
   * the path and cannot read the database; www lists its plans from the DB.
   * Set it in the same change that publishes the exam's first plan.
   */
  homework?: boolean;
  /**
   * The pass that covers this exam (2026-10-30, migration 0204, mirrored by
   * `exams.pass_scope`). Absent = the www Premium Pass (`mocks`). Every intl
   * exam names its own, so a www pass never unlocks it and its price can differ
   * (tests/billing-exam-pass.test.ts). Read through `passScopeForExam`.
   * `"free"` (migration 0210): no pass needed. ENEM alone since 2026-12-16
   * (migration 0357); the Indian Class 4-10 exams were free from 2026-11-02.
   */
  passScope?: "imat" | "mcat" | "free";
  /**
   * A NON-BOARD presentation family — the generic sibling of `board`+`std`.
   *
   * IPMAT is three separate exams (Indore, Rohtak, Jammu) that a student thinks
   * of as one thing, exactly as CBSE 11/12 are. But they are neither a board
   * nor a class, so they cannot use `board`+`std`, and overloading `board` to
   * carry "IPMAT" would make that field lie for every non-board family after.
   *
   * Declare `family`+`familyLabel` together; an entry that declares only one
   * falls through to a flat picker entry rather than forming a broken family.
   * Members order by their position in this registry, since there is no class
   * number to sort on — so the order below IS the order students see.
   */
  family?: string;
  /** This exam's label inside its `family` ("Indore"). See `family`. */
  familyLabel?: string;
  /**
   * The NOUN for the control that picks between this family's members
   * ("Institute"). It describes the family, so every member declares the same
   * value. Board families omit it and default to "Class".
   *
   * It exists because that control's label was hardcoded "Class" — true while
   * every family was a school ladder, and a lying label the moment one wasn't:
   * IPMAT's members are institutes, so "Class → Indore" would be wrong.
   */
  familyAxis?: string;
  /**
   * An optional MIDDLE level inside a `family`: the stage this exam belongs to
   * ("Prelims" / "Mains"). MPSC is one family a student reads as
   * MPSC -> Prelims/Mains -> exam, so its members declare a stage and the picker
   * renders a Stage control between the family and the exam. Stages order by
   * their first member's registry position, so the order below is the order
   * students see. A family whose members declare no stage (IPMAT, the boards)
   * is unchanged. See lib/exam/examFamily.
   */
  familyStage?: string;
  /**
   * The board+class this exam IS. The `exams` table conflates the two into one
   * row ("Maharashtra State Board Class 10"), so this registry is the ONLY place
   * they can be separated — which is what lets the written-paper builder offer
   * independent Board and Std dropdowns.
   *
   * Declare both or neither (asserted in tests). Omit for coaching/entrance
   * exams: NDA and NEET aren't board exams at all, and the Foundation Course
   * spans Class 9 AND 10, so it is a course, not a (board, std) pair.
   */
  board?: Board;
  std?: Std;
  /**
   * A practice COURSE (a worksheet bank), not an exam anyone sits. It lives in
   * the registry because its questions need an exam row, but the profile
   * pickers list it under "Practice courses", never as a target exam
   * (lib/profile/examChoices examChipsForStage, 2026-10-05).
   */
  course?: boolean;
  /**
   * Overrides the derived `Class <std>` label used by the grouped exam pickers
   * (see lib/exam/examFamily). Set ONLY where a board names its years something
   * students actually say and search for — Maharashtra's SSC (10) and HSC (12).
   * Everywhere else the label is derived, so there is nothing to keep in sync.
   *
   * This is a label for the CLASS WITHIN ITS FAMILY, not a replacement for
   * `displayName`, which still names the exam standalone (chips, cards, the
   * /browse active-filter chip).
   */
  classLabel?: string;
};

export const EXAM_REGISTRY: readonly ExamEntry[] = [
  {
    slug: "nda",
    tier: "senior",
    goal: "defence",
    displayName: "NDA",
    examName: "NDA",
    guidesPath: "/guide/nda",
    notesPath: "/notes/nda", // exam hub: lists Maths + Physics + Biology notes
    hasMocks: true, // 18 NDA Maths Paper I mocks published at /mock
    pastPaperSolutions: true,
    learnPath: "/learn", // Concept Ladder's NDA Maths (2026-11-22), Physics and Chemistry (2026-11-27): the hub
    // UPSC prints NDA in English and Hindi: Maths + GAT Part B of every
    // sitting 2017-I to 2026-II carry the Hindi print as a translation
    // (scripts/nda-hindi/). GAT English (Q1-50) has no Hindi and stays English.
    // No defaultLang: the language rule opens a Hindi exam in English, like SSC.
    bilingual: true,
    secondLang: "hi",
  },
  {
    slug: "mht-cet",
    tier: "senior",
    goal: "science",
    displayName: "MHT-CET",
    examName: "MHT-CET",
    guidesPath: "/guide/mht-cet", // hub: MHT-CET Maths + Physics (Template C) + Chemistry (execution-mode strands)
    notesPath: "/notes/mht-cet", // exam hub: MHT-CET Maths notes
    learnPath: "/learn", // Learn: Maths, Physics, Chemistry (2026-11-27), its own courses
    hasMocks: true, // 60 mocks: Paper I (Maths) + Paper II (Phy & Chem) per sitting
    pastPaperSolutions: true,
  },
  {
    slug: "jee-mains",
    tier: "senior",
    goal: "science",
    displayName: "JEE Mains",
    examName: "JEE Mains", // must match the `exams` DB row exactly
    mixedFormats: true, // Section-B NAT: 2,900 numeric alongside 7,593 MCQ
    hasMocks: true, // 24 Paper 1 mocks (2025+2026 shifts) published at /mock
    pastPaperSolutions: true,
    guidesPath: "/guide/jee-mains", // hub: JEE Mains Maths (Template C, tiers on recent weight, 2026-09-30)
    notesPath: "/notes/jee-mains", // exam hub: "coming soon" until JEE notes ship
    learnPath: "/learn", // Learn: Maths, Physics, Chemistry (2026-11-27), its own courses
  },
  {
    slug: "jee-advanced",
    // JEE (Advanced), the IITs' entrance after JEE Main: two 3-hour papers a year, each
    // Maths, Physics and Chemistry, read from the organising IIT's own papers and keyed from
    // its FINAL key (scripts/jee-adv/). Chapters use JEE Mains' names (owner, 2026-12-08), so
    // the two exams' maps line up. Added 2026-12-09 on the owner's call.
    tier: "senior",
    goal: "science",
    displayName: "JEE Advanced",
    examName: "JEE Advanced", // must match the `exams` DB row exactly
    mixedFormats: true, // multiple-correct (msq) and numerical answers beside single-correct MCQs
    // One timed mock per paper (jee-advanced-<year>-paper-<n>, 180 marks, 3 h), MOCKS.md.
    hasMocks: true,
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "kcet",
    // KCET (KEA's UGCET), Karnataka's engineering and professional-course entrance: Physics,
    // Chemistry and Mathematics, each its own 60-question, 80-minute paper (+1, no penalty).
    // KEA posts keys only, never the paper, so the questions are read from ExamGOAL's typed copy
    // (owner, 2026-12-08) and keyed from KEA's own final key for the version that copy follows
    // (scripts/kcet/). Chapters: JEE Mains' names plus four NCERT chapters. Added 2026-12-09.
    tier: "senior",
    goal: "science",
    displayName: "KCET",
    examName: "KCET", // must match the `exams` DB row exactly
    // One timed mock per subject paper (kcet-<year>-<subject>, 60 marks, 80 min), MOCKS.md.
    hasMocks: true,
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "ap-eapcet-engineering",
    // AP EAPCET (APSCHE, Andhra Pradesh), Engineering stream: one 160-question, 180-minute
    // paper (Mathematics 80, Physics 40, Chemistry 40), +1 and no penalty. Read from APSCHE's
    // own master papers of May 2026, one per shift, each printing every question in English
    // and Telugu with its preliminary key ticked (scripts/ap-eapcet/). Telugu is stored as a
    // translation (migration 0339). Added 2026-12-09.
    tier: "senior",
    goal: "science",
    displayName: "AP EAPCET Engineering",
    examName: "AP EAPCET Engineering", // must match the `exams` DB row exactly
    // One picker family with Agriculture & Pharmacy (owner, 2026-12-09).
    family: "AP EAPCET",
    familyLabel: "Engineering",
    familyAxis: "Stream",
    bilingual: true,
    secondLang: "te",
    // Most readers sit the paper in English: open in English, Telugu one tap away.
    defaultLang: "en",
    hasMocks: true, // one mock per shift (ap-eapcet-engineering-2026-*)
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "ap-eapcet-agriculture",
    // AP EAPCET, Agriculture and Pharmacy stream: 160 questions in 180 minutes (Botany 40,
    // Zoology 40, Physics 40, Chemistry 40), +1 and no penalty; APSCHE's master papers of
    // 19-20 May 2026 with Telugu, as the Engineering entry above. Added 2026-12-09.
    tier: "senior",
    goal: "science",
    displayName: "AP EAPCET Agriculture & Pharmacy",
    examName: "AP EAPCET Agriculture and Pharmacy", // must match the `exams` DB row exactly
    family: "AP EAPCET",
    familyLabel: "Agriculture & Pharmacy",
    familyAxis: "Stream",
    bilingual: true,
    secondLang: "te",
    defaultLang: "en",
    hasMocks: true, // one mock per shift (ap-eapcet-agriculture-2026-*)
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "ts-eapcet-engineering",
    // TS EAPCET (TGCHE, Telangana; TG EAPCET since 2024), Engineering stream: the AP shape exactly
    // (160 questions in 180 minutes: Mathematics 80, Physics 40, Chemistry 40; +1, no penalty).
    // TGCHE's master papers of 2025 and 2026 with their FINAL key ticked, English and Telugu,
    // read from AglaSem's re-hosted page images (scripts/ap-eapcet/, tspages.py). Telugu is a
    // translation (migration 0339). Added 2026-12-10.
    tier: "senior",
    goal: "science",
    displayName: "TS EAPCET Engineering",
    examName: "TS EAPCET Engineering", // must match the `exams` DB row exactly
    family: "TS EAPCET",
    familyLabel: "Engineering",
    familyAxis: "Stream",
    bilingual: true,
    secondLang: "te",
    defaultLang: "en",
    hasMocks: true, // one mock per shift (ts-eapcet-engineering-*)
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "ts-eapcet-agriculture",
    // TS EAPCET, Agriculture and Pharmacy stream: Botany 40, Zoology 40, Physics 40, Chemistry 40,
    // 180 minutes, +1, no penalty; TGCHE's master papers with Telugu, as the Engineering entry.
    // Added 2026-12-10.
    tier: "senior",
    goal: "science",
    displayName: "TS EAPCET Agriculture & Pharmacy",
    examName: "TS EAPCET Agriculture and Pharmacy", // must match the `exams` DB row exactly
    family: "TS EAPCET",
    familyLabel: "Agriculture & Pharmacy",
    familyAxis: "Stream",
    bilingual: true,
    secondLang: "te",
    defaultLang: "en",
    hasMocks: true, // one mock per shift (ts-eapcet-agriculture-*)
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "keam-engineering",
    // KEAM (CEE Kerala), Engineering: one computer-based paper per shift, 150 questions in 180
    // minutes (Mathematics 75, Physics 45, Chemistry 30), five options, +4 / -1. Read from CEE's
    // FINAL answer keys of 2024-2026, which print every question with its answer
    // (scripts/keam/). Added 2026-12-11.
    tier: "senior",
    goal: "science",
    displayName: "KEAM Engineering",
    examName: "KEAM Engineering", // must match the `exams` DB row exactly
    family: "KEAM",
    familyLabel: "Engineering",
    familyAxis: "Stream",
    hasMocks: true, // one mock per shift (keam-engineering-*)
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "keam-pharmacy",
    // KEAM (CEE Kerala), B.Pharm: one paper per shift, 75 questions in 90 minutes (Physics and
    // Chemistry; 2024 printed Physics 45 + Chemistry 30, 2025-2026 Chemistry 45 + Physics 30),
    // five options, +4 / -1. CEE's FINAL answer keys, as the Engineering entry. Added 2026-12-11.
    tier: "senior",
    goal: "science",
    displayName: "KEAM Pharmacy",
    examName: "KEAM Pharmacy", // must match the `exams` DB row exactly
    family: "KEAM",
    familyLabel: "Pharmacy",
    familyAxis: "Stream",
    hasMocks: true, // one mock per shift (keam-pharmacy-*)
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "wbjee",
    // WBJEE (WBJEEB, West Bengal): two booklets a sitting, each 100 marks in 2 hours, printed in
    // English and then Bengali: Mathematics (75 q) and Physics + Chemistry (80 q), in three
    // categories (+1/-1/4, +2/-1/2, and +2 multiple-select with proportional credit and no
    // penalty). WBJEEB's own booklets, keyed from its FINAL keys (2022-2025); 2019 and 2020 had
    // no key, so their answers are derived. Bengali is a translation (migration 0343).
    // Added 2026-12-11.
    tier: "senior",
    goal: "science",
    displayName: "WBJEE",
    examName: "WBJEE", // must match the `exams` DB row exactly
    bilingual: true,
    secondLang: "bn",
    defaultLang: "en",
    hasMocks: true, // one mock per booklet (wbjee-<year>-maths, wbjee-<year>-physics-chemistry)
    mixedFormats: true, // category III is multiple-select (msq) beside single-correct MCQs
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "cds",
    tier: "graduate",
    goal: "defence",
    displayName: "CDS",
    examName: "CDS", // must match the `exams` DB row exactly
    guidesPath: "/guide/cds", // hub: CDS Maths (Template C, 2026-09-29)
    notesPath: "/notes/cds", // exam hub: live since 2026-09-15 (Mathematics — Number System)
    hasMocks: true, // CDS English mocks (2017-I … 2026-I) published at /mock
    pastPaperSolutions: true,
    // UPSC prints CDS Elementary Mathematics and General Knowledge in English
    // and Hindi: every sitting 2016-II to 2026-II carries the Hindi print as a
    // translation (scripts/cds-hindi/). The English paper has no Hindi.
    // No defaultLang: the language rule opens a Hindi exam in English, like NDA.
    bilingual: true,
    secondLang: "hi",
  },
  {
    slug: "foundation-course",
    tier: "school",
    goal: "defence",
    displayName: "Foundation",
    examName: "Foundation Course", // must match the `exams` DB row exactly
    // solutionCoverage absent = "all": 2644/2852 = 92.7% solved (measured 2026-11-17)
    guidesPath: null, // no /guide subtree — falls back to the index
    notesPath: "/notes/foundation-course", // exam hub: "coming soon" until notes ship
    practiceOnly: true, // worksheet-only corpus → /browse defaults to the Practice view
    course: true, // NDA Foundation worksheets: a course, not an exam
  },
  {
    slug: "neet",
    tier: "senior",
    goal: "medical",
    displayName: "NEET",
    examName: "NEET", // must match the `exams` DB row exactly
    guidesPath: null, // no /guide subtree yet — falls back to the index
    notesPath: "/notes/neet", // exam hub: "coming soon" until NEET notes ship
    learnPath: "/learn", // Learn: Physics, Chemistry (2026-11-27), Biology (2026-12-23)
    hasMocks: true, // 8 NEET (UG) mocks (2021-2026 + 2 Re-NEET) published at /mock
    pastPaperSolutions: true,
  },
  {
    // Italy's English-medium medical admission test, on PYQ Vault since
    // 2026-10-20 for every visitor (NICHE_SITES_SPEC.md, top note). Five
    // options a question (migration 0140).
    slug: "imat",
    tier: "senior", // sat after Class 12, like NEET
    goal: "science",
    displayName: "IMAT",
    examName: "IMAT", // must match the `exams` DB row exactly
    guidesPath: null,
    notesPath: "/notes/imat", // 46 chapters, its own registry (lib/sites/imat/notes)
    // PUBLIC: the 681 original twins and, since the owner settled D1
    // (2026-10-23), the 240 ministry questions of 2023-2026; 2011-2022 are
    // publish_blocked forever. `practiceOnly` is KEPT although PYQs now exist,
    // the cbse-10 call: landing pages count the default kind, a chapter needs 15
    // (MIN_QUESTIONS_FOR_LANDING), and 240 PYQs over 45 chapters clear it in 3,
    // so dropping the flag would remove 17 of 20 live chapter landing pages
    // (measured 2026-10-23). The PYQs are reached through the mocks and the
    // /browse PYQ toggle. Revisit when chapters hold 15+ PYQs.
    practiceOnly: true,
    hasMocks: true, // 4 past papers (2023-2026) + 7 practice papers, 2026-10-23
    // Worked solutions on all 240 ministry questions since 2026-10-23 (the ministry
    // publishes answers only; ours were written blind and checked against its key).
    pastPaperSolutions: true,
    // On intl.pyqvault.com, not www, since 2026-10-30 (owner): international
    // students should see no Indian exam, and www's lists leave it out.
    site: "intl",
    // Daily homework from the 2023-2026 papers, on screen only (2026-11-17).
    homework: true,
    // Its own pass (2026-10-30): $19, or Rs 999 for buyers in India.
    passScope: "imat",
  },
  {
    // ENEM (Brazil's national secondary-school exam, the entrance to its
    // universities), 2026-11-15: Day 2 Natural Sciences + Mathematics, the
    // last five years (owner: "will help gauge interest"). INEP publishes
    // every paper and key; questions are official acts (Lei 9.610 art. 8 IV)
    // and the adapted texts inside keep their printed credit (art. 46 III).
    // Pipeline and source: scripts/enem/. Five options a question, A-E.
    slug: "enem",
    tier: "senior", // sat at the end of secondary school
    goal: "science",
    displayName: "ENEM",
    examName: "ENEM", // must match the `exams` DB row exactly
    guidesPath: null,
    notesPath: null,
    hasMocks: true,
    // Worked solutions in Portuguese, written blind and checked against INEP's key.
    pastPaperSolutions: true,
    site: "intl",
    // Free while it measures interest (owner): every limit lets it through and
    // no pass is offered (0210's 'free' pass name).
    passScope: "free",
    // Its figures include third-party photos and charts (credited in print).
    noImageIndex: true,
    // `noPublicContent` came off on 2026-11-15 with the push that let the 450
    // rows (2021-2025, committed PRIVATE that day) go PUBLIC.
  },
  {
    slug: "mh-hsc-12",
    tier: "senior",
    goal: "boards",
    displayName: "MH HSC 12",
    examName: "Maharashtra HSC Class 12", // must match the `exams` DB row exactly
    classLabel: "Class 12 (HSC)", // grouped pickers: HSC is what Maharashtra students say
    mixedFormats: true, // 2,582 subjective vs 268 MCQ
    guidesPath: null, // no /guide subtree yet — falls back to the index
    notesPath: "/notes/mh-hsc-12", // exam hub: "coming soon" until notes ship
    hasMocks: true, // 43 chapter tests published 2026-10-06 (no full-paper mocks: see the caveat below)
    // NOT practiceOnly since 2026-08-13: Class 12 IS a board year and the board
    // PYQ corpus is now in — 317 questions across ALL 15 Maths chapters, every
    // sitting 2015-2025 (no 2021, the exams were cancelled). The flag tracks
    // whether an exam HAS past-year questions, not which corpus is larger; the
    // textbook side is still ~8x bigger and reachable on the /browse toggle.
    // Same call as mh-ssc-10, which is not practiceOnly for the same reason.
    // Caveat worth knowing before reading the PYQ view as complete: the source
    // is a chapterwise compilation, not reconstructed sittings — coverage runs
    // 38-45 of the 44 questions in a paper — so it cannot back a /mock sitting.
    boardExam: true, // gets the /board reader + the "Board" nav tab
    board: "Maharashtra State Board",
    std: 12,
    learnPath: "/learn", // Learn: Maths (2026-10-27 experiment), Physics, Chemistry, Biology (2026-11-27)
  },
  {
    slug: "cbse-9",
    tier: "school",
    goal: "boards",
    displayName: "CBSE Class 9",
    examName: "CBSE Class 9", // must match the `exams` DB row exactly
    guidesPath: null, // no /guide subtree
    notesPath: "/notes/cbse-9", // exam hub: "coming soon" until notes ship
    practiceOnly: true, // the new NCERT textbooks (2024-2026 editions); not a board year, so no PYQs
    boardExam: true, // textbook content: gets the /board reader + the "Board" nav tab
    board: "CBSE",
    std: 9,
    mixedFormats: true, // written questions with some four-option MCQs
  },
  {
    slug: "cbse-8",
    tier: "school",
    goal: "boards",
    displayName: "CBSE Class 8",
    examName: "CBSE Class 8", // must match the `exams` DB row exactly
    guidesPath: null, // no /guide subtree
    notesPath: "/notes/cbse-8", // exam hub: "coming soon" until notes ship
    practiceOnly: true, // the new NCERT textbooks (2024-2026 editions); not a board year, so no PYQs
    boardExam: true, // textbook content: gets the /board reader + the "Board" nav tab
    board: "CBSE",
    std: 8,
    mixedFormats: true, // written questions with some four-option MCQs
  },
  {
    slug: "cbse-7",
    tier: "school",
    goal: "boards",
    displayName: "CBSE Class 7",
    examName: "CBSE Class 7", // must match the `exams` DB row exactly
    guidesPath: null, // no /guide subtree
    notesPath: "/notes/cbse-7", // exam hub: "coming soon" until notes ship
    practiceOnly: true, // the new NCERT textbooks (2024-2026 editions); not a board year, so no PYQs
    boardExam: true, // textbook content: gets the /board reader + the "Board" nav tab
    board: "CBSE",
    std: 7,
    mixedFormats: true, // written questions with some four-option MCQs
  },
  {
    slug: "cbse-6",
    tier: "school",
    goal: "boards",
    displayName: "CBSE Class 6",
    examName: "CBSE Class 6", // must match the `exams` DB row exactly
    guidesPath: null, // no /guide subtree
    notesPath: "/notes/cbse-6", // exam hub: "coming soon" until notes ship
    practiceOnly: true, // the new NCERT textbooks (2024-2026 editions); not a board year, so no PYQs
    boardExam: true, // textbook content: gets the /board reader + the "Board" nav tab
    board: "CBSE",
    std: 6,
    mixedFormats: true, // written questions with some four-option MCQs
  },
  {
    slug: "cbse-10",
    tier: "school",
    goal: "boards",
    displayName: "CBSE Class 10",
    examName: "CBSE Class 10", // must match the `exams` DB row exactly
    guidesPath: null, // no /guide subtree yet — falls back to the index
    notesPath: "/notes/cbse-10", // exam hub: "coming soon" until notes ship
    //
    // `practiceOnly` HERE IS A "NOT YET", NOT THE PERMANENT PROPERTY IT IS FOR
    // cbse-11. Class 10 IS a board year, so this exam CAN carry CBSE Class 10
    // board PYQs later, exactly as cbse-12 did — and dropping the flag then is
    // not cosmetic: `listChapterLandings` derives `kind = practiceOnly ?
    // "practice" : "pyq"`, so it also switches every chapter landing page from
    // textbook questions to board PYQs. Measure the landing-page impact before
    // dropping it (scripts/cbse-12-pyq/flip-impact.ts is the precedent).
    //
    // The board PYQs (Maths Standard + Science, 2022-2026, 3,415 rows) went
    // PUBLIC on 2026-10-15 and the flag was KEPT on the owner's call: measured
    // that day, dropping it would remove 5 live Social Science landing pages
    // (Development, Sectors of the Indian Economy, Money and Credit,
    // Globalisation and the Indian Economy, Consumer Rights), which have
    // textbook questions but no board PYQs. The PYQs are reached through the
    // /browse PYQ toggle and the chapter tests meanwhile. Revisit once those
    // chapters have PYQs, or once a landing page can fall back to textbook
    // questions per chapter.
    practiceOnly: true,
    hasMocks: true, // 27 chapter tests (Maths 14, Science 13) published 2026-10-15
    boardExam: true, // NCERT textbook content → gets the /board reader + the "Board" nav tab
    board: "CBSE",
    std: 10,
    //
    // `mixedFormats` ADDED 2026-09-18 WITH Ch.14 Probability's PUBLIC flip, and
    // the sequencing is the point: tests/format-mix-registry.test.ts fails an
    // exam flagged mixed whose bank holds only one format, so the flag can never
    // go in ahead of the rows. Through Ch.1, Ch.6, Ch.12 and Ch.13 this corpus
    // was 100% subjective and the flag was correctly ABSENT.
    //
    // The trigger was Ex 14.1 Q4 — "Which of the following cannot be the
    // probability of an event?" with (A) 2/3, (B) −1.5, (C) 15%, (D) 0.7 —
    // a genuine four-option MCQ with rival ANSWERS, not one of the sub-part
    // either/or lists that produced the Class-11 near-misses (see that entry
    // below). It was predicted from Ch.8 / Ch.10, which carry the book's other
    // MCQs; Ch.14 simply got there first. ~7 MCQs exist in the whole book
    // against ~600 subjective items, so this exam is mixed by a hair — which is
    // exactly the case the standing probe exists to keep honest.
    mixedFormats: true,
  },
  {
    slug: "cbse-11",
    tier: "senior",
    goal: "boards",
    displayName: "CBSE Class 11",
    examName: "CBSE Class 11", // must match the `exams` DB row exactly
    guidesPath: null, // no /guide subtree yet — falls back to the index
    notesPath: "/notes/cbse-11", // exam hub: "coming soon" until notes ship
    learnPath: "/learn", // Learn: Maths, Physics, Chemistry (2026-11-27)
    practiceOnly: true, // NCERT textbook corpus; Class 11 is not a board year, so this exam can NEVER carry PYQs (the mh-sb-11 shape, unlike cbse-12 where CBSE PYQs are a later phase)
    boardExam: true, // NCERT textbook content → gets the /board reader + the "Board" nav tab
    board: "CBSE",
    std: 11,
    mixedFormats: true, // 1,612 subjective vs 5 MCQ (re-measured 2026-09-08, Physics complete)
    //
    // THE HISTORY MATTERS HERE, because this flag was once wrong in a way that
    // looked permanent. It read "NO mixedFormats — and unlike the other board
    // corpora that is a PERMANENT property, not a 'not yet'", on a measurement
    // of the NCERT Class 11 **Maths** book, which genuinely contains ZERO MCQs
    // (no "Choose the correct answer" instruction anywhere, no four-option run
    // in any of its 14 chapters) against 29 in Class 12 Maths.
    //
    // That claim was measured on one SUBJECT while this flag is EXAM-scoped.
    // PHYSICS landed on this exam on 2026-09-07 and does contain genuine
    // four-option MCQs, so the "permanent" property lasted exactly as long as
    // the exam had one subject. Predicted here before it happened, then
    // triggered by Ch.4 Laws of Motion Ex 4.4 (the net centripetal force on a
    // particle whirled on a string) — NOT by the Ch.5 questions 5.9/5.10 the
    // earlier note named, though those are real MCQs too and are still to come.
    //
    // Two near-misses worth keeping, because both look like MCQs and are not:
    // "Choose the correct alternative" in Ch.2/Ch.7 (and Class 12 Ch.12) heads
    // a SUB-PART list where each (a)/(b)/(c)/(d) carries its own inline either/or
    // ("increases/decreases with increasing altitude"); and Ch.6 Q6.1 lists
    // "(i) sphere, (ii) cylinder, (iii) ring, (iv) cube" inside one subjective
    // question. Key on whether the four alternatives are RIVAL ANSWERS, never on
    // the instruction line or the label shape.
    //
    // tests/format-mix-registry.test.ts re-measures this against the live bank
    // in both directions.
  },
  {
    slug: "cbse-12",
    tier: "senior",
    goal: "boards",
    displayName: "CBSE Class 12",
    examName: "CBSE Class 12", // must match the `exams` DB row exactly
    mixedFormats: true, // 760 MCQ vs 2,696 subjective (re-measured 2026-09-08, Physics complete)
    guidesPath: null, // no /guide subtree yet — falls back to the index
    notesPath: "/notes/cbse-12", // exam hub: "coming soon" until notes ship
    hasMocks: true, // 37 chapter tests published 2026-10-06
    // NOT practiceOnly since 2026-08-21: Class 12 IS a board year and the board
    // PYQ corpus is in — 1,766 questions from all 78 papers of 2022-2026, beside
    // the 1,414 NCERT textbook rows on the SAME chapters, separated by
    // `question_kind`. The mh-ssc-10 / mh-hsc-12 shape.
    //
    // Dropping the flag is not cosmetic: `listChapterLandings` derives
    // `kind = practiceOnly ? "practice" : "pyq"`, so it also switches all 13
    // chapter landing pages from textbook questions to board PYQs. Measured
    // before the change (scripts/cbse-12-pyq/flip-impact.ts): 12 chapters keep
    // their page, Application of Integrals GAINS one (14 textbook rows, below
    // the threshold, against 74 PYQs), and NONE loses one — so no indexed URL
    // disappears.
    boardExam: true, // textbook content → keeps the /board reader + "Board" nav tab
    board: "CBSE",
    std: 12,
    learnPath: "/learn", // Learn: Maths (2026-10-27 experiment), Physics, Chemistry (2026-11-27), Biology (2026-12-23)
  },
  {
    slug: "isc-12",
    tier: "senior",
    goal: "boards",
    displayName: "ISC Class 12",
    examName: "ISC Class 12", // must match the `exams` DB row exactly
    guidesPath: null, // no /guide subtree yet — falls back to the index
    notesPath: "/notes/isc-12", // exam hub: "coming soon" until notes ship
    // NOT practiceOnly: Class 12 IS a board year and this corpus is PYQ-only by
    // construction — CISCE's own past papers (question_kind='pyq'). Unlike
    // cbse-12, there is no textbook layer here to default to, so the flag would
    // be wrong in both directions.
    //
    // ⚠ NOT boardExam — AND "ISC is a school board, so boardExam: true" IS THE
    // WRONG INFERENCE. The flag tracks whether an exam has a TEXTBOOK-STRUCTURED
    // corpus (the `section_kind`/`section_seq` book axis behind the /board
    // reader), not whether the exam belongs to a board. That distinction is
    // recorded in the mh-ssc-10 entry above, which flipped to true only when its
    // Balbharati textbook layer landed — six days AFTER its PYQs did. ISC ships
    // papers and no textbook, and board:lint iterates BOARD_EXAMS over
    // question_kind='practice' rows. If an ISC textbook corpus is ever
    // ingested, flip this then, not now.
    //
    // /board comes through `stateBoard` instead (2026-12-07, owner chose the
    // NCERT mode): ISC follows the NCERT syllabus closely and 30 of its 39
    // chapters (193 of 257 questions) carry an NCERT chapter's name, so each
    // shows cbse-12's chapter beside ISC's past questions; the other 9 are
    // listed apart, past questions only. Whole papers on /question-papers
    // (scripts/cisce-pyq/paper.ts, built by papers:build).
    pastPaperPages: true,
    stateBoard: { textbook: "cbse-12" },
    //
    // mixedFormats from the LIVE count at the first ingest (2026-10-30: 59 MCQ
    // vs 198 subjective PUBLIC across 2025 + 2026 PCM), never from the papers:
    // tests/format-mix-registry measures it against the bank in both directions.
    mixedFormats: true,
    // `noPublicContent` came off on 2026-10-30 when the 257 rows went PUBLIC.
    // Until then this exam rendered as a /welcome + /account chip while its
    // examName resolved to no `exams` row at all; tests/exam-chips-guard pins it.
    board: "CISCE",
    std: 12,
    // With icse-10 below, CISCE is a real picker family (groupExamFamilies).
  },
  {
    slug: "icse-10",
    tier: "school",
    goal: "boards",
    displayName: "ICSE Class 10",
    examName: "ICSE Class 10", // must match the `exams` DB row exactly
    guidesPath: null, // no /guide subtree yet — falls back to the index
    notesPath: "/notes/icse-10", // exam hub: "coming soon" until notes ship
    // CISCE's Class 10 certificate: Mathematics + Science (Physics, Chemistry,
    // Biology) board papers 2025 + 2026, PYQ-only, so NOT practiceOnly. NOT
    // boardExam for the same reason as isc-12: no textbook-structured corpus.
    // On /board as a state board with its OWN books (2026-12-07): 5 of its 59
    // chapters share a CBSE name, so past questions by chapter only. Whole
    // papers on /question-papers.
    pastPaperPages: true,
    stateBoard: { textbook: null },
    // mixedFormats from the LIVE count (2026-10-30: 120 MCQ vs 233 written PUBLIC).
    mixedFormats: true,
    board: "CISCE",
    std: 10,
  },
  {
    slug: "up-board-10",
    tier: "school",
    goal: "boards",
    displayName: "UP Board Class 10",
    examName: "UP Board Class 10", // must match the `exams` DB row exactly
    guidesPath: null,
    notesPath: null, // boards get no notes (owner)
    // UPMSP's Class 10 board papers 2025 + 2026, Mathematics (822) + Science
    // (824), from upboardonline.com scans of the board's own print
    // (scripts/up-board/). PYQ-only, so NOT practiceOnly; NOT boardExam, for the
    // isc-12 reason: no textbook-structured corpus. UPMSP publishes no key: every
    // answer is derived twice blind and says so.
    mixedFormats: true,
    // Printed in Hindi and English; English is the canonical row, Hindi a
    // translation (0118). Opens in Hindi: UP's readers are Hindi-medium.
    bilingual: true,
    secondLang: "hi",
    defaultLang: "hi",
    // No pastPaperSolutions: it titles the /mock past-papers list, and UP has
    // only chapter tests there; its whole papers live on /question-papers.
    // Chapter tests (scripts/mocks/build-sectional.ts --exam=up-board-1x): built
    // as drafts 2026-11-17, published with the push that ships this entry.
    hasMocks: true,
    pastPaperPages: true, // /question-papers, but no /board reader (isc-12's reason)
    stateBoard: { textbook: "cbse-10" }, // follows the NCERT books: /board borrows cbse-10's chapters
    board: "UP Board",
    std: 10,
  },
  {
    slug: "bihar-10",
    tier: "school",
    goal: "boards",
    displayName: "Bihar Board Class 10",
    examName: "Bihar Board Class 10", // must match the `exams` DB row exactly
    guidesPath: null,
    notesPath: null, // boards get no notes (owner)
    // BSEB's Matric papers of 2024, 2025 and 2026 (February), one set each of
    // Mathematics, Science and Social Science (scripts/bseb-matric/). No key is
    // open, so every MCQ is solved here. English only (owner, 2026-12-07): the
    // Hindi print is not stored. NOT boardExam, for the isc-12 reason: no
    // textbook-structured corpus.
    mixedFormats: true,
    // No mocks yet: Section A is "answer any half" on an OMR sheet, so a whole
    // paper is not a timed MCQ mock; chapter tests are a follow-up.
    pastPaperPages: true, // /question-papers, but no /board reader (isc-12's reason)
    stateBoard: { textbook: "cbse-10" }, // follows the NCERT books: /board borrows cbse-10's chapters
    board: "Bihar Board",
    std: 10,
  },
  {
    slug: "rajasthan-10",
    tier: "school",
    goal: "boards",
    displayName: "Rajasthan Board Class 10",
    examName: "Rajasthan Board Class 10", // must match the `exams` DB row exactly
    guidesPath: null,
    notesPath: null, // boards get no notes (owner)
    // BSER's Secondary papers of 2023-2026 (scripts/rbse-10/), Mathematics,
    // Science and Social Science. No key is open, so every answer is ours.
    // English only (owner, 2026-12-07): the Hindi print is not stored. NOT
    // boardExam, for the isc-12 reason: no textbook-structured corpus.
    mixedFormats: true,
    // No mocks: at most eighteen MCQs a paper leaves no chapter near a
    // chapter test's floor of 10.
    pastPaperPages: true, // /question-papers, but no /board reader (isc-12's reason)
    stateBoard: { textbook: "cbse-10" }, // follows the NCERT books: /board borrows cbse-10's chapters
    board: "Rajasthan Board",
    std: 10,
  },
  {
    slug: "mp-10",
    tier: "school",
    goal: "boards",
    displayName: "MP Board Class 10",
    examName: "MP Board Class 10", // must match the `exams` DB row exactly
    guidesPath: null,
    notesPath: null, // boards get no notes (owner)
    // MPBSE's High School papers of 2023-2026 (scripts/mpbse-10/), Mathematics,
    // Science and Social Science. No key is published, so every answer is ours.
    // English only (owner, 2026-12-07): the Hindi print is not stored. NOT
    // boardExam, for the isc-12 reason: no textbook-structured corpus.
    mixedFormats: true,
    // No mocks: Q1 prints six MCQs a paper (eight on 2023 Science), the rest
    // is written.
    pastPaperPages: true, // /question-papers, but no /board reader (isc-12's reason)
    stateBoard: { textbook: "cbse-10" }, // follows the NCERT books: /board borrows cbse-10's chapters
    board: "MP Board",
    std: 10,
  },
  {
    slug: "karnataka-10",
    tier: "school",
    goal: "boards",
    displayName: "Karnataka SSLC",
    examName: "Karnataka SSLC", // must match the `exams` DB row exactly
    guidesPath: null,
    notesPath: null, // boards get no notes (owner)
    // KSEAB's SSLC Exam 1 papers of 2023-2026, Set A of Mathematics (81-E),
    // Science (83-E) and Social Science (85-E) (scripts/kseab-sslc/). No key
    // is published for these sets, so every answer is ours. English only
    // (owner, 2026-12-07): the Kannada headings are not stored. NOT boardExam,
    // for the isc-12 reason: no textbook-structured corpus.
    mixedFormats: true,
    // No mocks: eight MCQs a paper, so no chapter holds the 10 a chapter test needs.
    pastPaperPages: true, // /question-papers, but no /board reader (isc-12's reason)
    // Maths and Science follow the NCERT books; Social Science is Karnataka's
    // own book (KTBS), so it borrows nothing.
    stateBoard: { textbook: "cbse-10", ownBooks: ["Social Science"] },
    board: "Karnataka Board",
    std: 10,
  },
  {
    slug: "up-board-12",
    tier: "senior",
    goal: "boards",
    displayName: "UP Board Class 12",
    examName: "UP Board Class 12", // must match the `exams` DB row exactly
    guidesPath: null,
    notesPath: null, // boards get no notes (owner)
    learnPath: "/learn",
    // UPMSP's Class 12 board papers 2025 + 2026, Mathematics (324), Physics
    // (346), Chemistry (347); Biology skipped (owner, 2026-11-17). Same source,
    // method and language set-up as up-board-10.
    mixedFormats: true,
    bilingual: true,
    secondLang: "hi",
    defaultLang: "hi",
    // No pastPaperSolutions: it titles the /mock past-papers list, and UP has
    // only chapter tests there; its whole papers live on /question-papers.
    // Chapter tests (scripts/mocks/build-sectional.ts --exam=up-board-1x): built
    // as drafts 2026-11-17, published with the push that ships this entry.
    hasMocks: true,
    pastPaperPages: true, // /question-papers, but no /board reader (isc-12's reason)
    stateBoard: { textbook: "cbse-12" }, // follows the NCERT books: /board borrows cbse-12's chapters
    board: "UP Board",
    std: 12,
  },
  {
    slug: "karnataka-12",
    tier: "senior",
    goal: "boards",
    displayName: "Karnataka II PUC",
    examName: "Karnataka II PUC", // must match the `exams` DB row exactly
    guidesPath: null,
    notesPath: null, // boards get no notes (owner)
    // KSEAB's II PUC papers of 2026 (Exam 1, March; Exam 2, April), Physics,
    // Chemistry, Mathematics and Biology, keyed from KSEAB's own scheme of
    // evaluation (scripts/kseab-puc/). English only (owner, 2026-12-04): the
    // Kannada print is not stored. NOT boardExam, for the isc-12 reason: no
    // textbook-structured corpus.
    mixedFormats: true,
    // No mocks: Part A prints 15 MCQs a paper, so no chapter holds the 10 a
    // chapter test needs (4 at most across both 2026 sittings).
    pastPaperPages: true, // /question-papers, but no /board reader (isc-12's reason)
    stateBoard: { textbook: "cbse-12" }, // follows the NCERT books: /board borrows cbse-12's chapters
    board: "Karnataka Board",
    std: 12,
  },
  {
    slug: "bihar-12",
    tier: "senior",
    goal: "boards",
    displayName: "Bihar Board Class 12",
    examName: "Bihar Board Class 12", // must match the `exams` DB row exactly
    guidesPath: null,
    notesPath: null, // boards get no notes (owner)
    // BSEB's Intermediate (Science) papers of 2025 and 2026 (February), one set
    // each of Physics, Chemistry, Mathematics and Biology (scripts/bseb-inter/).
    // No key is open, so every MCQ is solved here. English only (owner,
    // 2026-12-04): the Hindi print is not stored. NOT boardExam, for the isc-12
    // reason: no textbook-structured corpus.
    mixedFormats: true,
    // No mocks yet: Section A is "answer any 35 of 70" on an OMR sheet, so a
    // whole paper is not a timed MCQ mock; chapter tests are a follow-up.
    pastPaperPages: true, // /question-papers, but no /board reader (isc-12's reason)
    stateBoard: { textbook: "cbse-12" }, // follows the NCERT books: /board borrows cbse-12's chapters
    board: "Bihar Board",
    std: 12,
  },
  {
    slug: "mp-12",
    tier: "senior",
    goal: "boards",
    displayName: "MP Board Class 12",
    examName: "MP Board Class 12", // must match the `exams` DB row exactly
    guidesPath: null,
    notesPath: null, // boards get no notes (owner)
    // MPBSE's Higher Secondary papers of 2025 (March) and 2026 (February), Set A
    // of Physics, Chemistry, Mathematics and Biology (scripts/mpbse-12/). No key
    // is published, so every answer is ours. English only (owner, 2026-12-04):
    // the Hindi print is not stored. NOT boardExam, for the isc-12 reason: no
    // textbook-structured corpus.
    mixedFormats: true,
    // No mocks: Q1 prints six MCQs a paper, the rest is written.
    pastPaperPages: true, // /question-papers, but no /board reader (isc-12's reason)
    stateBoard: { textbook: "cbse-12" }, // follows the NCERT books: /board borrows cbse-12's chapters
    board: "MP Board",
    std: 12,
  },
  {
    slug: "rajasthan-12",
    tier: "senior",
    goal: "boards",
    displayName: "Rajasthan Board Class 12",
    examName: "Rajasthan Board Class 12", // must match the `exams` DB row exactly
    guidesPath: null,
    notesPath: null, // boards get no notes (owner)
    // BSER's Senior Secondary papers of 2025 (March) and 2026 (February):
    // Physics, Chemistry, Mathematics and Biology (scripts/rbse-12/). No key
    // is published, so every answer is ours. English only (owner, 2026-12-06):
    // the Hindi print is not stored. NOT boardExam, for the isc-12 reason: no
    // textbook-structured corpus.
    mixedFormats: true,
    // No mocks: Q1 prints eighteen MCQs a paper, the rest is written.
    pastPaperPages: true, // /question-papers, but no /board reader (isc-12's reason)
    stateBoard: { textbook: "cbse-12" }, // follows the NCERT books: /board borrows cbse-12's chapters
    board: "Rajasthan Board",
    std: 12,
  },
  {
    slug: "tamil-nadu-12",
    tier: "senior",
    goal: "boards",
    displayName: "Tamil Nadu Board Class 12",
    examName: "Tamil Nadu Board Class 12", // must match the `exams` DB row exactly
    guidesPath: null,
    notesPath: null, // boards get no notes (owner)
    // The DGE's Higher Secondary (+2) papers of March 2025 and March 2026:
    // Physics, Chemistry, Mathematics and the combined Biology paper
    // (scripts/tn-12/). No key is published, so every answer is ours. English
    // only (owner, 2026-12-06): the Tamil print is not stored. NOT boardExam,
    // for the isc-12 reason: no textbook-structured corpus.
    mixedFormats: true,
    // No mocks: Part I prints 15-20 MCQs a paper, the rest is written.
    pastPaperPages: true, // /question-papers, but no /board reader (isc-12's reason)
    stateBoard: { textbook: null }, // own books: past questions by chapter on /board
    board: "Tamil Nadu Board",
    std: 12,
  },
  {
    slug: "telangana-12",
    tier: "senior",
    goal: "boards",
    displayName: "Telangana Board Class 12",
    examName: "Telangana Board Class 12", // must match the `exams` DB row exactly
    guidesPath: null,
    notesPath: null, // boards get no notes (owner)
    // TGBIE's Intermediate Second Year papers of March 2025: Physics, Chemistry,
    // Mathematics IIA and IIB, Botany and Zoology (scripts/ts-12/). Every
    // question is written and no key is published, so every answer is ours.
    // English only (owner, 2026-12-06). NOT boardExam, for the isc-12 reason:
    // no textbook-structured corpus. Not mixedFormats: one format (all
    // written), so /browse's format filter would offer nothing to choose.
    // No mocks: no MCQs at all.
    pastPaperPages: true, // /question-papers, but no /board reader (isc-12's reason)
    stateBoard: { textbook: null }, // own books: past questions by chapter on /board
    board: "Telangana Board",
    std: 12,
  },
  {
    slug: "kerala-12",
    tier: "senior",
    goal: "boards",
    displayName: "Kerala Plus Two",
    examName: "Kerala Plus Two", // must match the `exams` DB row exactly
    guidesPath: null,
    notesPath: null, // boards get no notes (owner)
    // DHSE's Higher Secondary Second Year papers of March 2024, 2025 and 2026:
    // Physics, Chemistry, Mathematics and Biology (Botany + Zoology in one
    // paper) (scripts/dhse-12/). Keyed from DHSE's own scheme of valuation.
    // Bilingual like MPSC (owner, 2026-12-07): the English row with its
    // Malayalam print as a translation (migration 0328); the 2026 scans are
    // English only, so those rows carry no Malayalam. NOT boardExam, for the
    // isc-12 reason: no textbook-structured corpus.
    mixedFormats: true,
    bilingual: true,
    secondLang: "ml",
    // No mocks: at most 5 MCQs a paper, the rest is written.
    pastPaperPages: true, // /question-papers, but no /board reader (isc-12's reason)
    stateBoard: { textbook: "cbse-12" }, // follows the NCERT books: /board borrows cbse-12's chapters
    board: "Kerala Board",
    std: 12,
  },
  {
    slug: "mh-sb-9",
    tier: "school",
    goal: "boards",
    displayName: "MH State Board 9",
    examName: "Maharashtra State Board Class 9", // must match the `exams` DB row exactly
    mixedFormats: true, // 1,176 subjective vs 111 MCQ
    guidesPath: null, // no /guide subtree yet — falls back to the index
    notesPath: "/notes/mh-sb-9", // exam hub: "coming soon" until notes ship
    learnPath: "/learn/mh-sb-9-maths", // Learn: Maths (2026-11-27)
    practiceOnly: true, // Balbharati textbook exercises/solved-examples corpus (9th is not a board year → no PYQs) → /browse defaults to Practice
    boardExam: true, // textbook content → gets the /board reader + the "Board" nav tab
    board: "Maharashtra State Board",
    std: 9,
  },
  {
    slug: "mh-sb-11",
    tier: "senior",
    goal: "boards",
    displayName: "MH State Board 11",
    examName: "Maharashtra State Board Class 11", // must match the `exams` DB row exactly
    mixedFormats: true, // 2,738 subjective vs 203 MCQ
    guidesPath: null, // no /guide subtree yet — falls back to the index
    notesPath: "/notes/mh-sb-11", // exam hub: "coming soon" until notes ship
    learnPath: "/learn", // Learn: Maths, Physics, Chemistry, Biology (2026-11-27)
    practiceOnly: true, // Balbharati textbook exercises/solved-examples corpus (11th is not a board year → no PYQs) → /browse defaults to Practice
    boardExam: true, // textbook content → gets the /board reader + the "Board" nav tab
    board: "Maharashtra State Board",
    std: 11,
  },
  {
    slug: "mh-ssc-10",
    tier: "school",
    goal: "boards",
    displayName: "MH SSC 10",
    examName: "Maharashtra State Board Class 10", // must match the `exams` DB row exactly
    classLabel: "Class 10 (SSC)", // grouped pickers: SSC is what Maharashtra students say
    mixedFormats: true, // 1,390 subjective vs 245 MCQ
    // The board prints each subject paper in Marathi medium too; the 35 Marathi
    // prints of 2024-2026 hang off their English rows (0118, scripts/mh-ssc-10
    // marathi.ts). Older papers and the textbook layer stay English-only and
    // simply show in English whatever the reader picks.
    bilingual: true,
    guidesPath: null, // no /guide subtree yet — falls back to the index
    notesPath: "/notes/mh-ssc-10", // exam hub: "coming soon" until notes ship
    learnPath: "/learn/mh-ssc-10-maths", // Learn: Maths (2026-11-27)
    hasMocks: true, // 12 chapter tests published 2026-10-06
    // NOT practiceOnly: Class 10 IS a board year → these are real past-year board
    // papers (question_kind='pyq'), so /browse defaults to the PYQ view.
    boardExam: true, // FLIPPED 2026-09-03. This read false with the comment "PYQ
    // papers aren't textbook-structured, so they live on /browse, not the
    // book-faithful /board reader" — true of the PYQ corpus, and stale from
    // 2026-08-28, when the Balbharati TEXTBOOK layer landed (scripts/mh-ssc-10-text,
    // question_kind='practice'). That layer is 56 chapters / 1,766 questions, every
    // row carrying section_seq and passing board:lint, i.e. fully built for this
    // reader and unreachable behind a 404 for six days. Same shape as mh-hsc-12,
    // which likewise carries both corpora and has always been a board exam: the
    // flag tracks whether an exam has a TEXTBOOK-structured corpus, not whether it
    // also has PYQs. /browse keeps its PYQ default; the two axes are orthogonal.
    board: "Maharashtra State Board",
    std: 10,
  },
  {
    slug: "worksheets-11-12",
    tier: "senior",
    goal: "defence",
    displayName: "Worksheets 11+12",
    examName: "Worksheets - 11th+12th", // must match the `exams` DB row exactly
    guidesPath: null, // no /guide subtree — falls back to the index
    notesPath: "/notes/worksheets-11-12", // exam hub: "coming soon" until notes ship
    practiceOnly: true, // Cadetprep concept-practice worksheets → /browse defaults to Practice
    course: true, // a worksheet course, not an exam
    // NOT boardExam: worksheet content isn't textbook-sectioned, so no /board reader.
  },
  // ── IPMAT ─────────────────────────────────────────────────────────────────
  // Three separate `exams` rows grouped into ONE picker entry, exactly as CBSE
  // is cbse-10/11/12 — the DB half of that pattern shipped with the ingest, and
  // this is the picker half. They are siblings a student thinks of as one exam
  // but they are neither a board nor a class, which is why they group on
  // `family` rather than `board`+`std`.
  //
  // LIVE since 2026-09-24 — all 1,419 rows are PUBLIC. The keys are afterboards'
  // third-party derivation (IIM publishes none), measured at 124 rows blind-scored
  // across all three subjects with 0 wrong keys, rate bounded under ~2.4% at 95%:
  // scripts/ipmat/data/derive/KEY_TRUST.md. Every row carries a `derived_model`
  // stamp recording that provenance, which scripts/ipmat/flip-public.ts refuses to
  // publish without.
  //
  // Order here is the order students see: Indore is the flagship.
  {
    slug: "ipmat-indore",
    tier: "senior",
    goal: "management",
    displayName: "IPMAT Indore",
    examName: "IPMAT Indore", // must match the `exams` DB row exactly
    // solutionCoverage absent = "all": 630/670 = 94.0% solved (measured 2026-11-17)
    pastPaperSolutions: true, // 407/450 past-paper questions solved (2026-10-26)
    family: "IPMAT",
    familyLabel: "Indore",
    familyAxis: "Institute", // the picker chooses between IIMs, not classes
    guidesPath: null, // no /guide subtree yet — falls back to the index
    notesPath: null, // no notes yet — falls back to the /notes index
    // NOT practiceOnly: this is a real past-year corpus (question_kind='pyq').
    // NOT boardExam: an entrance exam with no textbook layer.
    mixedFormats: true, // SET AT THE FLIP FROM A LIVE COUNT (2026-09-24): 522 mcq
    // + 148 numeric (the Short Answer section), all now PUBLIC. Deliberately not
    // set earlier from the PAPERS — the flag describes the PUBLIC corpus, and
    // setting it while that corpus was empty is what failed the contract suite on
    // the isc-12 entry.
    hasMocks: true, // 5 published IPMAT Indore mocks; unflagged they were reachable only by URL
  },
  {
    slug: "ipmat-rohtak",
    tier: "senior",
    goal: "management",
    displayName: "IPMAT Rohtak",
    examName: "IPMAT Rohtak", // must match the `exams` DB row exactly
    solutionCoverage: "some", // 84% solved (2026-10-26)
    family: "IPMAT",
    familyLabel: "Rohtak",
    familyAxis: "Institute", // the picker chooses between IIMs, not classes
    // NO mixedFormats: measured at the flip — all 172 PUBLIC rows are mcq.
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "jipmat",
    tier: "senior",
    goal: "management",
    displayName: "JIPMAT",
    // The exam is "JIPMAT", not "IPMAT Jammu" — the joint Bodh Gaya/Jammu paper
    // has its own name, and the `exams` row uses it. Only its label INSIDE the
    // family is "Jammu", so the picker reads Indore / Rohtak / Jammu.
    examName: "JIPMAT", // must match the `exams` DB row exactly
    // solutionCoverage absent = "all": 541/581 = 93.1% solved (measured 2026-11-17)
    pastPaperSolutions: true, // 371/400 past-paper questions solved (measured 2026-11-17)
    family: "IPMAT",
    familyLabel: "Jammu",
    familyAxis: "Institute", // the picker chooses between IIMs, not classes
    // NO mixedFormats: measured at the flip — all 577 PUBLIC rows are mcq.
    guidesPath: null,
    notesPath: null,
    hasMocks: true, // 4 JIPMAT mocks (2021-2024) published 2026-09-26; 2025 + 2026 held
  },
  {
    slug: "uceed",
    // IIT Bombay's B.Des design entrance, sat after Class 12. Part A past papers
    // with IIT Bombay's final keys, 2015-2026 (scripts/uceed/), including the
    // multiple-select (msq) and range-keyed NAT rows since migration 0214.
    tier: "senior",
    goal: "research",
    displayName: "UCEED",
    examName: "UCEED", // must match the `exams` DB row exactly
    guidesPath: null,
    notesPath: "/notes/uceed", // one notes route per Part A area (owner, 2026-12-15; scripts/uceed/notes)
    mixedFormats: true, // MCQ, MSQ and NAT
    noImageIndex: true,
    hasMocks: true, // 12 Part A mocks (2015-2026) published 2026-11-06, MOCKS.md
    pastPaperSolutions: true, // 878/878 past-paper questions solved (measured 2026-11-08)
  },
  {
    slug: "iiser-iat",
    // IISER Aptitude Test, the entrance to the IISERs' BS-MS science programme,
    // sat after Class 12: 60 MCQs, 15 each of Biology, Chemistry, Mathematics and
    // Physics, +4/-1, 3 hours. IISER's own papers 2017-2026 (scripts/iat/); 2025
    // and 2026 carry IISER's final key, earlier years are solved twice, blind.
    // Asked for in student feedback, 2026-11-06.
    tier: "senior",
    goal: "research",
    displayName: "IISER IAT",
    examName: "IISER IAT", // must match the `exams` DB row exactly
    // PUBLIC since 2026-11-08: all nine years IISER posts, 539 q, every one with a
    // worked solution. One timed mock per year (iat-2017 ... iat-2026), MOCKS.md.
    hasMocks: true,
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "nest",
    // NEST (National Entrance Screening Test), the entrance to the five-year integrated MSc at
    // NISER Bhubaneswar and UM-DAE CEBS Mumbai, sat after Class 12. NEST's own papers 2018-2026
    // (15 sittings, scripts/nest/): Biology, Chemistry, Mathematics and Physics, plus a General
    // section until 2020; 2019-2023 add multiple-correct questions. Keyed from the ticks and bold
    // options NEST prints, and its final keys for 2025-2026; 2024 Chemistry and Mathematics print
    // no key, so those answers are ours. 2024-2026 print Hindi too, stored as a translation.
    // Added 2026-12-14.
    tier: "senior",
    goal: "research",
    displayName: "NEST",
    examName: "NEST", // must match the `exams` DB row exactly
    bilingual: true,
    secondLang: "hi",
    defaultLang: "en",
    hasMocks: true, // one mock per sitting (nest-2018 ... nest-2026), MOCKS.md
    mixedFormats: true, // 2018-2023 carry multiple-correct (msq) beside single-correct MCQs
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "isi-bstat-bmath",
    // ISI's admission test for B.Stat (Hons) and B.Math (Hons), sat after Class 12: UGA, 30
    // MCQs, and UGB, 8 or 9 written proofs, both Mathematics. ISI's own papers 2017-2024
    // (16 papers, scripts/inst/); 2015-2016 and 2026 are samples, not sittings. ISI publishes no
    // key, so every answer is ours (derived_model). Added 2026-12-14.
    tier: "senior",
    goal: "research",
    displayName: "ISI B.Stat & B.Math",
    examName: "ISI B.Stat and B.Math", // must match the `exams` DB row exactly
    hasMocks: true, // one mock per UGA year (isi-uga-2017 ... isi-uga-2024), MOCKS.md
    mixedFormats: true, // UGA is MCQ, UGB written proofs
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "cmi-entrance",
    // Chennai Mathematical Institute's BSc entrance (Maths, CS, Physics), sat after Class 12:
    // Part A short answers and true/false, Part B written proofs, all Mathematics. CMI's own
    // papers 2012-2025 (15 papers; 2022 held twice), each keyed and checked against the
    // solutions CMI publishes (scripts/inst/). No mocks: Part B is proofs. Added 2026-12-14.
    tier: "senior",
    goal: "research",
    displayName: "CMI Entrance",
    examName: "CMI Entrance", // must match the `exams` DB row exactly
    mixedFormats: true, // short answers, true/false sets and written proofs
    // No pastPaperSolutions: it titles the /mock past-papers list, and CMI has no mocks.
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "cusat-cat",
    // CUSAT CAT, Cochin University's B.Tech entrance: one 225-question MCQ paper per shift
    // (Physics 1-75, Chemistry 76-135, Mathematics 136-225; +4/-1, 900 marks, 3 hours). CUSAT's own papers
    // for the 5 shifts of 2024 and the 4 of 2025 (2,025 q), keyed from the key CUSAT prints at the
    // back of each paper, every answer worked blind first (scripts/inst/). Added 2026-12-14.
    tier: "senior",
    goal: "science",
    displayName: "CUSAT CAT",
    examName: "CUSAT CAT", // must match the `exams` DB row exactly
    // One timed mock per shift (cusat-cat-<year>-s<n>, 225 q, 180 min), MOCKS.md.
    hasMocks: true,
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "bitsat",
    // BITSAT, BITS Pilani's own entrance: 130 MCQs in 3 hours (Physics 30, Chemistry 30,
    // Mathematics 40, English Proficiency 10, Logical Reasoning 20; +3/-1, 390 marks). BITS
    // publishes neither papers nor keys, so what these papers are, and how each answer was
    // settled, is in scripts/inst/BITSAT.md. Added 2026-12-31.
    tier: "senior",
    goal: "science",
    displayName: "BITSAT",
    examName: "BITSAT", // must match the `exams` DB row exactly
    // One timed mock per year (bitsat-<year>, 130 q, 180 min), MOCKS.md.
    hasMocks: true,
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: "/notes/bitsat", // every chapter of 5+ questions, five subjects (2026-12-31)
  },
  {
    slug: "ugc-net",
    // UGC NET (NTA), the eligibility test for Assistant Professor and JRF:
    // Paper 1 only (General Paper on Teaching and Research Aptitude, 50 MCQs,
    // +2 / 0). Read from NTA's own master papers and keyed by question id from
    // NTA's final keys (scripts/ugc-net/). Added 2026-11-10 on the owner's call
    // (graduate focus), with no student request yet.
    tier: "graduate",
    goal: "teaching", // owner 2026-12-06: the college-teaching exam, beside CTET
    displayName: "UGC NET",
    examName: "UGC NET", // must match the `exams` DB row exactly
    // PUBLIC since 2026-11-10: June 2024, 20 shifts, 1,000 q, every one with a
    // worked solution. One timed mock per shift (ugc-net-paper-1-*), MOCKS.md.
    hasMocks: true,
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "rrb-ntpc",
    // RRB NTPC (Railway Recruitment Boards, Non-Technical Popular Categories),
    // Graduate level CBT 1 of cycle CEN 06/2025, sat 16-27 March 2026: all 24
    // shifts, 2,400 q, read from RRB's own response sheets and every answer
    // derived blind against RRB's tentative key (scripts/rrb-ntpc/). Added
    // 2026-11-13 on the owner's call (graduate focus). A flawed question
    // carries a note above its solution and rides as grace in its mock.
    tier: "graduate",
    goal: "government",
    displayName: "RRB NTPC",
    examName: "RRB NTPC", // must match the `exams` DB row exactly
    // One picker family with the Undergraduate level (owner, 2026-11-19). The name
    // stays "RRB NTPC": its pages and mocks were live under it, and students search
    // the Graduate papers by it.
    family: "RRB NTPC",
    familyLabel: "Graduate",
    familyAxis: "Level",
    hasMocks: true, // one mock per shift (rrb-ntpc-graduate-cbt-1-*)
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "rrb-ntpc-undergraduate",
    // RRB NTPC Undergraduate (Class 12 level; RRB writes "Under Graduate"), CEN
    // 07/2025, CBT 1 sat 7 May to 20 June 2026: 32 shifts, read from RRB's own
    // response sheets, every answer derived blind against RRB's tentative key
    // (scripts/rrb-ntpc/). Its own exam row (owner, 2026-11-19): a separate notice,
    // eligibility, posts and sitting. Class 12 eligibility but graduate tier, as
    // SSC CHSL: sat mostly by graduates and those preparing for the Graduate level.
    tier: "graduate",
    goal: "government",
    displayName: "RRB NTPC Undergraduate",
    examName: "RRB NTPC Undergraduate", // must match the `exams` DB row exactly
    family: "RRB NTPC",
    familyLabel: "Undergraduate",
    familyAxis: "Level",
    hasMocks: true, // one mock per shift (rrb-ntpc-undergraduate-cbt-1-*)
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "capf-ac",
    // UPSC CAPF (Assistant Commandants), the entry to the BSF, CRPF, CISF, ITBP
    // and SSB officer cadre: Paper I only ("General Ability and Intelligence",
    // 125 MCQs, +2 / -2/3, 2 hours), UPSC's own booklets 2018-2026
    // (scripts/capf/). Added 2026-11-14 on the owner's call (graduate focus),
    // with no student request yet. Only 2026 has a key (provisional); the other
    // years are two blind solutions plus a hand check, and each row says which.
    tier: "graduate",
    goal: "defence",
    displayName: "CAPF (AC)",
    examName: "UPSC CAPF (AC)", // must match the `exams` DB row exactly
    // PUBLIC since 2026-11-14: nine years, 1,125 q, every one with a worked
    // solution. One timed mock per year (capf-ac-paper-1-*), MOCKS.md.
    hasMocks: true,
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "gate-cs",
    // GATE Computer Science and Information Technology (CS), the IITs' and IISc's
    // entrance to M.Tech and the screen for PSU jobs. Wave 1 (owner, 2026-11-23):
    // both CS sets of 2024, 2025 and 2026, 390 q, each on its organising institute's
    // FINAL key (scripts/gate/). 65 questions a paper: General Aptitude Q1-10, then CS.
    tier: "graduate",
    goal: "engineering",
    displayName: "GATE CS",
    examName: "GATE CS", // must match the `exams` DB row exactly
    // A GATE family (owner, 2026-11-23): Computer Science is its first branch. One
    // member is not a family (examFamily rule 2), so it shows flat as "GATE CS"
    // until a second branch joins.
    family: "GATE",
    familyLabel: "Computer Science",
    familyAxis: "Branch",
    mixedFormats: true, // MCQ, MSQ and NAT in every paper since 2021
    // PUBLIC since 2026-11-23 (owner OK): 390 q, every one with a worked solution.
    // One timed mock per paper (gate-cs-<year>-cs<set>), MOCKS.md.
    hasMocks: true,
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "ctet-paper-1",
    // CBSE's Central Teacher Eligibility Test, Paper I (Classes I-V): 150 MCQs in
    // 150 minutes, one mark each, no negative marking. CDP, Mathematics, EVS,
    // Language I and Language II, every section of every booklet printed in
    // English and Hindi; the English and Hindi Language sections are each one
    // language. CBSE's own OMR booklets and FINAL keys, August 2023 to February
    // 2026, 7 booklets, 1,470 q (scripts/ctet/). Added 2026-11-29 after a student
    // asked for teaching-exam pedagogy PYQs.
    tier: "graduate", // sat after D.El.Ed or B.Ed
    goal: "teaching", // owner, 2026-11-29: CTET is for teachers, its own goal
    displayName: "CTET Paper I",
    examName: "CTET Paper I", // must match the `exams` DB row exactly
    // One CTET family (owner, 2026-11-28): "we focus on exam not student".
    family: "CTET",
    familyLabel: "Paper I",
    familyAxis: "Paper",
    bilingual: true, // English the row, Hindi its translation (0118 + 0171)
    secondLang: "hi",
    // One timed mock per booklet (ctet-paper-1-<date>), Language I English, Language II Hindi.
    hasMocks: true,
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "ctet-paper-2",
    // CTET Paper II (Classes VI-VIII): CDP, Mathematics and Science OR Social
    // Studies (60 each, the candidate picks one), Language I and Language II;
    // same scheme and sources as Paper I. 8 booklets, 2,160 q.
    tier: "graduate",
    goal: "teaching",
    displayName: "CTET Paper II",
    examName: "CTET Paper II", // must match the `exams` DB row exactly
    family: "CTET",
    familyLabel: "Paper II",
    familyAxis: "Paper",
    bilingual: true,
    secondLang: "hi",
    // Two mocks per booklet: Mathematics and Science, and Social Studies.
    hasMocks: true,
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "rpsc-ras",
    // RPSC RAS/RTS (Rajasthan State and Subordinate Services) Combined
    // Competitive Prelims: the one objective paper, "General Knowledge and
    // General Science", 150 MCQs, 200 marks, 3 hours, one-third negative.
    // RPSC's own booklets and final keys for six cycles, 2013 (re-held 2015),
    // 2016, 2018, 2021, 2023, 2024 (scripts/ras/). Added 2026-11-16 as the first
    // state-PSC test on the owner's list. Printed in Hindi and English side by
    // side: English is the canonical row, Hindi a translation (0118 + 0171).
    tier: "graduate",
    goal: "government",
    displayName: "RAS (Prelims)",
    examName: "RPSC RAS (Prelims)", // must match the `exams` DB row exactly
    bilingual: true,
    secondLang: "hi",
    // PUBLIC since 2026-11-16: six cycles, 900 q, every one with a worked
    // solution and its Hindi print. One timed mock per year
    // (rpsc-ras-prelims-*), built as drafts, published with the push.
    hasMocks: true,
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "bpsc-aedo",
    // BPSC Assistant Education Development Officer (Advt. 87/2025): the
    // written exam of 14-21 April 2026, three objective papers (General
    // Language, General Studies, General Aptitude; 100 q, 2 h, -1/3 each) in
    // three phases, from BPSC's own booklets (scripts/bpsc-aedo/). BPSC
    // published no key, so every answer is two blind passes ruled by hand.
    // General Studies and General Aptitude are bilingual (English row, Hindi
    // translation, 0118 + 0171); General Language is English Part I and Hindi
    // Part II, no translation.
    tier: "graduate",
    goal: "government",
    displayName: "BPSC AEDO",
    examName: "BPSC AEDO", // must match the `exams` DB row exactly
    bilingual: true,
    secondLang: "hi",
    hasMocks: true,
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "cuet-ug",
    // CUET (UG), NTA's Common University Entrance Test for central-university
    // undergraduate admission. Wave 1: English, General Test, Physics,
    // Chemistry, Mathematics, Biology, Accountancy, Economics and Business
    // Studies, read from NTA's own master papers and keyed by question id from
    // NTA's final keys (scripts/cuet/). Added 2026-12-08 on the owner's call
    // ("CUET is very important"). Each paper prints English then Hindi:
    // English is the canonical row, Hindi a translation (English papers have none).
    tier: "senior",
    goal: "university",
    displayName: "CUET UG",
    examName: "CUET UG", // must match the `exams` DB row exactly
    bilingual: true,
    secondLang: "hi",
    // PUBLIC since 2026-12-09: one timed mock per subject paper
    // (cuet-ug-<year>-<subject>, 50 q, +5/-1, 60 min), MOCKS.md.
    hasMocks: true,
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "clat",
    // CLAT UG (Consortium of National Law Universities), the entrance to the NLUs'
    // five-year law programmes, sat after Class 12: 120 passage-based MCQs since
    // CLAT 2024 (150 before), five sections, +1 / -0.25, 2 hours. The
    // Consortium's own Set A booklets 2022-2026 with its final keys
    // (scripts/clat/). Added 2026-11-11 on the owner's call, ahead of CLAT 2027
    // on 6 Dec 2026; no student had asked.
    tier: "senior",
    goal: "law",
    displayName: "CLAT",
    examName: "CLAT", // must match the `exams` DB row exactly
    // PUBLIC since 2026-11-11: all five years, 660 q, every one with a worked
    // solution. One timed mock per year (clat-2022 ... clat-2027), MOCKS.md.
    // CLAT 2027 (Set O, 120 q) PUBLIC 2026-12-06 from photos of the print, on
    // the Consortium's final key of 18 Dec (scripts/clat/README.md).
    hasMocks: true,
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "ailet",
    // AILET (All India Law Entrance Test), NLU Delhi's own entrance to its BA
    // LLB, sat after Class 12: 150 MCQs, +1 / -0.25. Five sections to 2021
    // (English, GK, Legal, Reasoning, Maths), three since 2022 (English, Current
    // Affairs, Logical Reasoning). Papers 2018-2027 from NLU Delhi's master file
    // and its keys (scripts/ailet/). Added 2026-12-14 on the owner's call.
    tier: "senior",
    goal: "law",
    displayName: "AILET",
    examName: "AILET", // must match the `exams` DB row exactly
    // Ten papers, 1,475 q, each with a worked solution. 2020's file lacks 25
    // questions, so it has no mock; the other nine get one each (MOCKS.md).
    hasMocks: true,
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  // ── MPSC ──────────────────────────────────────────────────────────────────
  // One family with a stage level: MPSC -> Prelims / Mains -> exam. Prelims
  // first, so the Stage control reads Prelims, Mains. The Mains exams are the
  // Marathi & English language papers from `All PYQ mar eng.pdf`
  // (scripts/mpsc-mains/): most questions are printed in ONE language only, so
  // those exams are not `bilingual`.
  {
    slug: "mpsc-group-b-c",
    // Group B/C are graduate-entry state services (ASO, PSI, STI, clerk-typist…).
    tier: "graduate",
    goal: "government",
    displayName: "MPSC Group B & C",
    examName: "MPSC Group B & C Prelims", // must match the `exams` DB row exactly
    solutionCoverage: "some", // 66% solved (2026-10-26)
    family: "MPSC",
    familyStage: "Prelims",
    familyLabel: "Group B & C",
    familyAxis: "Exam",
    // One exam, not two: both groups sit the same General Ability Test, and the
    // 2023 sitting was a single joint paper. The group is in each row's pyq_note.
    bilingual: true,
    // 14 papers (2017-2024) PUBLIC since 2026-09-26.
    guidesPath: null,
    notesPath: null,
    hasMocks: true, // 14 MPSC mocks published 2026-09-26 — the first bilingual mocks
  },
  {
    slug: "mpsc-state-services-prelims",
    // Rajyaseva: the state civil services (Deputy Collector, DySP, …), graduate entry.
    tier: "graduate",
    goal: "government",
    displayName: "MPSC State Services Prelims",
    examName: "MPSC State Services Prelims", // must match the `exams` DB row exactly
    solutionCoverage: "some", // 63% solved (2026-10-26)
    family: "MPSC",
    familyStage: "Prelims",
    familyLabel: "State Services",
    familyAxis: "Exam",
    // GS Paper I only (CSAT is not ingested). Marathi + English on every question.
    bilingual: true,
    // 10 papers (2013-2022), 1,000 q, PUBLIC since 2026-09-27; keyed from MPSC's final keys.
    guidesPath: null,
    notesPath: null,
    hasMocks: true, // 10 GS Paper I mocks published 2026-09-27
  },
  {
    slug: "mpsc-forest-service-prelims",
    // Maharashtra Forest Service (ACF / RFO), graduate entry.
    tier: "graduate",
    goal: "government",
    displayName: "MPSC Forest Service Prelims",
    examName: "MPSC Forest Service Prelims", // must match the `exams` DB row exactly
    solutionCoverage: "some", // 336/399 = 84% solved (measured 2026-11-05)
    family: "MPSC",
    familyStage: "Prelims",
    familyLabel: "Forest Service",
    familyAxis: "Exam",
    // Marathi grammar in Marathi only, an English section in English only, GS
    // and aptitude in both (2014 prints them in English only).
    bilingual: true,
    // 4 papers (2014, 2016, 2017, 2018), 399 q, PUBLIC since 2026-11-02; MPSC's final keys.
    guidesPath: null,
    notesPath: null,
    hasMocks: true, // 3 mocks published 2026-11-02; 2016 held (Q7 left out, 99 q)
  },
  {
    slug: "mpsc-agriculture-service-prelims",
    // Maharashtra Agriculture Service (Class I and II), graduate entry.
    tier: "graduate",
    goal: "government",
    displayName: "MPSC Agriculture Service Prelims",
    examName: "MPSC Agriculture Service Prelims", // must match the `exams` DB row exactly
    solutionCoverage: "some", // 590/700 = 84% solved (measured 2026-11-05)
    family: "MPSC",
    familyStage: "Prelims",
    familyLabel: "Agriculture Service",
    familyAxis: "Exam",
    // Same layout as Forest, plus an agriculture head.
    bilingual: true,
    // 5 papers (2011, 2012: 200 q; 2016, 2017, 2018: 100 q), 700 q, PUBLIC since 2026-11-02.
    guidesPath: null,
    notesPath: null,
    hasMocks: true, // 5 mocks published 2026-11-02
  },
  {
    slug: "mpsc-state-services-mains",
    tier: "graduate",
    goal: "government",
    displayName: "MPSC State Services Mains",
    examName: "MPSC State Services Mains", // must match the `exams` DB row exactly
    pastPaperSolutions: true, // 276/300 = 92% of past-paper questions solved (measured 2026-11-05); solutionCoverage absent = "all"
    family: "MPSC",
    familyStage: "Mains",
    familyLabel: "State Services",
    familyAxis: "Exam",
    // Rajyaseva Mains Paper 2 (Marathi & English), 2016-2018.
    hasMocks: true, // PUBLIC + mocks published 2026-09-27 (one per sitting, scripts/mocks/mpscMainsSittings.ts)
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "mpsc-group-b-combined-mains",
    tier: "graduate",
    goal: "government",
    displayName: "MPSC Group B Combined Mains",
    examName: "MPSC Group B Combined Mains", // must match the `exams` DB row exactly
    solutionCoverage: "none", // 91/1100 = 8.3% solved (2026-12-16; the 2019-2025 papers came with keys, no solutions)
    family: "MPSC",
    familyStage: "Mains",
    familyLabel: "Group B Combined",
    familyAxis: "Exam",
    // the joint Paper 1 (Marathi, English & GK) since 2018.
    hasMocks: true, // PUBLIC + mocks published 2026-09-27 (one per sitting, scripts/mocks/mpscMainsSittings.ts)
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "mpsc-group-c-combined-mains",
    tier: "graduate",
    goal: "government",
    displayName: "MPSC Group C Combined Mains",
    examName: "MPSC Group C Combined Mains", // must match the `exams` DB row exactly
    solutionCoverage: "none", // 5/1000 = 0.5% solved (2026-12-16)
    family: "MPSC",
    familyStage: "Mains",
    familyLabel: "Group C Combined",
    familyAxis: "Exam",
    // Paper 1 (Marathi & English) 2018-2025 and the common Paper 2 from 2023 (scripts/mpsc/).
    hasMocks: true, // one mock per paper (scripts/mocks/mpscSittings.ts mpscMainsBlueprint)
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "mpsc-sti-mains",
    tier: "graduate",
    goal: "government",
    displayName: "MPSC STI Mains",
    examName: "MPSC STI Mains", // must match the `exams` DB row exactly
    solutionCoverage: "some", // 66% solved (2026-10-26)
    family: "MPSC",
    familyStage: "Mains",
    familyLabel: "STI",
    familyAxis: "Exam",
    // Sales Tax Inspector Mains Paper 1 (Marathi & English), 2009-2017.
    hasMocks: true, // PUBLIC + mocks published 2026-09-27 (one per sitting, scripts/mocks/mpscMainsSittings.ts)
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "mpsc-aso-mains",
    tier: "graduate",
    goal: "government",
    displayName: "MPSC ASO Mains",
    examName: "MPSC ASO Mains", // must match the `exams` DB row exactly
    solutionCoverage: "some", // 65% solved (2026-10-26)
    family: "MPSC",
    familyStage: "Mains",
    familyLabel: "ASO",
    familyAxis: "Exam",
    // Assistant Section Officer Mains Paper 1 (Marathi & English), 2009-2017.
    hasMocks: true, // PUBLIC + mocks published 2026-09-27 (one per sitting, scripts/mocks/mpscMainsSittings.ts)
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "mpsc-psi-mains",
    tier: "graduate",
    goal: "government",
    displayName: "MPSC PSI Mains",
    examName: "MPSC PSI Mains", // must match the `exams` DB row exactly
    solutionCoverage: "some", // 63% solved (2026-10-26)
    family: "MPSC",
    familyStage: "Mains",
    familyLabel: "PSI",
    familyAxis: "Exam",
    // Police Sub-Inspector Mains Paper 1 (Marathi & English), 2011-2017.
    hasMocks: true, // PUBLIC + mocks published 2026-09-27 (one per sitting, scripts/mocks/mpscMainsSittings.ts)
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "upsc-cse",
    // UPSC Civil Services — a graduation-level exam.
    tier: "graduate",
    goal: "government",
    displayName: "UPSC CSE",
    examName: "UPSC CSE (Prelims)", // must match the `exams` DB row exactly
    // PUBLIC 2026-09-26: both papers of every sitting 2017-2026, answers verified
    // against UPSC's official keys (2026: provisional). scripts/upsc/.
    guidesPath: null,
    notesPath: null,
    hasMocks: true, // 19 mocks (GS I + CSAT) published 2026-09-26; 2021 CSAT held (dual key)
    pastPaperSolutions: true,
  },
  {
    slug: "afcat",
    // Air Force Common Admission Test — a graduation-level exam.
    tier: "graduate",
    goal: "defence",
    displayName: "AFCAT",
    examName: "AFCAT", // must match the `exams` DB row exactly
    // PUBLIC 2026-10-14: Numerical Ability only, mostly practice (LWS quizzes,
    // Errorless and Cadetprep sheets, book chapters; every key re-derived) plus
    // the AFCAT past-year questions printed in Conquer the Sky. NOT practiceOnly:
    // those PYQs are real. scripts/afcat/.
    guidesPath: null,
    notesPath: "/notes/afcat", // exam hub: Numerical Ability notes (Ratio and Proportion first, 2026-10-22)
  },
  {
    slug: "ssc-cgl",
    // SSC Combined Graduate Level: a graduation-level exam.
    tier: "graduate",
    goal: "government",
    displayName: "SSC CGL",
    examName: "SSC CGL", // must match the `exams` DB row exactly
    // PUBLIC 2026-10-17: Tier I, every readable shift of 2023, 2024 and 2025
    // (113 shifts), read from SSC's own response sheets; every answer derived
    // blind and compared with SSC's key. A question defective as printed carries
    // a note above its solution and rides as grace in its mock. scripts/ssc-cgl/.
    // One picker family with Tier II (owner, 2026-10-17); since CHSL joined (owner,
    // 2026-11-13) the family is "SSC": CGL -> Tier I / Tier II, CHSL -> Tier I.
    // The display name stays "SSC CGL", the name students search for Tier I by.
    family: "SSC",
    familyStage: "CGL",
    familyLabel: "Tier I",
    familyAxis: "Tier",
    hasMocks: true, // one mock per shift
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: "/notes/ssc-cgl", // exam hub: live since 2026-10-23 (Maths, Averages)
  },
  {
    slug: "ssc-cgl-tier-2",
    tier: "graduate",
    goal: "government",
    displayName: "SSC CGL Tier II",
    examName: "SSC CGL Tier II", // must match the `exams` DB row exactly
    // Its own exam row, not Tier I's: a different paper (150 questions in five
    // modules, +3/-1, Computer Knowledge qualifying). Paper 1 of CGL 2024 (18 and
    // 20 Jan 2025) and CGL 2025 (18 Jan 2026), from SSC's response sheets, every
    // answer derived blind.
    family: "SSC",
    familyStage: "CGL",
    familyLabel: "Tier II",
    familyAxis: "Tier",
    // Two mocks per sitting (owner, 2026-10-17): Sections I and II as ranked (130 q,
    // +3/-1) and Computer Knowledge, qualifying only, on its own 15 minutes.
    hasMocks: true,
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "ssc-chsl",
    // SSC Combined Higher Secondary Level: Class 12 eligibility, but sat mostly by
    // graduates and those preparing for CGL, so graduate (EXAM_TIER_SPEC.md).
    tier: "graduate",
    goal: "government",
    displayName: "SSC CHSL",
    examName: "SSC CHSL", // must match the `exams` DB row exactly
    // CHSL 2024 Tier I (1-11 Jul 2024), Shift 1 of each of the nine days AglaSem
    // hosts: 900 questions from SSC's own response sheets, read by the CGL lane
    // (scripts/ssc-cgl/, `exam: "chsl"`), every answer derived blind and compared
    // with SSC's key. Same paper shape as CGL Tier I: 4 x 25, +2/-0.5, 60 minutes.
    family: "SSC",
    familyStage: "CHSL",
    familyLabel: "Tier I",
    familyAxis: "Tier",
    hasMocks: true, // one mock per shift
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "ssc-cpo",
    // SSC CPO: Sub-Inspector in Delhi Police and the CAPFs, graduates only.
    tier: "graduate",
    goal: "government",
    displayName: "SSC CPO",
    examName: "SSC CPO", // must match the `exams` DB row exactly
    // Paper I of CPO 2024 (27-29 Jun 2024, 8 shifts) and CPO 2025 (9-12 Dec 2025,
    // 8 shifts): 3,200 questions from SSC's own response sheets, read by the CGL lane
    // (scripts/ssc-cgl/, `exam: "cpo"`), every answer derived blind and compared with
    // SSC's key. 4 x 50 (Reasoning, General Knowledge, Quant, English), +1/-0.25, 2 hours.
    family: "SSC",
    familyStage: "CPO",
    familyLabel: "Paper I",
    familyAxis: "Tier",
    hasMocks: true, // one mock per shift
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "spi",
    // Services Preparatory Institute entrance (Chhatrapati Sambhajinagar), sat in
    // Class 10 by students aiming at NDA. GSPI, the girls' institute, sits a paper
    // of the same shape, so one exam covers both. Part 1 Mathematical Ability and
    // Part 2 General Ability, 75 each. The 2022 paper is the past paper (no key is
    // published: answers derived twice, blind); the sample papers and LWS mocks are
    // practice. scripts/spi/.
    tier: "school",
    goal: "defence",
    displayName: "SPI",
    examName: "SPI", // must match the `exams` DB row exactly
    // PUBLIC since 2026-10-21: the 2022 paper (pyq), the sample papers, Practice Paper 1
    // and LWS Mock Tests 1-6 (practice). The 2022 paper is a published timed mock
    // (scripts/mocks/build.ts --paper=spi), every question with a worked solution.
    hasMocks: true,
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: "/notes/spi", // exam hub: live since 2026-10-21 (Mathematics, Probability)
  },
  // ── Sainik & Military Schools (owner, 2026-11-17: "aissee rms rimc and
  // bifurcation in those"). Three entrances read as ONE family, the SSC
  // pattern: stage = the exam (AISSEE / RMS CET / RIMC), label = the class it
  // admits to. Each class is its own exam row, because a Class 5 child and a
  // Class 8 child should never share a feed. Free from 2026-11-17 to
  // 2026-12-16, paid since (owner; migration 0357). Sources are re-hosted scans of the
  // original printed booklets (scripts/milschool/, README). Rows commit PRIVATE
  // and go PUBLIC by scripts/milschool/publish.ts. Mocks: one per whole AISSEE
  // and RMS CET paper (scripts/mocks/milschoolSittings.ts); RMS CET Class 6 has
  // none yet (every paper misses a question) and RIMC none (written papers).
  {
    slug: "aissee-6",
    // All India Sainik Schools Entrance Examination, Class 6 admission (NTA).
    // OMR multiple choice, 300 marks, 150 min, no negative marking; NTA's final
    // key for 2022-2026.
    tier: "school",
    goal: "defence",
    displayName: "AISSEE Class 6",
    examName: "AISSEE Class 6", // must match the `exams` DB row exactly
    family: "Sainik & Military Schools",
    familyStage: "AISSEE",
    familyLabel: "Class 6",
    familyAxis: "Class",
    hasMocks: true,
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "aissee-9",
    // AISSEE, Class 9 admission (NTA): Maths 50 x 4 + Intelligence, English,
    // General Science, Social Science 25 x 2 = 150 q / 400 marks / 180 min, no
    // negative marking, English only. NTA's final key for 2022-2026.
    tier: "school",
    goal: "defence",
    displayName: "AISSEE Class 9",
    examName: "AISSEE Class 9", // must match the `exams` DB row exactly
    family: "Sainik & Military Schools",
    familyStage: "AISSEE",
    familyLabel: "Class 9",
    familyAxis: "Class",
    hasMocks: true,
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "rms-cet-6",
    // Rashtriya Military Schools Common Entrance Test, Class 6 admission:
    // English, Intelligence, Maths, GK. 2022-2024 have no key (answers derived
    // twice, blind, and hand-checked); 2025 is keyed from NIELIT's final key.
    tier: "school",
    goal: "defence",
    displayName: "RMS CET Class 6",
    examName: "RMS CET Class 6", // must match the `exams` DB row exactly
    family: "Sainik & Military Schools",
    familyStage: "RMS CET",
    familyLabel: "Class 6",
    familyAxis: "Class",
    // 2022-2024 each hold a question (milschool config `held`); 2025 is whole,
    // so it is the one mock (2026-12-08).
    hasMocks: true,
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: "/notes/rms-cet-6", // RMS notes (owner 2026-12-08): every chapter of 5+ questions
  },
  {
    slug: "rms-cet-9",
    // RMS CET, Class 9 admission: English, Hindi, Maths, Science, Social
    // Science. No key is published.
    tier: "school",
    goal: "defence",
    displayName: "RMS CET Class 9",
    examName: "RMS CET Class 9", // must match the `exams` DB row exactly
    family: "Sainik & Military Schools",
    familyStage: "RMS CET",
    familyLabel: "Class 9",
    familyAxis: "Class",
    hasMocks: true,
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: "/notes/rms-cet-9", // RMS notes (owner 2026-12-08): every chapter of 5+ questions
  },
  {
    slug: "rimc",
    // Rashtriya Indian Military College, Dehradun: Class 8 admission, held in
    // June and December. WRITTEN papers (Mathematics 200, English 125, General
    // Knowledge 75), so its rows are written-answer questions with model
    // answers; RIMC publishes no key.
    tier: "school",
    goal: "defence",
    displayName: "RIMC",
    examName: "RIMC", // must match the `exams` DB row exactly
    family: "Sainik & Military Schools",
    familyStage: "RIMC",
    familyLabel: "Class 8",
    familyAxis: "Class",
    hasMocks: false, // no mocks, so no past-paper list for pastPaperSolutions to title
    mixedFormats: true, // written Maths + English, MCQ General Knowledge
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "homi-bhabha-6",
    // Dr. Homi Bhabha Balvaidnyanik Competition (MSTA, Mumbai), Phase I written
    // test for Std VI: 100 one-mark science MCQs, 90 min, English or Marathi
    // medium. MSTA's own booklets 2010-2024 (scripts/homi-bhabha/README.md);
    // the Marathi booklet is stored as a translation of the English row.
    tier: "school",
    goal: "scholarship", // owner 2026-12-06: a talent search, with the scholarships, not with JEE and NEET
    displayName: "Homi Bhabha Class 6",
    examName: "Homi Bhabha Class 6", // must match the `exams` DB row exactly
    family: "Homi Bhabha",
    familyStage: "Homi Bhabha",
    familyLabel: "Class 6",
    familyAxis: "Class",
    noPublicContent: true, // not ingested yet (Std IX came first, owner 2026-11-19)
    hasMocks: false,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "homi-bhabha-9",
    // The same competition for Std IX: Physics, Chemistry, Biology, then
    // science GK (100 q, 90 min). Keys: MSTA's own for 2021, 2023 and 2024;
    // 2010, 2017 and 2018 are solved twice blind and checked by hand.
    // PUBLIC since 2026-11-19 (eight papers, 797 q), with /notes for every
    // chapter of 10+ questions. English only until the Marathi translations
    // land: `bilingual` comes on with them.
    tier: "school",
    goal: "scholarship", // owner 2026-12-06: a talent search, with the scholarships, not with JEE and NEET
    displayName: "Homi Bhabha Class 9",
    examName: "Homi Bhabha Class 9", // must match the `exams` DB row exactly
    family: "Homi Bhabha",
    familyStage: "Homi Bhabha",
    familyLabel: "Class 9",
    familyAxis: "Class",
    // Five whole-paper mocks (scripts/mocks/build.ts --paper=homi-bhabha);
    // 2018, January 2021 and 2023 are held, each missing one question.
    hasMocks: true,
    pastPaperSolutions: true,
    guidesPath: null,
    notesPath: "/notes/homi-bhabha-9",
  },
  // ---- Maharashtra Scholarship (MSCE Pune), one family split by class -------
  // Two papers per class, 75 MCQs x 2 marks each, 90 min: Paper I = first
  // language (English, for the English medium) + Mathematics, Paper II = third
  // language (Marathi) + Intelligence Test. Class 5/8 sat Feb 2017-Feb 2026;
  // the GR of 17 Oct 2025 moved it to Class 4/7 from Apr 2026. MSCE's own papers
  // and FINAL keys (scripts/mh-scholarship/README.md). Up to 20% of questions
  // have TWO correct options on the old Class 5/8 papers; those are held back
  // (owner, 2026-11-20). The Class 4/7 papers (Apr 2026 on) have none. Free
  // from 2026-11-20 to 2026-12-16 (migration 0357). Its own goal, "scholarship" (owner, 2026-11-20): it is
  // none of the other six.
  {
    slug: "mh-scholarship-4",
    tier: "school",
    goal: "scholarship",
    displayName: "MH Scholarship Class 4",
    examName: "MH Scholarship Class 4", // must match the `exams` DB row exactly
    family: "MH Scholarship",
    familyStage: "MH Scholarship",
    familyLabel: "Class 4",
    familyAxis: "Class",
    // PUBLIC since 2026-11-20: the April 2026 papers (150 q) and two whole-paper mocks.
    hasMocks: true,
    pastPaperSolutions: true, // 149/150 solved; the one left is cancelled (cancelled_note)
    guidesPath: null,
    // Notes for Intelligence Test and Maths chapters of 5+ questions, one set
    // per class because the two papers differ in difficulty (owner, 2026-11-21).
    notesPath: "/notes/mh-scholarship-4",
  },
  {
    slug: "mh-scholarship-5",
    tier: "school",
    goal: "scholarship",
    displayName: "MH Scholarship Class 5",
    examName: "MH Scholarship Class 5",
    family: "MH Scholarship",
    familyStage: "MH Scholarship",
    familyLabel: "Class 5",
    familyAxis: "Class",
    noPublicContent: true,
    hasMocks: false,
    guidesPath: null,
    notesPath: null,
  },
  {
    slug: "mh-scholarship-7",
    tier: "school",
    goal: "scholarship",
    displayName: "MH Scholarship Class 7",
    examName: "MH Scholarship Class 7",
    family: "MH Scholarship",
    familyStage: "MH Scholarship",
    familyLabel: "Class 7",
    familyAxis: "Class",
    // PUBLIC since 2026-11-20: the April 2026 papers (149 q; P2 Q42 held) and two mocks.
    hasMocks: true,
    pastPaperSolutions: true, // 148/149 solved; the one left is cancelled (cancelled_note)
    guidesPath: null,
    // Notes for Intelligence Test and Maths chapters of 5+ questions, one set
    // per class because the two papers differ in difficulty (owner, 2026-11-21).
    notesPath: "/notes/mh-scholarship-7",
  },
  {
    slug: "mh-scholarship-8",
    tier: "school",
    goal: "scholarship",
    displayName: "MH Scholarship Class 8",
    examName: "MH Scholarship Class 8",
    family: "MH Scholarship",
    familyStage: "MH Scholarship",
    familyLabel: "Class 8",
    familyAxis: "Class",
    noPublicContent: true,
    hasMocks: false,
    guidesPath: null,
    notesPath: null,
  },
] as const;

/**
 * The exams PYQ Vault (www) lists: every entry except the international ones,
 * in registry order. Use this, not EXAM_REGISTRY, for anything that SHOWS a
 * list of exams on www; lookups by slug or name keep using the full registry.
 */
export const PYQVAULT_EXAMS: readonly ExamEntry[] = EXAM_REGISTRY.filter((e) => e.site !== "intl");

export const DEFAULT_EXAM_SLUG: ExamSlug = "nda";

const SLUG_SET = new Set<string>(EXAM_REGISTRY.map((e) => e.slug));

export function isExamSlug(value: unknown): value is ExamSlug {
  return typeof value === "string" && SLUG_SET.has(value);
}

export function getExamBySlug(slug: string | null | undefined): ExamEntry | null {
  if (!slug) return null;
  return EXAM_REGISTRY.find((e) => e.slug === slug) ?? null;
}

/**
 * Registry entry by its `exams` DB name. The inverse join to `getExamIdMap`,
 * which resolves the same pair the other way — needed because the /browse
 * filter list comes from the DB (`listExams`) and carries names, not slugs.
 *
 * Null for a DB exam with no registry entry, which callers must treat as
 * "ungrouped", never as "drop it" — see groupExamFamilies.
 */
/** The language an exam's questions open in before the reader chooses, or null for the language rule. */
export function examDefaultLang(entry: ExamEntry | null | undefined): QuestionLang | null {
  return entry?.defaultLang ?? null;
}

/** The second language a bilingual exam prints, or null when it prints English only. */
export function examAltLang(entry: ExamEntry | null | undefined): AltLang | null {
  return entry?.bilingual ? (entry.secondLang ?? "mr") : null;
}

export function getExamByName(examName: string | null | undefined): ExamEntry | null {
  if (!examName) return null;
  return EXAM_REGISTRY.find((e) => e.examName === examName) ?? null;
}

/** True when an exam (by its DB name) has a practice-only corpus and should
 *  default the `/browse` kind filter to "practice" rather than "pyq". */
export function isPracticeOnlyExam(examName: string | null | undefined): boolean {
  if (!examName) return false;
  return EXAM_REGISTRY.some((e) => e.examName === examName && e.practiceOnly === true);
}

/**
 * PYQs tab href. When the user has picked an exam, the link applies the
 * `examId` filter directly. Without an exam UUID, links to the bare bank.
 */
export function resolveBankHref(examUuid: string | null | undefined): string {
  if (!examUuid) return "/browse";
  const sp = new URLSearchParams();
  sp.set("examId", examUuid);
  return `/browse?${sp.toString()}`;
}

/** Guides tab href. Falls back to `/guide` when the exam has no subtree. */
export function resolveGuidesHref(slug: string | null | undefined): string {
  const exam = getExamBySlug(slug ?? null);
  return exam?.guidesPath ?? "/guide";
}

/** Notes tab href. Falls back to `/notes` when the exam has no subtree. */
export function resolveNotesHref(slug: string | null | undefined): string {
  const exam = getExamBySlug(slug ?? null);
  return exam?.notesPath ?? "/notes";
}

/** True when the active exam is a school board (gets the `/board` reader + tab). */
export function isBoardExam(slug: string | null | undefined): boolean {
  return getExamBySlug(slug ?? null)?.boardExam === true;
}

/** True when the active exam has published mock tests (gates the "Mocks" tab). */
export function examHasMocks(slug: string | null | undefined): boolean {
  return getExamBySlug(slug ?? null)?.hasMocks === true;
}

/** The board exams, in registry order (drives the `/board` index). */
export const BOARD_EXAMS: readonly ExamEntry[] = EXAM_REGISTRY.filter(
  (e) => e.boardExam === true
);

/** The state boards on /board (`stateBoard`), in registry order. */
export const STATE_BOARD_EXAMS: readonly ExamEntry[] = EXAM_REGISTRY.filter((e) => e.stateBoard !== undefined);

/** Has a /board hub: a textbook board, or a state board. */
export function isOnBoard(entry: ExamEntry | null | undefined): boolean {
  return entry?.boardExam === true || entry?.stateBoard !== undefined;
}

/** The exam has /question-papers pages: a textbook board, or a board with papers only. */
export function hasQuestionPapers(entry: ExamEntry | null | undefined): boolean {
  return entry?.boardExam === true || entry?.pastPaperPages === true;
}

export const QUESTION_PAPER_EXAMS: readonly ExamEntry[] = EXAM_REGISTRY.filter(hasQuestionPapers);

/**
 * Distinct boards, in registry order — the written-paper builder's first
 * dropdown. Derived, so registering a new board exam surfaces it automatically.
 */
export const BOARDS: readonly Board[] = Array.from(
  new Set(EXAM_REGISTRY.map((e) => e.board).filter((b): b is Board => Boolean(b)))
);

/**
 * The classes a board actually has content for, ascending. Deliberately derived
 * from the registry rather than hard-coded 9..12, so the Std dropdown can only
 * ever offer a class the bank can fill.
 */
export function stdsForBoard(board: string | null | undefined): Std[] {
  if (!board) return [];
  return EXAM_REGISTRY.filter((e) => e.board === board)
    .map((e) => e.std!)
    .sort((a, b) => a - b);
}

/**
 * Resolve a (board, std) pair to its exam — the inverse of the conflation in the
 * `exams` table. Null when the pair has no corpus.
 */
export function getExamForBoardStd(
  board: string | null | undefined,
  std: number | null | undefined
): ExamEntry | null {
  if (!board || !std) return null;
  return EXAM_REGISTRY.find((e) => e.board === board && e.std === std) ?? null;
}

/** Board tab href — the exam's board hub when it has one (a textbook or a state board), else the index. */
export function resolveBoardHref(slug: string | null | undefined): string {
  const exam = getExamBySlug(slug ?? null);
  return exam && isOnBoard(exam) ? `/board/${exam.slug}` : "/board";
}

export type ActiveTab =
  | "bank"
  | "guides"
  | "notes"
  | "board"
  | "papers"
  | "mock"
  | "books"
  | "blog"
  | "about"
  | "fix"
  | "learn"
  | "homework";

/**
 * Maps a pathname to the primary-nav tab that owns it. Returns null for
 * routes outside the primary surfaces (bare dashboard, login, edit pages).
 *
 * Match is on path segments — `/browser-other` is not a `/browse` match.
 * `/dashboard/papers` is the collaborative paper builder (the Papers tab,
 * org-members only); bare `/dashboard` is admin tooling and owns no tab.
 */
export function getActiveTab(pathname: string): ActiveTab | null {
  const path = pathname.split("?")[0].split("#")[0];
  if (matchesSegment(path, "/browse")) return "bank";
  // The PYQs pages (2026-12-04): the exam page, its chapters and their
  // question pages. Not the old /questions/<id>/edit, which redirects to staff tooling.
  if (matchesSegment(path, "/questions") && !/\/edit\/?$/.test(path)) return "bank";
  if (matchesSegment(path, "/guide")) return "guides";
  if (matchesSegment(path, "/notes")) return "notes";
  if (matchesSegment(path, "/board")) return "board";
  if (matchesSegment(path, "/mock")) return "mock";
  if (matchesSegment(path, "/dashboard/papers")) return "papers";
  // Books — the superadmin PYQ-master-book reader. Its tab is drawn only for a
  // superadmin, but the mapping is unconditional: whoever can reach the route
  // should see which tab owns it.
  if (matchesSegment(path, "/books")) return "books";
  // Blog — public editorial. Unlike Books this owns no role gate; the tab is
  // drawn for everyone from sm up, and below sm it lives in the account menu
  // (see UserMenu) because the phone tab bar is a fixed five.
  if (matchesSegment(path, "/blog")) return "blog";
  // About — public, and the only tab that is an identity page rather than a
  // product surface. It owns a tab because "who is behind this?" is the
  // question the page exists to answer, and a Footer link alone was where
  // nobody looked.
  if (matchesSegment(path, "/about")) return "about";
  // Fix — /drill. Its tab is drawn only for graduate students (in Board's
  // slot, see lib/nav/fifthTab); for everyone else the route lights nothing.
  if (matchesSegment(path, "/drill")) return "fix";
  // Learn — Concept Ladder's lessons (2026-10-27). Its tab is drawn only for an
  // exam with a `learnPath`; the mapping is unconditional, like Books.
  if (matchesSegment(path, "/learn")) return "learn";
  // Homework: daily homework plans and each chapter's Top 10 PYQs. The tab
  // that replaced Learn for every visitor (2026-11-04).
  if (matchesSegment(path, "/homework")) return "homework";
  return null;
}

function matchesSegment(path: string, prefix: string): boolean {
  if (path === prefix) return true;
  if (path.startsWith(`${prefix}/`)) return true;
  return false;
}
