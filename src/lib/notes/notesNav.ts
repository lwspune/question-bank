/**
 * Cross-exam navigation model for /notes, derived entirely from the
 * NOTES_CHAPTERS registry (through its generated nav index —
 * `npm run notes:nav-index`) + EXAM_REGISTRY. The /notes top index and the
 * per-exam hubs (/notes/<examSlug>) render from these groupings, so adding a
 * new exam's notes is just a registry entry — no new hand-written hub page.
 *
 * Pure (no DB / no React); unit-tested in tests/notes-nav.test.ts.
 */

import { EXAM_REGISTRY, PYQVAULT_EXAMS, getExamBySlug, type ExamEntry, type ExamSlug } from "@/lib/exam/examContext";
// The generated index, NOT the registry: this module is on every page through
// AppHeader, and the registry imports the whole notes corpus. See notesNavIndex.ts.
import { NOTES_NAV_INDEX } from "@/lib/notes/notesNavIndex.generated";
import type { NotesNavEntry } from "@/lib/notes/notesNavIndex";
import { chapterExamNames } from "@/lib/notes/alsoExams";
import { buildExamMenu, type ExamMenuItem } from "@/lib/nav/examMenuBuild";
import { menuSubjectName, orderMenuSubjects, subjectLabels, type MenuSubject } from "@/lib/nav/menuSubjects";

export type NotesSubjectGroup = {
  /** URL segment, e.g. "nda-biology" → /notes/nda-biology. */
  subjectRoute: string;
  /** Display label, e.g. "NDA Biology". */
  subjectDisplay: string;
  chapterCount: number;
  subtopicCount: number;
};

export type NotesExamGroup = {
  slug: ExamSlug;
  /** Short label, e.g. "NDA". */
  displayName: string;
  /** Canonical exam name from the DB / registry, e.g. "NDA". */
  examName: string;
  subjects: NotesSubjectGroup[];
};

/**
 * Build the subject groups for a single exam (registration order preserved). A chapter counts
 * under its registered exam and under each of its `alsoExams` (lib/notes/alsoExams.ts). Pure.
 */
export function groupNotesSubjectsForExam(index: readonly NotesNavEntry[], examName: string): NotesSubjectGroup[] {
  const bySubject = new Map<string, NotesSubjectGroup>();
  for (const c of index) {
    if (!chapterExamNames(c).includes(examName)) continue;
    const existing = bySubject.get(c.subjectRoute);
    const subtopics = c.subtopicCount;
    if (existing) {
      existing.chapterCount += 1;
      existing.subtopicCount += subtopics;
    } else {
      bySubject.set(c.subjectRoute, {
        subjectRoute: c.subjectRoute,
        subjectDisplay: c.subjectDisplay,
        chapterCount: 1,
        subtopicCount: subtopics,
      });
    }
  }
  return [...bySubject.values()];
}

/**
 * All exams that have at least one notes subject, in registry order. Used by
 * the /notes cross-exam index, so it lists www's exams unless given another
 * registry (the full EXAM_REGISTRY when prerendering every exam's hub).
 */
export function getNotesExamGroups(registry: readonly ExamEntry[] = PYQVAULT_EXAMS): NotesExamGroup[] {
  return registry.map(toExamGroup).filter((g) => g.subjects.length > 0);
}

/**
 * How many notes chapters www lists: the homepage's "N chapters so far". The
 * same count /notes shows, so it leaves out the intl exams, whose notes live on
 * intl.pyqvault.com (the homepage once counted IMAT's 46 into it).
 */
export function wwwNotesChapterCount(): number {
  // Distinct chapters: a chapter shared by two exams (alsoExams) is one chapter, not two.
  const www = new Set<string>(PYQVAULT_EXAMS.map((e) => e.examName));
  return NOTES_NAV_INDEX.filter((c) => www.has(c.examName)).length;
}

/**
 * One exam's group by slug. Returns the entry even when it has zero notes
 * subjects (so /notes/<slug> can show an honest "coming soon" instead of
 * 404). Returns null only for an unknown slug.
 */
export function getNotesExamGroup(slug: string): NotesExamGroup | null {
  const entry = EXAM_REGISTRY.find((e) => e.slug === slug);
  return entry ? toExamGroup(entry) : null;
}

function toExamGroup(entry: ExamEntry): NotesExamGroup {
  return {
    slug: entry.slug,
    displayName: entry.displayName,
    examName: entry.examName,
    subjects: groupNotesSubjectsForExam(NOTES_NAV_INDEX, entry.examName),
  };
}

/** Slugs of exams that should be statically pre-rendered for /notes/[slug]. */
export function notesExamSlugs(): ExamSlug[] {
  return EXAM_REGISTRY.map((e) => e.slug);
}

/** An exam's notes subjects as menu rows, each opening its own page. */
function notesMenuSubjects(group: NotesExamGroup): MenuSubject[] {
  const labels = subjectLabels(
    group.subjects.map((s) => ({ title: s.subjectDisplay, subjectName: s.subjectDisplay })),
    group.displayName
  );
  return orderMenuSubjects(
    group.subjects.map((s, i) => ({ key: s.subjectRoute, label: menuSubjectName(labels[i]), href: `/notes/${s.subjectRoute}` }))
  );
}

/**
 * The Notes tab's exam menu: the shared one (lib/nav/examMenuBuild) over the
 * exams with notes. On an international exam's page (intl.pyqvault.com,
 * 2026-10-30) only the international ones. Chosen by the exam, never by the
 * host, so the page stays cacheable.
 */
export function notesExamSideNav(currentExamSlug?: string): ExamMenuItem[] {
  const intl = getExamBySlug(currentExamSlug)?.site === "intl";
  const registry = intl ? EXAM_REGISTRY.filter((e) => e.site === "intl") : PYQVAULT_EXAMS;
  const group = currentExamSlug ? getNotesExamGroup(currentExamSlug) : null;
  return buildExamMenu({
    allHref: "/notes",
    examHref: (s) => `/notes/${s}`,
    examSlugs: getNotesExamGroups(registry).map((g) => g.slug),
    ...(group && { current: { slug: group.slug, subjects: notesMenuSubjects(group) } }),
  });
}

/**
 * The menu inside a notes chapter: the page's own list (its topics), under a
 * short way back up: All exams, and the exam with its subjects folded. Not
 * every exam: these are ~2,000 cached pages, and the full list would add ~40
 * links to each (PAGE_WEIGHT_SPEC.md).
 */
export function notesReadingSideNav(
  examName: string,
  listLabel: string,
  items: readonly { href: string; label: string }[]
): ExamMenuItem[] {
  const entry = EXAM_REGISTRY.find((e) => e.examName === examName);
  const own = items.map((i) => ({ ...i, group: { label: listLabel } }));
  if (!entry) return own;
  return [
    { href: entry.site === "intl" ? "/" : "/notes", label: "All exams", quiet: true },
    { href: `/notes/${entry.slug}`, label: entry.displayName, quiet: true, subjectsClosed: true, subjects: notesMenuSubjects(toExamGroup(entry)) },
    ...own,
  ];
}
