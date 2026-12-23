/**
 * PYQ Vault students' exam results, as the public pages show them (migration
 * 0149, 2026-10-10). Pure: no I/O.
 *
 * Names are listed alphabetically inside a group, never ranked: a results wall
 * celebrates everyone who cleared, it is not a leaderboard (CLAUDE.md,
 * engagement gate).
 */

/**
 * written / ssb / final: the NDA-shaped stages (0149). cleared: a pass/fail
 * exam asked about by its own label, "Did you clear UGC NET December 2026?".
 * score: a ranked exam asked about a line the owner set, "Did you score 90%
 * or more in HSC boards 2027?" (0375); the line rides on the announcement.
 */
export type ResultStage = "written" | "ssb" | "final" | "cleared" | "score";

export const RESULT_STAGES: readonly ResultStage[] = ["written", "ssb", "final", "cleared", "score"];

export type PublicResult = {
  examSlug: string;
  examName: string;
  /** As printed on the page, e.g. "NDA 2 2026". */
  sitting: string;
  stage: ResultStage;
  /** The score stage's line, "90% or more"; null for every other stage. */
  scoreLine?: string | null;
  name: string;
};

export type ResultGroup = {
  examSlug: string;
  examName: string;
  sitting: string;
  stage: ResultStage;
  /** The score stage's line; null (or absent) for every other stage. */
  scoreLine?: string | null;
  names: string[];
};

const FIXED_LABEL: Record<Exclude<ResultStage, "score">, string> = {
  written: "Written exam cleared",
  ssb: "Recommended at the SSB",
  final: "Final merit list",
  cleared: "Cleared",
};

/** "Written exam cleared" or "Scored 90% or more", for a group's heading. */
export function stageLabel(a: { stage: ResultStage; scoreLine?: string | null }): string {
  return a.stage === "score" ? `Scored ${a.scoreLine ?? "the line"}` : FIXED_LABEL[a.stage];
}

/** One group per sitting and stage, in the order the loader gave them. */
export function groupResults(results: readonly PublicResult[]): ResultGroup[] {
  const groups: ResultGroup[] = [];
  const byKey = new Map<string, ResultGroup>();
  for (const r of results) {
    const key = `${r.examSlug}\u0000${r.sitting}\u0000${r.stage}`;
    let g = byKey.get(key);
    if (!g) {
      g = { examSlug: r.examSlug, examName: r.examName, sitting: r.sitting, stage: r.stage, scoreLine: r.scoreLine ?? null, names: [] };
      byKey.set(key, g);
      groups.push(g);
    }
    g.names.push(r.name);
  }
  for (const g of groups) g.names.sort((a, b) => a.localeCompare(b, "en"));
  return groups;
}

/** The one-line strip: "6 PYQ Vault students cleared the NDA 2 2026 written exam". */
export function resultHeadline(g: ResultGroup): string {
  const n = g.names.length;
  const who = `${n} PYQ Vault ${n === 1 ? "student" : "students"}`;
  switch (g.stage) {
    case "written":
      return `${who} cleared the ${g.sitting} written exam`;
    case "ssb":
      return `${who} ${n === 1 ? "was" : "were"} recommended at the ${g.sitting} SSB`;
    case "final":
      return `${who} made the ${g.sitting} final merit list`;
    case "cleared":
      return `${who} cleared ${g.sitting}`;
    case "score":
      return `${who} scored ${g.scoreLine ?? "the line"} in ${g.sitting}`;
  }
}

/** "KB" for "Kushil Basumatary": the circle on a name card (no photos yet). */
export function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  const first = parts[0][0];
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

/**
 * Every page that shows a result of this exam, for a publish to refresh at
 * once: /results, the homepage and /pricing (newest result of any exam), and
 * the exam's own hubs. A path that has no page (an exam with no guides) costs
 * nothing to revalidate.
 */
export function resultPagePaths(examSlug: string, mockFamilySlug: string | null): string[] {
  const paths = [
    "/results",
    "/",
    "/pricing",
    `/${examSlug}`,
    `/mock/exam/${examSlug}`,
    `/notes/${examSlug}`,
    `/guide/${examSlug}`,
  ];
  if (mockFamilySlug) paths.push(`/mock/exam/${mockFamilySlug}`);
  return [...new Set(paths)];
}
