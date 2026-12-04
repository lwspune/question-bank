/**
 * What a scoped drill is narrowed to, and every line it says about that.
 *
 * Until 2026-11-06 the one scope was a mock attempt ("Fix these mistakes" on a
 * result page). /me's Weak spots adds a chapter. The page header, the end
 * screen and the empty state all read their words from `scopeCopy`, so the two
 * kinds cannot drift. Pure. Spec: tests/drill-scope-copy.test.ts.
 */
import { drillChapterHref, drillHref } from "./from";

export type DrillScope =
  | { kind: "attempt"; attemptId: string; title: string; mockSlug: string }
  | { kind: "chapter"; chapterId: string; title: string }
  // Today's Fix task on the board path (MENTOR_SPEC.md §4, 2026-11-07).
  | { kind: "path" }
  // Check-backs only (2026-12-03, lib/drill/recheck): the Review tab's "Check now".
  | { kind: "checks" };

export type ScopeCopy = {
  /** Under the page heading: "From <paper or chapter>". */
  from: string;
  /** "from this paper" / "from this chapter", after a count. */
  unit: string;
  /** Another five from the same scope. */
  again: string;
  anotherLabel: string;
  /** Once the scope is empty: the general pool. */
  otherLabel: string;
  emptyTitle: string;
}

export function scopeCopy(scope: DrillScope): ScopeCopy {
  if (scope.kind === "checks") {
    return {
      from: "Mistakes you fixed weeks ago",
      unit: "to check",
      again: "/drill?scope=checks&from=again",
      anotherLabel: "Check another five",
      otherLabel: "Fix your waiting mistakes",
      emptyTitle: "No check-backs due",
    };
  }
  if (scope.kind === "path") {
    return {
      from: "From today's plan",
      unit: "from today's plan",
      again: "/me",
      anotherLabel: "Back to today's tasks",
      otherLabel: "Fix mistakes from other chapters",
      emptyTitle: "Today's mistakes are fixed",
    };
  }
  if (scope.kind === "chapter") {
    return {
      from: `From ${scope.title}`,
      unit: "from this chapter",
      again: drillChapterHref("again", scope.chapterId),
      anotherLabel: "Another five from this chapter",
      otherLabel: "Fix mistakes from other chapters",
      emptyTitle: "Nothing left to fix in this chapter",
    };
  }
  return {
    from: `From ${scope.title}`,
    unit: "from this paper",
    again: drillHref("again", scope.attemptId),
    anotherLabel: "Another five from this paper",
    otherLabel: "Fix mistakes from other papers",
    emptyTitle: "Nothing left to fix from this paper",
  };
}

/** The count beside the drill's progress bar: what is left in this scope. */
export function dueCountLine(scope: DrillScope | null, n: number): string {
  if (n <= 0) return "";
  if (scope?.kind === "checks") return `${n} to check`;
  return `${n} to fix ${scope ? scopeCopy(scope).unit : "in all"}`;
}
