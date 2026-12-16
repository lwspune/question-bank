/**
 * PROD-CONTRACT — /notes chapter intros state BANK COUNTS in prose ("165
 * past-year questions across 2017–2026"). Nothing asserted them, so on
 * 2026-09-14 44 of 50 noted NDA chapters were stating a stale number — in the
 * page body, the subject-landing cards, the print cover AND `metadata
 * .description`, i.e. the text Google indexes for those pages.
 *
 * This is the /notes half of the same class the guide `_data` tables carry.
 * The guide tables are gated by their own integrity tests; the intros were not.
 *
 * SCOPE WIDENED 2026-09-20, from NDA-only to EVERY exam. The NDA-only filter
 * was not a stated decision, just where the 2026-09-14 backfill started — and
 * the drift it could not see was real: MHT-CET Indefinite Integration had read
 * "121 PYQs" since 2026-06-30, on a page whose own card, ~300px lower, printed
 * the live 159. Six chapters across MHT-CET, JEE Mains and CDS were stale.
 *
 * WIDENING IS NOT "DELETE THE FILTER" — the live map must then be keyed by
 * EXAM TOO. `Mathematics / Indefinite Integration` exists under NDA, MH HSC
 * Class 12 AND Worksheets; `Maths / Matrices` under MHT-CET and JEE Mains. A
 * subject+chapter key silently merged them and reported every NDA Maths
 * chapter as holding 2,280 questions — a gate that fails everywhere is as
 * useless as one that looks nowhere. Same lesson the syllabus-map loaders
 * carry: scope by BOTH axes, never one.
 *
 * CONTRACT (deliberately narrow so it cannot be brittle):
 *   1. Every "<N> PYQs/questions" claim in a noted chapter intro OR its
 *      optional `cardBlurb` must equal
 *      that chapter's live PUBLIC pyq count, one of its subtopics' live
 *      counts, or the SUM OF TWO of them. Intros legitimately cite all three —
 *      Indefinite Integration quotes its chapter total AND "Integration by
 *      Substitution (18 PYQs)", and Mathematical Logic says "drill Negation
 *      and Finding Truth Values first — 30 questions", which is 14 + 16. So
 *      the test must not force every number to the chapter total; that is
 *      exactly the mistake a naive backfill would make, and on the pair-sum
 *      case it would push a CORRECT number to a wrong one.
 *   2. A stated year range must not END BEFORE the chapter's newest live PYQ
 *      year. ("2017–2025" on a chapter that now holds a 2026 question
 *      under-claims the bank.)
 *
 * NOT EVERY NUMBER IN AN INTRO IS A BANK COUNT. CDS Number System says "100
 * questions in 120 minutes" — a fact about the PAPER, which no bank count will
 * ever match. Those are declared in EXEMPT below rather than papered over by a
 * looser regex, so each one stays a human decision that is visible in review.
 *
 * SUBTOPIC `whyItMatters` COUNTS ARE **NOT** GATED HERE. They carry the same
 * class of claim (130 of them) and 65 are currently stale — too much shipped
 * editorial copy to rewrite behind a gate flip. `npm run notes:intro` reports
 * them as triage; the backfill is logged in ROADMAP.md.
 *
 * KNOWN, ACCEPTED WEAKNESS: rule 1 cannot tell WHICH subtopic a claim refers
 * to, so a subtopic claim that coincidentally equals a different subtopic's
 * count passes, and the pair-sum allowance widens that a little further. It
 * still catches every drift where the number matches nothing.
 */
import { describe, it, expect, beforeAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { NOTES_CHAPTERS } from "@/lib/notes/chapters";
import { foldAlsoExams, liveKey, loadNotesLive } from "../scripts/lib/notesLiveCounts";
import {
  extractCountClaims,
  extractHardClaims,
  extractOfThemClaims,
  allowedCounts,
  isExemptCount,
  YEAR_LIKE_MIN,
} from "@/lib/notes/introAudit";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

/**
 * The claim regex and the allowed-counts rule live in src/lib/notes/introAudit
 * .ts (spec: tests/notes-intro-audit.test.ts), shared with `npm run
 * notes:intro`. A gate and a probe that disagree about what a claim IS are
 * worse than either alone.
 */
/** "2017–2026", "2017-2026" (en dash, em dash or hyphen) */
const RANGE = /(\d{4})\s*[–—-]\s*(\d{4})/g;

/**
 * Both rules scan the intro AND the optional `cardBlurb` together. The blurb is
 * the line that actually reaches the subject-landing card, <meta description>
 * and JSON-LD, so a count stated there is MORE exposed than one in the intro,
 * not less. (The 76 chapters with no authored blurb derive theirs from the
 * intro's first sentence, which this already covers.)
 */
/**
 * Content claims checked by hand against the live bank on 2026-11-17, as
 * "<route> <n>". Each is a sum of named subtopics, a year or kind subset, or a
 * read of the questions. Adding one means checking it; the test above fails
 * on any content claim not listed here.
 */
const CHECKED_CONTENT_CLAIMS = new Set([
  "ssc-cgl-static-gk/sports-and-games 16", // HARD by year, PUBLIC pyq, Tier I: 2023 none, 2025 16 (2026-11-23)
  "jee-mains-maths/differential-equations 71", // linear: Integrating Factor 27 + Using a Linear Solution 22 + Integrating Factors in Disguise 22
  "jee-mains-maths/complex-numbers 59", // sets of points: Regions 26 + Lines and Circles 17 + Arcs and Conic Loci 16
  "jee-mains-maths/application-of-derivatives 63", // max/min: Greatest and Least 26 + Local Maxima 19 + Optimisation 18
  "jee-mains-maths/determinants 82", // the five linear-system subtopics 19+18+18+17+10
  "jee-mains-maths/statistics 74", // stems naming variance, standard deviation or sigma: 74 of 88
  "jee-mains-physics/electrostatics 81", // capacitors: 33 + 25 + 23
  "cds-english/vocabulary 300", // the six Synonyms (151) + six Antonyms (149) subtopics
  "afcat-maths/speed-time-distance 24", // question_kind pyq
  "afcat-maths/decimals-fractions 13", // question_kind pyq
  "afcat-maths/time-work 18", // question_kind pyq
  "cds-economics/money-banking-finance 25", // pyq_year 2023 + 2024
  "ssc-cgl-reasoning/mirror-images 119", // two solutions name a horizontal mirror; the third is read from its figure
  "ssc-cgl-tier-2-reasoning/data-sufficiency 10", // seating or line-up stems: 10 of 14
  "ssc-cgl-tier-2-reasoning/blood-relations 11", // symbol-code stems: 11 of 15
  "ssc-cgl-tier-2-computer/networks 7", // switch / gateway / LAN-device stems: 7 of 11
  // MPSC, checked 2026-12-16. "Group B papers" = pyq_note "Group B ..." without the joint "Group B & C" 2023 paper.
  "mpsc-group-b-c-history/british-rule 56", // Group B papers: 56 of 79
  "mpsc-group-b-c-history/indian-national-movement 59", // Group B papers: 59 of 107
  "mpsc-group-b-c-geography/geography-of-maharashtra 118", // Group B papers: 118 of 197
  "mpsc-group-b-c-general-science/environment 3", // ozone layer 1 + greenhouse gas 1 + greenhouse factors 1, of 7
  "mpsc-group-b-c-general-science/biology 51", // animal subtopics: Protozoa 14 + Annelids 11 + Fishes 13 + Reptiles 13
  "mpsc-state-services-general-science/science-and-technology 4", // devices statement set, digital signals, lidar, MRI (the intro names the other 4)
  "mpsc-state-services-polity/rights-laws-and-policy 2", // Maharashtra liquor permits + Animal Preservation Act (was "3": the home-brew stem names no state)
  "mpsc-state-services-polity/judiciary 4", // Bommai, Kesavananda, basic-structure verdict, the 24th Amendment case
  "mpsc-state-services-polity/local-self-government 4", // ZP no-confidence, ZP elections, ZP President, the 2024 Gram Panchayat GR
]);

const claimText = (c: any) =>
  [c.chapter.intro, c.chapter.cardBlurb].filter(Boolean).join(" ");

type Live = {
  chapter: Map<string, number>;
  /** Every single subtopic count, plus every two-subtopic sum. */
  subtopic: Map<string, Set<number>>;
  maxYear: Map<string, number>;
  /** Chapter HARD total plus every subtopic's HARD count and pair sum. */
  hard: Map<string, Set<number>>;
  /** Difficulty and format counts per chapter (lib/notesLiveCounts classes). */
  classes: Map<string, Map<string, number>>;
};

/**
 * Keyed by EXAM + subject + chapter. All three are load-bearing: chapter names
 * repeat across exams ("Indefinite Integration" under NDA, MH HSC Class 12 and
 * Worksheets) and so do subject names ("Maths" under MHT-CET and JEE Mains).
 *
 * This is not hypothetical. While widening the test, a two-argument key left in
 * place against three-argument calls silently dropped the chapter — every NDA
 * Maths chapter then reported 2,280 questions, and the year rule reported five
 * chapters as stale whose ranges were in fact correct. A merged key does not
 * fail loudly; it answers a different question.
 */
const key = liveKey;

/**
 * The counts come from scripts/lib/notesLiveCounts.ts, shared with `npm run
 * notes:intro` (spec: tests/notes-live-counts.test.ts). It reads bare ids and
 * pages after the last one: the embed + OFFSET read this file had before cost
 * ~54 GB of database reads per daily run (2026-11-08).
 */
async function loadLive(db: SupabaseClient): Promise<Live> {
  const { chapter, perSub, perYear, maxYear, hardChapter, hardPerSub, classes } = foldAlsoExams(await loadNotesLive(db), NOTES_CHAPTERS);
  // Singles AND pair sums, via the shared core.
  const subtopic = new Map<string, Set<number>>();
  for (const [k, m] of perSub) {
    subtopic.set(k, allowedCounts(chapter.get(k) ?? 0, [...m.values()], [...(perYear.get(k)?.values() ?? [])]));
  }
  const hard = new Map<string, Set<number>>();
  for (const k of chapter.keys()) {
    hard.set(k, allowedCounts(hardChapter.get(k) ?? 0, [...(hardPerSub.get(k)?.values() ?? [])]));
  }
  return { chapter, subtopic, maxYear, hard, classes };
}

describe.skipIf(!HAS_ENV)("/notes chapter intros state live bank counts", () => {
  let live: Live;

  beforeAll(async () => {
    const db = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      { auth: { persistSession: false } },
    );
    live = await loadLive(db);
  }, 120_000);

  it("no chapter is big enough for a year-shaped number to be its count", () => {
    // extractCountClaims drops YEAR_LIKE_MIN..YEAR_LIKE_MAX as years. That is only
    // safe while every chapter stays below YEAR_LIKE_MIN (largest 1,036 on 2026-11-05).
    const tooBig = [...live.chapter].filter(([, n]) => n >= YEAR_LIKE_MIN).map(([k, n]) => `${k}: ${n}`);
    expect(tooBig).toEqual([]);
  });

  it("every count claimed in an intro matches the chapter or one of its subtopics", () => {
    const bad: string[] = [];
    for (const c of NOTES_CHAPTERS as any[]) {
      const route = `${c.subjectRoute}/${c.chapterSlug}`;
      const k = key(c.examName, c.subjectName, c.chapter.chapterName);
      const total = live.chapter.get(k);
      if (total === undefined) continue; // chapter resolution is another test's job
      const subs = live.subtopic.get(k) ?? new Set<number>();
      for (const n of extractCountClaims(claimText(c))) {
        if (n === total || subs.has(n) || isExemptCount(route, n)) continue;
        bad.push(
          `${route}: intro/cardBlurb claims ${n}, live chapter ${total}` +
            ` (subtopic counts + pair sums: ${[...subs].sort((a, b) => b - a).join(", ")})`,
        );
      }
    }
    expect(bad).toEqual([]);
  });

  // 2026-11-17 (SUGGESTIONS 2026-09-14): "22 of them HARD" sits in the same
  // sentence as a guarded count, so it drifted while its neighbour stayed right.
  it("every 'N of them HARD' in an intro matches the chapter's or a subtopic's live HARD count", () => {
    const bad: string[] = [];
    for (const c of NOTES_CHAPTERS as any[]) {
      const k = key(c.examName, c.subjectName, c.chapter.chapterName);
      const allowed = live.hard.get(k);
      if (!allowed) continue;
      for (const n of extractHardClaims(claimText(c))) {
        if (allowed.has(n)) continue;
        bad.push(`${c.subjectRoute}/${c.chapterSlug}: claims ${n} HARD (live: ${[...allowed].sort((a, b) => b - a).slice(0, 8).join(", ")})`);
      }
    }
    expect(bad).toEqual([]);
  });

  // 2026-11-17 (SUGGESTIONS 2026-09-14): the other "N of them" claims. A
  // difficulty or format claim must equal the chapter's live count; a claim
  // about content ("71 of them are linear equations") no count can check, so it
  // must be a chapter or subtopic count, or on CHECKED_CONTENT_CLAIMS below.
  it("every other 'N of them' in an intro matches its live count or a hand-checked claim", () => {
    const bad: string[] = [];
    for (const c of NOTES_CHAPTERS as any[]) {
      const route = `${c.subjectRoute}/${c.chapterSlug}`;
      const k = key(c.examName, c.subjectName, c.chapter.chapterName);
      const total = live.chapter.get(k);
      if (total === undefined) continue;
      const cls = live.classes.get(k) ?? new Map<string, number>();
      const subs = live.subtopic.get(k) ?? new Set<number>();
      for (const { n, cls: kind } of extractOfThemClaims(claimText(c))) {
        if (kind !== "other") {
          if ((cls.get(kind) ?? 0) !== n) bad.push(`${route}: claims ${n} of them ${kind}, live ${cls.get(kind) ?? 0}`);
          continue;
        }
        if (n === total || subs.has(n) || CHECKED_CONTENT_CLAIMS.has(`${route} ${n}`)) continue;
        bad.push(`${route}: content claim "${n} of them" is not a live count; check it by hand and add it to CHECKED_CONTENT_CLAIMS`);
      }
    }
    expect(bad).toEqual([]);
  });

  it("no intro year range ends before the chapter's newest live PYQ", () => {
    const bad: string[] = [];
    for (const c of NOTES_CHAPTERS as any[]) {
      const k = key(c.examName, c.subjectName, c.chapter.chapterName);
      const newest = live.maxYear.get(k);
      if (newest === undefined) continue;
      for (const m of claimText(c).matchAll(RANGE)) {
        const end = Number(m[2]);
        if (end >= newest) continue;
        bad.push(`${c.subjectRoute}/${c.chapterSlug}: intro/cardBlurb says ${m[1]}–${end}, newest live PYQ ${newest}`);
      }
    }
    expect(bad).toEqual([]);
  });
});
