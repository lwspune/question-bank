/**
 * The "See it" panel of an exam-twin line (2026-12-03, owner: "see it as
 * panel"): a board question's links grouped into one tab per exam. Once JEE
 * joined NDA one board question could match a dozen papers, too many for the
 * old in-card box and its chips.
 *
 * Order: the student's own exam first, then an exam that ASKED it (the same or
 * with new numbers) before one it only resembles, then the exam with more
 * questions, then by name. Inside a tab, asked questions (same before new
 * numbers, newest first) and similar ones apart, newest first. A past question
 * linked twice shows once, under its stronger kind.
 * Spec: tests/cross-exam-panel.test.ts.
 */
import type { TwinKind, TwinLink } from "./summary";

export type TwinPanelTab = {
  examName: string;
  examLabel: string;
  /** Questions in this tab, each once. */
  count: number;
  /** The same question or new numbers: "asked". */
  asked: TwinLink[];
  /** Only like it; never called asked. */
  similar: TwinLink[];
};

const RANK: Record<TwinKind, number> = { exact: 3, numbers: 2, similar: 1 };

export function twinPanelTabs(links: readonly TwinLink[], preferredExam: string | null | undefined): TwinPanelTab[] {
  const strongest = new Map<string, TwinLink>();
  for (const l of links) {
    const had = strongest.get(l.targetId);
    if (!had || RANK[l.kind] > RANK[had.kind]) strongest.set(l.targetId, l);
  }

  const byExam = new Map<string, TwinLink[]>();
  for (const l of strongest.values()) {
    if (!byExam.has(l.examName)) byExam.set(l.examName, []);
    byExam.get(l.examName)!.push(l);
  }

  const tabs: TwinPanelTab[] = Array.from(byExam.entries()).map(([examName, ls]) => ({
    examName,
    examLabel: ls[0].examLabel,
    count: ls.length,
    asked: ls
      .filter((l) => l.kind !== "similar")
      .sort((a, b) => RANK[b.kind] - RANK[a.kind] || b.paperOrder - a.paperOrder),
    similar: ls.filter((l) => l.kind === "similar").sort((a, b) => b.paperOrder - a.paperOrder),
  }));

  return tabs.sort((a, b) => {
    if (a.examName === preferredExam) return -1;
    if (b.examName === preferredExam) return 1;
    const askedA = a.asked.length > 0 ? 1 : 0;
    const askedB = b.asked.length > 0 ? 1 : 0;
    return askedB - askedA || b.count - a.count || a.examLabel.localeCompare(b.examLabel);
  });
}
