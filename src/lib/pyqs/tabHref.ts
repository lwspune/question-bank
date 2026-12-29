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
import { getExamBySlug } from "@/lib/exam/examContext";
import { examFromPath } from "@/lib/exam/examFromPath";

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
 * With no saved exam, the exam the page itself is about (owner, 2026-12-29):
 * in 14 days 802 signed-out visitors tapped PYQs on a page that named their
 * exam (AFCAT notes) and were asked "Which exam?" again; half picked nothing.
 * Never saved: only the visitor's own pick is. A chapter page goes up to its
 * exam page, and the exam page to the picker, so the tab always moves.
 */
function pyqsTabFromPage(path: string | null | undefined, stored: LastChapters, examIds: Record<string, string | null>): string {
  const exam = examFromPath(path);
  // An intl exam's pages live on the other host, and an exam not in the bank has none.
  if (!path || !exam || !examIds[exam] || getExamBySlug(exam)?.site === "intl") return PYQS_INDEX_HREF;
  const page = pyqsExamHref(exam);
  if (path.replace(/\/+$/, "") === page) return PYQS_INDEX_HREF;
  if (path.startsWith(`${page}/`)) return page;
  return pyqsTabHref({ examSlug: exam, stored, fallback: page });
}

/**
 * The header's PYQs tab once the browser has read the remembered chapters:
 * the chapter, where the tab points at this exam's PYQs page; anything else
 * (an intl exam's bank) is left as it is. With no exam the new half goes to
 * the exam of the page they are on (pyqsTabFromPage), else the exam picker on
 * /questions; the old half keeps the bank.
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
  /** The page the viewer is on; leave out until the saved exam has been read. */
  path?: string | null;
  /** Every exam's id in the bank, null when it has none. */
  examIds?: Record<string, string | null>;
}): string {
  const { bankHref, examSlug, stored } = input;
  const arm = input.arm;
  if (input.isStaff && !input.isSuperadmin && input.browseHref) return input.browseHref;
  if (!examSlug) return arm === "new" ? pyqsTabFromPage(input.path, stored, input.examIds ?? {}) : bankHref;
  if (bankHref !== pyqsExamHref(examSlug)) return bankHref;
  if (arm === "old" && input.browseHref) return input.browseHref;
  return pyqsTabHref({ examSlug, stored, fallback: bankHref });
}
