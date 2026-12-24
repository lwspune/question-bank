/**
 * Where the PYQs tab goes (owner, 2026-12-04): the chapter the student was
 * last on in their exam, else that exam's page, else the exam picker.
 *
 * The server renders the tab with the exam page (no storage on the server,
 * and the header is cached for everyone); the browser then swaps in the
 * remembered chapter. Pure. Spec: tests/pyqs-core.test.ts.
 */
import { isOwnChapterHref, type LastChapters } from "@/lib/pyqs/lastChapter";
import type { PyqsTabArm } from "@/lib/pyqs/tabSplit";

export function pyqsExamHref(examSlug: string): string {
  return `/questions/${examSlug}`;
}

/**
 * Where the PYQs exam page remembers its subject tab on this device
 * (ExamChapterTabs). A link from elsewhere (a paper page's "Chemistry PYQs by
 * chapter") writes it first, so the page opens on that subject.
 */
export function pyqsTabStorageKey(examSlug: string): string {
  return `qb_pyqs_tab:${examSlug}`;
}

export function pyqsTabHref(input: { examSlug: string | null; stored: LastChapters; fallback: string }): string {
  const { examSlug, stored, fallback } = input;
  if (!examSlug) return fallback;
  const last = stored[examSlug];
  if (last && isOwnChapterHref(examSlug, last.href)) return last.href;
  return pyqsExamHref(examSlug);
}

/** The PYQs index, where a student with no exam picks one (2026-12-04). */
export const PYQS_INDEX_HREF = "/questions";

/**
 * The header's PYQs tab once the browser has read the remembered chapters:
 * the chapter, where the tab points at this exam's PYQs page; anything else
 * (an intl exam's bank) is left as it is. With no exam the new half goes to
 * the exam picker on /questions; the old half keeps the bank.
 *
 * The split (lib/pyqs/tabSplit, experiment `pyqs-tab-2`): the old half keeps
 * the filtered bank. Staff (teachers and admins) always get the bank: they
 * build papers there. A superadmin is not sent there: their half comes from
 * the server (pyqsTabArmFor: the new tab in the split, owner 2026-12-04, and
 * whatever the switch says otherwise, 2026-12-10).
 */
export function pyqsTabFromNav(input: {
  bankHref: string;
  examSlug: string | null;
  stored: LastChapters;
  /** The split (lib/pyqs/tabSplit): the old half keeps the filtered bank. */
  arm?: PyqsTabArm;
  /** The filtered bank for the viewer's exam (resolveBankHref). */
  browseHref?: string;
  isStaff?: boolean;
  isSuperadmin?: boolean;
}): string {
  const { bankHref, examSlug, stored } = input;
  const arm = input.arm;
  if (input.isStaff && !input.isSuperadmin && input.browseHref) return input.browseHref;
  if (!examSlug) return arm === "new" ? PYQS_INDEX_HREF : bankHref;
  if (bankHref !== pyqsExamHref(examSlug)) return bankHref;
  if (arm === "old" && input.browseHref) return input.browseHref;
  return pyqsTabHref({ examSlug, stored, fallback: bankHref });
}
