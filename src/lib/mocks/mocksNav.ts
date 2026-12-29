/**
 * Cross-exam navigation model for /mock, mirroring notesNav.ts. Derived from
 * EXAM_REGISTRY's `hasMocks` flag, so the left-rail exam switcher (All exams ·
 * NDA · NEET …) and the statically pre-rendered per-exam routes stay in sync
 * with the registry — a new exam's mocks surface in nav just by flipping
 * `hasMocks`, no hand-edited nav.
 *
 * Pure (no DB / no React); unit-tested in tests/mocks-nav.test.ts. The mock
 * DATA still comes from the DB (getPublishedMocks); this only shapes the nav.
 */

import { slugify } from "@/lib/slug";
import { EXAM_REGISTRY, PYQVAULT_EXAMS, getExamBySlug, type ExamEntry, type ExamSlug } from "@/lib/exam/examContext";
import { LIVE_INTL_EXAMS } from "@/lib/sites/intl";
import { comparePaperLabels, MOCK_TYPES, mocksOfType, type MockTypeSlug } from "@/lib/mocks/catalogue";
import { getBlueprint } from "@/lib/mocks/blueprints";
import { buildExamMenu, type ExamMenuItem } from "@/lib/nav/examMenuBuild";
import { orderMenuSubjects, type MenuSubject } from "@/lib/nav/menuSubjects";
import { subjectHash } from "@/lib/nav/subjectPick";
// Type-only: keeps this module pure (no DB import at runtime).
import type { MockListItem } from "@/lib/mocks/query";

export type MockExamNav = {
  slug: ExamSlug;
  /** Short label for the rail, e.g. "NDA". */
  displayName: string;
  /** Canonical exam name from the DB / registry, e.g. "NDA" — used to filter
   *  published mocks for the per-exam page. */
  examName: string;
};

/**
 * Exams that have published mock tests (`hasMocks`), in registry order. Lists
 * www's exams unless given another registry: the full EXAM_REGISTRY for the
 * pages to prerender, LIVE_INTL_EXAMS for the intl site's switcher.
 */
export function getMockExams(registry: readonly ExamEntry[] = PYQVAULT_EXAMS): MockExamNav[] {
  return registry.filter((e) => e.hasMocks === true).map((e) => ({
    slug: e.slug,
    displayName: e.displayName,
    examName: e.examName,
  }));
}

/** One mock exam by slug; null for an unknown slug OR an exam with no mocks. */
export function getMockExam(slug: string): MockExamNav | null {
  const e = EXAM_REGISTRY.find((x) => x.slug === slug && x.hasMocks === true);
  return e ? { slug: e.slug, displayName: e.displayName, examName: e.examName } : null;
}

/**
 * A registry FAMILY with two or more mock exams, shown as ONE rail link and ONE
 * /mock card that opens a family page (/mock/exam/<slug>). MPSC has six mock
 * exams (Prelims + five Mains); listed flat they buried the rest of the rail.
 * A family with a single mock exam stays that exam — a page holding one card
 * would be a detour.
 */
export type MockFamilyNav = {
  /** "mpsc": the family name as a URL segment (familySlug); tested never to collide with an exam slug. */
  slug: string;
  /** "MPSC" — the registry `family`. */
  name: string;
  /** Members by `familyStage` in first-seen registry order; `stage: null` when the family has none. */
  stages: { stage: string | null; members: MockExamNav[] }[];
};

const urlSegment = slugify;

/**
 * A family page's slug: its name dashed ("SSC" -> "ssc"). When that is already an exam's own
 * page, the family's axis is added: the family was "SSC CGL" until 2026-11-13, whose dashed
 * name is Tier I's page, so it lived at "ssc-cgl-tiers" (now a redirect, next.config.mjs).
 */
function familySlug(family: string, axis: string | undefined): string {
  const base = urlSegment(family);
  return EXAM_REGISTRY.some((e) => e.slug === base) ? `${base}-${urlSegment(axis ?? "exam")}s` : base;
}

export function getMockFamilies(registry: readonly ExamEntry[] = PYQVAULT_EXAMS): MockFamilyNav[] {
  const byFamily = new Map<string, MockFamilyNav>();
  for (const e of registry) {
    if (e.hasMocks !== true || !e.family) continue;
    let fam = byFamily.get(e.family);
    if (!fam) {
      fam = { slug: familySlug(e.family, e.familyAxis), name: e.family, stages: [] };
      byFamily.set(e.family, fam);
    }
    const stage = e.familyStage ?? null;
    let group = fam.stages.find((s) => s.stage === stage);
    if (!group) {
      group = { stage, members: [] };
      fam.stages.push(group);
    }
    group.members.push({ slug: e.slug, displayName: e.displayName, examName: e.examName });
  }
  return [...byFamily.values()].filter((f) => f.stages.reduce((n, s) => n + s.members.length, 0) >= 2);
}

export function getMockFamily(slug: string): MockFamilyNav | null {
  return getMockFamilies().find((f) => f.slug === slug) ?? null;
}

/** The collapsed family a mock exam belongs to; null for a lone exam. */
export function mockFamilyOf(examSlug: string): MockFamilyNav | null {
  return getMockFamilies().find((f) => f.stages.some((s) => s.members.some((m) => m.slug === examSlug))) ?? null;
}

const familyMembers = (f: MockFamilyNav) => f.stages.flatMap((s) => s.members);

/** A mock exam's link, or its collapsed family's one link, active on each member's own page (`alsoActive`). */
function mockFamilyLink(examSlug: string) {
  const fam = mockFamilyOf(examSlug);
  if (!fam) return null;
  const members = familyMembers(fam).map((m) => m.slug as string);
  return {
    href: `/mock/exam/${fam.slug}`,
    label: fam.name,
    slug: fam.slug,
    members,
    alsoActive: members.map((m) => `/mock/exam/${m}`),
  };
}

/**
 * The Mocks tab's exam menu: the shared one (lib/nav/examMenuBuild), a
 * collapsed family as ONE link because it has its own page. `currentExamSlug`
 * is the page's exam, or its family's slug on a family page.
 */
export function mockSideNav(currentExamSlug?: string, subjects: MenuSubject[] = []): ExamMenuItem[] {
  const family = currentExamSlug ? getMockFamily(currentExamSlug) : null;
  const slug = family ? (familyMembers(family)[0].slug as string) : currentExamSlug;
  const intl = getExamBySlug(slug)?.site === "intl";
  return buildExamMenu({
    allHref: "/mock",
    examHref: (s) => `/mock/exam/${s}`,
    examSlugs: getMockExams(intl ? LIVE_INTL_EXAMS : PYQVAULT_EXAMS).map((e) => e.slug),
    familyLink: mockFamilyLink,
    ...(slug && { current: { slug, subjects } }),
  });
}

/** "Paper I — Mathematics" -> "Mathematics": the menu row's name for a paper. */
function paperMenuLabel(paperLabel: string): string {
  const name = paperLabel.replace(/^Paper\s+\S+\s+—\s+/, "");
  return name === "General Ability Test" ? "GAT" : name;
}

/**
 * What the menu lists under an exam on Mocks: its papers when it sits two or
 * more (NDA's Mathematics and GAT; each opens the exam page on that paper),
 * else the subjects of its chapter tests, else nothing. `mocks` is that exam's.
 */
export function mockMenuSubjects(examSlug: string, mocks: readonly MockListItem[]): MenuSubject[] {
  const papers = mockPapers(examSlug, mocks);
  if (papers.length > 1) return papers.map((p) => ({ ...p, href: `/mock/exam/${examSlug}${subjectHash(p.key)}` }));
  const sections = [...new Set(mocks.filter((m) => m.scope === "sectional").map((m) => m.sections[0]?.label))].filter(
    (l): l is string => Boolean(l)
  );
  if (sections.length < 2) return [];
  return orderMenuSubjects(
    sections.map((label) => ({ key: label, label, href: `/mock/exam/${examSlug}/sectional${subjectHash(label)}` }))
  );
}

/** The exam's papers that have been sat as past papers, in printed order. */
export function mockPapers(examSlug: string, mocks: readonly MockListItem[]): { key: string; label: string }[] {
  const printed = new Set<string>();
  for (const m of mocks) {
    if (m.scope !== "full" || m.source !== "pyq") continue;
    const label = getBlueprint(examSlug, m.paperCode)?.paperLabel;
    if (label) printed.add(label);
  }
  return [...printed].sort(comparePaperLabels).map((l) => ({ key: slugify(paperMenuLabel(l)), label: paperMenuLabel(l) }));
}

/** Which of `mockPapers` a mock belongs to; null for a code no blueprint names. */
export function mockPaperKey(examSlug: string, paperCode: string): string | null {
  const label = getBlueprint(examSlug, paperCode)?.paperLabel;
  return label ? slugify(paperMenuLabel(label)) : null;
}

/** Slugs to statically pre-render for /mock/exam/[examSlug] — exams and family pages. */
export function mockExamSlugs(): string[] {
  return [
    ...getMockExams(EXAM_REGISTRY).map((e) => e.slug as string),
    ...getMockFamilies(EXAM_REGISTRY).map((f) => f.slug),
  ];
}

/**
 * The mock exams as prose, for /mock's indexed <title> + description:
 * "NDA", "NDA and NEET", "NDA, CDS and NEET". "and", not "&": an exam's own
 * name can hold an ampersand ("MPSC Group B & C"). Derived rather than hand-written
 * because the hardcoded "NDA & NEET" copy went stale the moment a third exam
 * shipped — an indexed page naming two exams while serving three. Registry
 * order, so the output is deterministic.
 */
export function mockExamNames(): string {
  // Registry order, not the menu's: this is an indexed title, and it should not
  // move when the menu is re-ordered. A collapsed family is named once ("MPSC").
  const names = [...new Set(getMockExams().map((e) => mockFamilyOf(e.slug)?.name ?? e.displayName))];
  if (names.length === 0) return "";
  if (names.length === 1) return names[0];
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

/**
 * /start's "For an entrance exam" line: the exams whose loop is the mock loop,
 * each collapsed family named once. Board exams are left out (their loop is the
 * book, and their mocks are chapter tests), as are exams with no mocks. Derived,
 * because the hand-typed "NDA, CDS, NEET, MHT-CET, JEE Mains, IPMAT" had missed
 * six exams by 2026-11-07.
 */
export function entranceMockExamNames(): string[] {
  const out: string[] = [];
  for (const e of getMockExams()) {
    if (getExamBySlug(e.slug)?.boardExam) continue;
    const name = mockFamilyOf(e.slug)?.name ?? e.displayName;
    if (!out.includes(name)) out.push(name);
  }
  return out;
}

/** One exam's card on the /mock picker. Every number is DERIVED from the rows
 *  /mock already fetches, so a new sitting updates the card by itself. */
export type MockExamCard = MockExamNav & {
  /** Published mocks for this exam, ALL types. 0 renders as "coming soon". */
  count: number;
  /**
   * How many of each type, so the card can name them separately ("36 past
   * papers · 27 practice mocks") instead of a single total that hides the
   * difference between the real thing and a simulation of it.
   */
  byType: Record<MockTypeSlug, number>;
  /**
   * Oldest / newest SITTING; both 0 when this exam has published no past paper.
   *
   * PAST PAPERS ONLY. The span is printed beside the exam name as a claim about
   * real sittings, and no other type has one — an assembled paper is built, not
   * sat. Reading a stray year off one would widen a span that says otherwise.
   */
  firstYear: number;
  lastYear: number;
  /** Distinct papers a sitting is made of — NDA 2 (Maths + GAT), CDS/NEET 1. */
  paperCount: number;
};

/**
 * The /mock exam picker's model, in EXAM_REGISTRY order.
 *
 * /mock used to render every published mock as one flat exam -> year -> card
 * list — 63 cards under 29 headings, ~7 screens on desktop and ~11 on mobile,
 * with the exam filter living only in a rail that is a Sheet below `lg`. Its
 * ordering was also an accident: it sorted on newest year and fell through to
 * a localeCompare tiebreak, and since all three exams have a 2026 sitting the
 * tiebreak decided the page. That put CDS (6 attempts) above NDA (252) and
 * disagreed with the rail beside it, which has always been registry order.
 *
 * So this is a picker, matching /notes' index and /guide's picker — /mock was
 * the only cross-exam surface that dumped every leaf. Per-exam listing already
 * lived at /mock/exam/[slug], which until now was linked from nowhere.
 *
 * Rows whose examName is not a mock-exam are IGNORED rather than dropped
 * silently into a void: tests/mocks-registry.test.ts is the standing probe
 * that stops such a row existing, because the flat list used to render
 * whatever the DB returned and a picker cannot.
 */
export function buildMockExamCards(mocks: MockListItem[]): MockExamCard[] {
  return getMockExams().map((exam) => {
    const mine = mocks.filter((m) => m.examName === exam.examName);
    const years = mocksOfType(mine, "past-papers")
      .map((m) => m.pyqYear)
      .filter((y): y is number => typeof y === "number");
    const byType = Object.fromEntries(
      MOCK_TYPES.map((t) => [t.slug, mocksOfType(mine, t.slug).length])
    ) as Record<MockTypeSlug, number>;
    return {
      ...exam,
      count: mine.length,
      byType,
      firstYear: years.length ? Math.min(...years) : 0,
      lastYear: years.length ? Math.max(...years) : 0,
      paperCount: new Set(mine.map((m) => m.paperCode)).size,
    };
  });
}

/** One /mock picker entry: a lone exam, or a collapsed family summing its members. */
export type MockCatalogueEntry =
  | { kind: "exam"; card: MockExamCard }
  | { kind: "family"; family: MockFamilyNav; card: MockExamCard; memberSlugs: ExamSlug[] };

/**
 * The /mock picker in registry order, each collapsed family folded into ONE
 * entry at its first member's position. The family card's numbers are summed /
 * spanned over its members' cards, so they stay derived like every other card.
 */
export function buildMockCatalogueEntries(mocks: MockListItem[]): MockCatalogueEntry[] {
  const cards = buildMockExamCards(mocks);
  const out: MockCatalogueEntry[] = [];
  const seen = new Set<string>();
  for (const card of cards) {
    const fam = mockFamilyOf(card.slug);
    if (!fam) {
      out.push({ kind: "exam", card });
      continue;
    }
    if (seen.has(fam.slug)) continue;
    seen.add(fam.slug);
    const memberSlugs = familyMembers(fam).map((m) => m.slug);
    const mine = cards.filter((c) => memberSlugs.includes(c.slug));
    const firsts = mine.map((c) => c.firstYear).filter((y) => y > 0);
    const lasts = mine.map((c) => c.lastYear).filter((y) => y > 0);
    const byType = Object.fromEntries(
      MOCK_TYPES.map((t) => [t.slug, mine.reduce((n, c) => n + c.byType[t.slug], 0)])
    ) as Record<MockTypeSlug, number>;
    out.push({
      kind: "family",
      family: fam,
      memberSlugs,
      card: {
        slug: card.slug,
        displayName: fam.name,
        examName: fam.name,
        count: mine.reduce((n, c) => n + c.count, 0),
        byType,
        firstYear: firsts.length ? Math.min(...firsts) : 0,
        lastYear: lasts.length ? Math.max(...lasts) : 0,
        paperCount: mine.length,
      },
    });
  }
  return out;
}

/**
 * "36 past papers (2017–2026) · 27 practice" — every part derived.
 *
 * Broken down BY TYPE rather than a single total, because "63 mocks" would hide
 * the difference between the real thing and a simulation of it, and the year
 * span only ever describes the past papers. A type with none is omitted rather
 * than printed as a zero.
 */
export function mockCardMetaLine(card: MockExamCard): string {
  if (card.count === 0) return "Coming soon";
  const parts: string[] = [];

  const past = card.byType["past-papers"];
  if (past > 0) {
    const span =
      card.firstYear === 0
        ? ""
        : card.firstYear === card.lastYear
          ? ` (${card.firstYear})`
          : ` (${card.firstYear}–${card.lastYear})`;
    parts.push(`${past} past ${past === 1 ? "paper" : "papers"}${span}`);
  }
  if (card.byType["practice"] > 0) parts.push(`${card.byType["practice"]} practice`);
  const sectional = card.byType["sectional"];
  if (sectional > 0) {
    // A board exam's sectional mocks are chapter tests (its card says so).
    parts.push(
      getExamBySlug(card.slug)?.boardExam
        ? `${sectional} chapter ${sectional === 1 ? "test" : "tests"}`
        : `${sectional} sectional`
    );
  }
  return parts.join(" · ");
}

/**
 * The /mock card's tagline and blurb for an exam with no hand-written copy.
 *
 * Only an exam with whole papers (past or practice) is promised full papers.
 * One with sectional mocks alone gets "Sectional tests", and a board exam's are
 * chapter tests: until 2026-11-07 the four board exams' cards read "Full-length
 * papers" over 15-55 chapter tests and no paper at all.
 */
export function mockCardFallbackCopy(card: MockExamCard): { tagline: string; blurb: string } {
  const whole = card.byType["past-papers"] + card.byType["practice"];
  if (whole === 0 && card.byType["sectional"] > 0) {
    if (getExamBySlug(card.slug)?.boardExam) {
      return {
        tagline: "Chapter tests",
        blurb: `Timed chapter tests from ${card.examName} questions, marked for you.`,
      };
    }
    return {
      tagline: "Sectional tests",
      blurb: `Timed ${card.examName} sectional tests, marked the way the exam marks them.`,
    };
  }
  return {
    tagline: "Full-length papers",
    blurb: `Full ${card.examName} papers as timed tests, marked the way the exam marks them.`,
  };
}

/**
 * /pricing in the student's own exam (2026-11-02): what the pass opens for it,
 * in the same words as that exam's /mock card. Null when it has no mocks, so
 * the page says nothing rather than "opens 0 mocks".
 */
export function passLineForExam(card: MockExamCard | undefined): string | null {
  if (!card || card.count === 0) return null;
  return `For ${card.displayName}, the pass opens every mock: ${mockCardMetaLine(card)}.`;
}
