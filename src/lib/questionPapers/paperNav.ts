/**
 * Where a board paper's page leads (2026-12-24, DESIGN_SPEC Rule 7): the next
 * paper of the subject, more of its papers, and the sections a student can
 * jump to. PURE, from the published list the page already loads.
 * Spec: tests/question-papers-nav.test.ts.
 */
import type { PrintedLang } from "@/lib/i18n/bilingual";
import { subjectListing, type PaperListing } from "./listing";

export type NextStepPaper = { groupSlug: string; label: string };

export type PaperNextStep = {
  /** The paper after this one in the subject page's order; null when it is the only one. */
  next: NextStepPaper | null;
  /** This is the oldest paper, so "next" goes back to the newest. */
  nextIsNewest: boolean;
  /** The papers after `next`, in the same order, wrapping round. */
  more: NextStepPaper[];
  /** How many papers (groups, not sets) the subject has. */
  total: number;
};

/**
 * `papers` is one subject's published list (every set). Order is the subject
 * page's (subjectListing: newest year first), so "next" means the paper a
 * student would reach by going down that page.
 */
export function paperNextStep(papers: PaperListing[], currentGroup: string, moreLimit = 5): PaperNextStep {
  const order: NextStepPaper[] = subjectListing(papers).flatMap((y) =>
    y.groups.map((g) => ({
      groupSlug: g.groupSlug,
      label: g.label === String(y.year) ? g.label : `${y.year} ${g.label}`,
    }))
  );
  const total = order.length;
  const at = order.findIndex((p) => p.groupSlug === currentGroup);
  if (at < 0 || total < 2) return { next: null, nextIsNewest: false, more: [], total };
  const after = (k: number) => order[(at + k) % total];
  const more: NextStepPaper[] = [];
  for (let k = 2; k < total && more.length < moreLimit; k++) more.push(after(k));
  return { next: after(1), nextIsNewest: at === total - 1, more, total };
}

/**
 * A link to another paper of the subject. On a one-language URL it keeps the
 * language where that paper has the same URL, else the paper's own URL.
 */
export function paperGroupHref(
  subjectBase: string,
  groupSlug: string,
  lang: PrintedLang | null,
  inLang: ReadonlySet<string>
): string {
  const own = `${subjectBase}/${groupSlug}`;
  return lang && inLang.has(groupSlug) ? `${own}/${lang}` : own;
}

export type SectionLink = { id: string; title: string; note: string };

/** A set's sections in printed order, each with the id its heading carries (PaperReader). */
export function paperSectionLinks(
  setSlug: string,
  sections: readonly { key: string; title: string; note: string }[],
  items: readonly { section: string }[]
): SectionLink[] {
  const byKey = new Map(sections.map((s) => [s.key, s]));
  return [...new Set(items.map((it) => it.section))].map((key) => {
    const sec = byKey.get(key);
    return { id: paperSectionId(setSlug, key), title: sec?.title ?? `Section ${key}`, note: sec?.note ?? "" };
  });
}

/** The id of a section's heading on the paper page. */
export function paperSectionId(setSlug: string, key: string): string {
  return `${setSlug}-sec-${key}`;
}
